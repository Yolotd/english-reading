import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons } from '../site/data/adult/index.js';
import { contexts } from '../site/data/contexts.js';

const words = text => text.toLowerCase().replaceAll('’',"'").match(/[a-z]+(?:'[a-z]+)*/g) || [];
const contains = (text, word) => (` ${words(text).join(' ')} `).includes(` ${words(word).join(' ')} `);
const supplements = new Set([
  'Select one box.', 'Add one detail.', 'I receive the notice.',
  'The employee is in the meeting room.', 'My schedule is private.',
  'The owner is not the author.'
]);

test('all 200 introductory word cards have ordered bilingual single-sentence contexts', () => {
  assert.deepEqual(Object.keys(contexts).map(Number).sort((a,b)=>a-b),Array.from({length:20},(_,i)=>i+1));
  for (const lesson of lessons.slice(0,20)) {
    assert.equal(contexts[lesson.id].length,lesson.vocab.length);
    contexts[lesson.id].forEach(([en,zh],i) => {
      assert.ok(en && en.trim()===en);
      assert.ok(zh && /[\u3400-\u9fff]/.test(zh));
      assert.ok(contains(en,lesson.vocab[i][0]),`wrong card order or inflection: ${lesson.id}/${lesson.vocab[i][0]}`);
      assert.equal((en.match(/[.!?](?:\s|$)/g)||[]).length,1,`not one sentence ${lesson.id}/${i}`);
      const preferred=lesson.sentences.find(s=>contains(s.en,lesson.vocab[i][0]));
      if(preferred)assert.deepEqual([en,zh],[preferred.en,preferred.zh],`lost existing translation ${lesson.id}/${i}`);
      else assert.ok(lesson.passage.paragraphs.some(p=>p.includes(en)) || supplements.has(en),`unexplained extra sentence ${lesson.id}/${i}`);
    });
  }
});

test('contexts distinguish negation and receive complete translations from passage sentences', () => {
  const at=(lesson,word)=>contexts[lesson][lessons[lesson-1].vocab.findIndex(v=>v[0]===word)];
  assert.deepEqual(at(1,'status'),['This page shows your account status.','此页面显示你的账号状态。']);
  assert.deepEqual(at(4,'delete'),['Do not replace or delete the original.','不要替换或删除原文件。']);
  assert.deepEqual(at(7,'complete'),['A pending download is not complete.','待处理的下载并未完成。']);
  assert.deepEqual(at(6,'signed in'),['The user is signed in.','用户已经登录。']);
  assert.deepEqual(at(9,'sign out'),['Finish the document before you sign out.','退出登录前处理完文档。']);
  assert.deepEqual(at(13,'box'),['Select one box.','选择一个方框。']);
  assert.deepEqual(at(14,'detail'),['Add one detail.','添加一个细节。']);
});
