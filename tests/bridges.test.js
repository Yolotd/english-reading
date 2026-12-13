import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons } from '../site/data/adult/index.js';
import { tokenize } from '../site/adult-core.js';
import { bridges, helperGlossary } from '../site/data/bridges.js';

const wordForms = text => tokenize(text).filter(t => /^[A-Za-z]/.test(t))
  .map(t => t.toLowerCase().replaceAll('’', "'"));
const introductory = lessons.slice(0, 20);

test('all sixty introductory sentences have exact, translated fine-grained bridges', () => {
  assert.deepEqual(Object.keys(bridges).map(Number).sort((a,b) => a-b), Array.from({length:20},(_,i)=>i+1));
  for (const lesson of introductory) {
    const bridge = bridges[lesson.id];
    assert.equal(bridge.lines.length, 3, `lesson ${lesson.id}`);
    assert.ok(bridge.focus && bridge.focus.length < 120);
    bridge.lines.forEach((line, i) => {
      assert.ok(line.length >= 2, `lesson ${lesson.id}, sentence ${i+1}`);
      for (const chunk of line) {
        assert.equal(chunk.length, 2);
        assert.ok(typeof chunk[0] === 'string' && chunk[0].trim() === chunk[0] && chunk[0]);
        assert.ok(typeof chunk[1] === 'string' && /[\u3400-\u9fff]/.test(chunk[1]));
        assert.doesNotMatch(chunk[0], /^[.!?,;:]+$/, 'punctuation stays attached to words');
      }
      assert.equal(line.map(c => c[0]).join(' '), lesson.sentences[i].en,
        `source changed: lesson ${lesson.id}, sentence ${i+1}`);
    });
  }
});

test('transfer prompts are new, short, complete, and use only words already encountered', () => {
  const seenWords = new Set();
  const sourceSentences = new Set(introductory.flatMap(l=>l.sentences.map(s=>s.en)));
  const transferSentences = new Set();
  const answerIndices = new Set();
  for (const lesson of introductory) {
    [...lesson.sentences.map(s=>s.en), ...lesson.passage.paragraphs,
      ...lesson.vocab.map(v=>v[0])].forEach(text => wordForms(text).forEach(w=>seenWords.add(w)));
    const t = bridges[lesson.id].transfer;
    assert.ok(t.en && t.zh && t.prompt && t.explanation);
    assert.ok(wordForms(t.en).length <= 12, `long transfer ${lesson.id}`);
    assert.equal(sourceSentences.has(t.en), false, `reused source example ${lesson.id}`);
    assert.equal(transferSentences.has(t.en), false, `duplicate transfer ${lesson.id}`);
    transferSentences.add(t.en);
    const unknown = wordForms(t.en).filter(w=>!seenWords.has(w));
    assert.deepEqual(unknown, [], `unintroduced transfer words in lesson ${lesson.id}`);
    assert.equal(t.options.length,3);
    assert.equal(new Set(t.options).size,3);
    assert.ok(Number.isInteger(t.answer) && t.answer>=0 && t.answer<3);
    answerIndices.add(t.answer);
  }
  assert.equal(answerIndices.size,3, 'correct choices should vary');
});

test('the hand-authored helper glossary covers every displayed introductory word form', () => {
  const missing = [];
  for (const lesson of introductory) {
    const texts = [...lesson.sentences.map(s=>s.en), ...lesson.passage.paragraphs,
      bridges[lesson.id].transfer.en];
    for (const word of new Set(texts.flatMap(wordForms))) {
      if (!Object.hasOwn(helperGlossary,word)) missing.push(`${lesson.id}: ${word}`);
    }
  }
  assert.deepEqual(missing,[]);
  for (const [word,zh] of Object.entries(helperGlossary)) {
    assert.equal(word,word.toLowerCase());
    assert.ok(wordForms(word).length === 1, `not a word form: ${word}`);
    assert.ok(typeof zh==='string' && /[\u3400-\u9fff]/.test(zh) && zh.length<=120, word);
  }
});

test('critical meanings preserve negation, incomplete states, questions, and recipients', () => {
  assert.equal(bridges[4].transfer.en,'Do not rename the original.');
  assert.match(bridges[4].transfer.options[bridges[4].transfer.answer],/不要.*原文件.*重命名/);
  assert.equal(bridges[7].transfer.en,'The upload is pending.');
  assert.match(bridges[7].transfer.options[bridges[7].transfer.answer],/上传.*待处理/);
  assert.match(bridges[8].transfer.options[bridges[8].transfer.answer],/吗/);
  assert.match(bridges[20].transfer.options[bridges[20].transfer.answer],/所有者/);
  assert.match(helperGlossary.pending,/待处理/);
  assert.match(helperGlossary.not,/不/);
});
