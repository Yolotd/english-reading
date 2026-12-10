import test from "node:test";
import assert from "node:assert/strict";
import { lessons, stages } from "../site/data/adult/index.js";
import { lexicon } from "../site/data/lexicon.js";
import { interfaceCases } from "../site/data/interface-lab.js";
function check(q) {
  assert.equal(q.options.length, 3);
  assert.equal(new Set(q.options).size, 3);
  assert.ok(q.prompt && q.explanation);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 3);
}
test("adult curriculum teaches explicit grammar and uses complete lesson data", () => {
  assert.equal(lessons.length, 120);
  assert.equal(stages.length, 12);
  for (const [i, l] of lessons.entries()) {
    assert.equal(l.id, i + 1);
    assert.equal(l.stage, Math.floor(i / 10));
    assert.equal(l.vocab.length, 10);
    assert.equal(l.sentences.length, 3);
    assert.ok(
      l.grammar.name && l.grammar.rule && l.grammar.form && l.grammar.mistake,
    );
    assert.equal(l.grammar.contrast.length, 2);
    check(l.grammar.check);
    assert.ok(l.questions.length >= 3 && l.questions.length <= 5);
    l.questions.forEach(check);
    assert.equal(l.passage.paragraphs.length, l.passage.zh.length);
    assert.ok(l.passage.paragraphs.join(" ").split(/\s+/).length >= 25);
    for (const s of l.sentences) {
      assert.equal(
        s.en.replace(/\s+/g, " ").trim(),
        s.chunks.join(" ").replace(/\s+/g, " ").trim(),
      );
      assert.ok(s.zh);
    }
    if (l.id % 10 === 9) assert.equal(l.kind, "review");
    if (l.id % 10 === 0) assert.equal(l.kind, "checkpoint");
  }
});
test("three thousand distinct frequency words and twelve adult interface tasks", () => {
  assert.equal(lexicon.length, 3000);
  assert.equal(new Set(lexicon.map((w) => w.en)).size, 3000);
  for (const w of lexicon) {
    assert.match(w.en, /^[a-z]+$/);
    assert.ok(w.zh && w.zh.length <= 200);
    assert.ok(w.rank > 0);
  }
  assert.equal(interfaceCases.length, 12);
  interfaceCases.forEach((c) => check({ ...c, prompt: c.task }));
});
test("review titles and checkpoint titles agree with the unit position", () => {
  for (const l of lessons) {
    if (/^单元复习|^复习[：:]/.test(l.title))
      assert.equal(l.kind, "review", l.title);
    if (/^综合检查|^检查[：:]/.test(l.title))
      assert.equal(l.kind, "checkpoint", l.title);
    if (l.kind === "review") assert.match(l.title, /复习/);
    if (l.kind === "checkpoint") assert.match(l.title, /检查|检验|测试/);
  }
});
