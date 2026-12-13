import test from "node:test";
import assert from "node:assert/strict";
import {
  freshState,
  validateState,
  wordLoad,
  addWord,
  localDay,
} from "../site/adult-core.js";
import { lessons } from "../site/data/adult/index.js";
import {
  chooseMeanings,
  recordRecognition,
  batchSize,
  inContext,
} from "../site/coaching.js";
const now = Date.now();
test("我不会、猜错和认对安排不同复习，重载后不会篡改首次结果或重复记账", () => {
  const s = freshState(),
    l = lessons[0];
  recordRecognition(s, l, 0, false, now);
  assert.equal(s.words.account.due, now + 600000);
  const t = validateState(s);
  recordRecognition(t, l, 0, true, now + 30000);
  assert.deepEqual(t.words, s.words);
  recordRecognition(t, l, 1, true, now);
  assert.equal(t.words.status.due, now + 86400000);
  assert.deepEqual(t.recognition[1], [false, true]);
  assert.equal(t.newWords[localDay(now)], 2);
  recordRecognition(t, l, 2, false, now);
  assert.equal(batchSize(t, 1), 2);
  assert.equal(batchSize(t, 2), 2);
});
test("保留旧笔记和旧备份，拒绝无效识别记录", () => {
  const s = freshState();
  delete s.recognition;
  delete s.assisted;
  const t = validateState(s);
  addWord(t, "account", "我的笔记");
  recordRecognition(t, lessons[0], 0, true);
  assert.equal(t.words.account.zh, "我的笔记");
  assert.throws(() => validateState({ ...t, recognition: { 1: ["sure"] } }));
  assert.throws(() => validateState({ ...t, assisted: { 200: true } }));
  t.minutes = 15;
  assert.equal(wordLoad(t).remainingNew, 4);
});
test("各课识别题义项不重复，例句只匹配完整词", () => {
  for (const l of lessons)
    for (const [i, [en, zh]] of l.vocab.entries()) {
      const options = chooseMeanings(l, i);
      assert.equal(new Set(options).size, 3);
      assert.ok(options.includes(zh));
    }
  assert.equal(inContext(lessons[0], "account"), "The account is active.");
  assert.equal(inContext(lessons[0], "act"), "");
});
test("换句练习与课程正文、例句、对比例句和语法检测均不重复", async () => {
  const { lessons: courses } = await import("../site/course.js");
  const seen = new Set();
  const sources = courses
    .flatMap((l) => [
      ...l.passage.paragraphs,
      ...l.sentences.map((s) => s.en),
      ...l.grammar.contrast.map((s) => s.en),
      l.grammar.check.prompt,
    ])
    .join("\n")
    .toLowerCase();
  for (const l of courses) {
    const en = l.questions[3].en.toLowerCase();
    assert.equal(sources.includes(en), false, "重复句子 " + l.id + " " + en);
    assert.ok(!seen.has(en));
    seen.add(en);
  }
});
test("逐句辅助与原中英文顺序一致，保留单词在本句中的用法", async () => {
  const { lessons: courses } = await import("../site/course.js");
  const { guidedLines } = await import("../site/coaching.js");
  let count = 0;
  for (const l of courses.slice(0, 20)) {
    l.passage.paragraphs.forEach((p, i) => {
      const lines = guidedLines(l, i);
      count += lines.length;
      assert.equal(lines.map((line) => line[0]).join(" "), p);
      assert.equal(lines.map((line) => line[1]).join(""), l.passage.zh[i]);
    });
  }
  assert.equal(count, 157);
  assert.match(new Map(courses[8].vocab).get("leave"), /保持/);
  assert.match(new Map(courses[16].vocab).get("contact"), /联系方式/);
});
test("本周到期词数区分逾期、稍后到期和次日，单独保存 café", async () => {
  const { weeklyPlan, tokenize } = await import("../site/adult-core.js");
  const s = freshState(),
    time = new Date(2026, 11, 13, 12).getTime();
  addWord(s, "café", "咖啡馆", 0, time - 86400000);
  addWord(s, "app", "应用", 0, time + 600000);
  addWord(s, "status", "状态", 0, time + 86400000);
  assert.deepEqual(
    weeklyPlan(validateState(s), time).map((d) => d.wordCount),
    [2, 1, 0, 0, 0, 0, 0],
  );
  assert.deepEqual(tokenize("The café."), ["The", " ", "café", "."]);
});
