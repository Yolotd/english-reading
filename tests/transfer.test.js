import test from 'node:test';
import assert from 'node:assert/strict';
import {transfers,transferGlossary} from '../site/data/transfer.js';
import {lessons} from '../site/data/adult/index.js';

const normalize=text=>text.toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
test('lessons 21–120 each have one short, original transfer task',()=>{
  assert.deepEqual(Object.keys(transfers).map(Number),Array.from({length:100},(_,i)=>i+21));
  const seen=new Set();
  for(const [id,task] of Object.entries(transfers)){
    for(const field of ['en','zh','prompt','explanation'])assert.ok(typeof task[field]==='string'&&task[field].trim(),`${id}: ${field}`);
    assert.equal(task.options.length,3,id);
    assert.equal(new Set(task.options).size,3,id);
    task.options.forEach(option=>assert.match(option,/[\u3400-\u9fff]/u,id));
    assert.ok(Number.isInteger(task.answer)&&task.answer>=0&&task.answer<3,id);
    const words=task.en.match(/[a-z]+(?:['’-][a-z]+)*/gi)||[];
    assert.ok(words.length>=5&&words.length<=55,`${id}: short text (${words.length})`);
    assert.match(task.explanation,/[a-z]{2}/i,`${id}: explain an English clue`);
    const key=normalize(task.en);assert.ok(!seen.has(key),`${id}: duplicate`);seen.add(key);
    const lesson=lessons.find(lesson=>lesson.id===Number(id));assert.ok(lesson,id);
    const old=[...lesson.sentences.map(sentence=>sentence.en),...lesson.passage.paragraphs].map(normalize);
    assert.ok(!old.some(text=>text.includes(key)),`${id}: not copied from the lesson`);
    assert.doesNotMatch(task.en,/\b(?:kitten|puppy|teddy|toy)\b/i,id);
  }
});
test('correct positions are balanced without an obvious repeated sequence',()=>{
  const answers=Object.values(transfers).map(task=>task.answer);
  const counts=[0,1,2].map(position=>answers.filter(answer=>answer===position).length);
  assert.ok(counts.every(count=>count>=30&&count<=35),counts.join(','));
  for(let i=4;i<answers.length;i++)assert.ok(!answers.slice(i-4,i+1).every(answer=>answer===answers[i]),'five consecutive identical positions');
  assert.ok(new Set(answers.slice(0,12).map((_,i)=>answers.slice(i,i+3).join(''))).size>=5);
});
test('new scenarios retain the grammar and reading task of their course units',()=>{
  const targets={21:/\bevery\b/i,23:/\bdo not\b/i,24:/\bdoes not\b/i,25:/\bDoes\b/,26:/\bWho\b/,27:/\busually\b/i,31:/\bis \w+ing\b/i,33:/\bthis week\b/i,34:/\bwas\b/i,37:/\bdid not\b/i,38:/\buntil\b/i,41:/\bgoing to\b/i,44:/\bdo not have to\b/i,46:/\bmight\b/i,47:/\bthan\b/i,48:/\bcheapest\b/i,51:/\bneed to\b/i,53:/\bAvoid \w+ing\b/i,54:/\bstopped to\b/i,55:/\bremember \w+ing\b/i,58:/\btoo \w+ to\b/i,61:/\bhas \w+ed\b/i,63:/\byet\b/i,64:/\bwas \w+ed by\b/i,65:/\bwill be\b/i,66:/\bhas been\b/i,67:/\bhad\b/i,68:/\bsince\b/i,71:/\bbecause\b/i,72:/\bSince\b/,73:/\bwhile\b/i,74:/\bAlthough\b/i,75:/\bDespite\b/i,76:/\bhowever\b/i,77:/\bso \w+ that\b/i,78:/\bdue to\b/i,81:/\bIf\b/,82:/\bunless\b/i,83:/\bOnly\b/,84:/\bNot all\b/i,85:/\bonly if\b/i,86:/\bwould\b/i,87:/\bwould have\b/i,88:/\bexcept\b/i,91:/\bthat\b/i,93:/, which /,94:/\bwhose\b/i,95:/\bwhere\b/i,96:/\bwaiting\b/i,97:/\bsent\b/i,101:/\bsays that\b/i,102:/\bwhether\b/i,103:/\bhow\b/i,104:/\bsaid\b/i,105:/\bmight\b/i,106:/\bThis\b/,107:/\bit\b/i,108:/\bsuggests\b/i,111:/\bonly\b/i,113:/\bper\b/i,117:/\bservings\b/i,118:/\bproposed\b/i,120:/\bmay remain\b/i};
  for(const [id,pattern] of Object.entries(targets))assert.match(transfers[id].en,pattern,`lesson ${id}`);
  for(const id of [30,40,50,60,70,80,90,100,110,120])assert.ok(transfers[id].prompt.length>=7,`checkpoint ${id} asks about usable meaning`);
});
test('every transfer word not yet encountered has a short contextual glossary entry',()=>{
  const words=text=>(text.match(/[a-z]+(?:['’-][a-z]+)*/gi)||[]).map(word=>word.toLowerCase());
  const encountered=new Set();
  for(const lesson of lessons){
    const source=[...lesson.vocab.map(item=>item[0]),...lesson.sentences.map(sentence=>sentence.en),lesson.passage.title,...lesson.passage.paragraphs,lesson.grammar.form,...lesson.grammar.contrast.map(example=>example.en)].join(' ');
    words(source).forEach(word=>encountered.add(word));
    const task=transfers[lesson.id];
    if(task)for(const word of words(task.en)){
      if(!encountered.has(word))assert.ok(transferGlossary[word],`${lesson.id}: ${word} needs a gloss`);
    }
  }
  for(const [word,meaning] of Object.entries(transferGlossary)){
    assert.equal(word,word.toLowerCase());
    assert.match(meaning,/[\u3400-\u9fff]/u,word);
    assert.ok(meaning.length<=45,`${word}: keep the gloss short`);
  }
  assert.match(transferGlossary.loading,/加载/);
  assert.match(transferGlossary.crackers,/饼干/);
});
