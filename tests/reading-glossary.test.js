import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../site/data/adult/index.js';
import {lexicon} from '../site/data/lexicon.js';
import {bridges,helperGlossary} from '../site/data/bridges.js';
import {transfers,transferGlossary} from '../site/data/transfer.js';
import {readingGlossary} from '../site/data/reading-glossary.js';
import {tokenize} from '../site/adult-core.js';

const normalize=word=>word.toLowerCase().replaceAll('’',"'");
function existingWords(){
  const found=new Set([
    ...lessons.flatMap(lesson=>lesson.vocab.map(([word])=>normalize(word))),
    ...Object.keys(helperGlossary).map(normalize),
    ...Object.keys(transferGlossary).map(normalize),
    ...lexicon.map(item=>normalize(item.en))
  ]);
  for(const item of lexicon)for(const form of item.forms.split('/')){
    const [tag,value]=form.split(':');
    // ECDICT's 0/1 fields are metadata, not inflected words. Empty and malformed
    // values must not falsely count as dictionary coverage.
    if(/^[spdi3rt]$/.test(tag)&&/^[a-z]+(?:['-][a-z]+)*$/.test(value))found.add(normalize(value));
  }
  return found;
}
test('every displayed course, sentence and transfer word has lookup support',()=>{
  const existing=existingWords();
  const missing=new Set();
  for(const lesson of lessons){
    const texts=[lesson.passage.title,...lesson.passage.paragraphs,...lesson.sentences.map(sentence=>sentence.en),transfers[lesson.id]?.en||bridges[lesson.id]?.transfer?.en||''];
    for(const text of texts)for(const token of tokenize(text).filter(word=>/^[a-z]/i.test(word))){
      const word=normalize(token);
      if(!existing.has(word)&&!readingGlossary[word])missing.add(word);
    }
  }
  assert.deepEqual([...missing].sort(),[]);
});
test('glosses are short Chinese reading aids with normalized, safe keys',()=>{
  assert.ok(Object.keys(readingGlossary).length>=350);
  for(const [word,meaning] of Object.entries(readingGlossary)){
    assert.equal(word,normalize(word));
    assert.match(word,/^[a-z][a-z'-]*$/);
    assert.match(meaning,/[\u3400-\u9fff]/u,word);
    assert.ok(meaning.length<=60,`${word}: keep the reading aid short`);
  }
});
test('critical negation, dates, possessives and action forms remain readable',()=>{
  const expectations={"organizer's":/组织|主办/,app:/应用/,cannot:/不能|无法/,deleting:/删除/,tuesday:/周二|星期二/,noon:/中午/,reopen:/重新|恢复/,servings:/份/,"today's":/今天/};
  for(const [word,meaning] of Object.entries(expectations))assert.match(readingGlossary[word],meaning,word);
  assert.equal(readingGlossary[normalize('organizer’s')],readingGlossary["organizer's"]);
  assert.match(readingGlossary.were,/过去|原来|当时/);
  assert.match(readingGlossary.waived,/免/);
});
