const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(process.env.TEST_URL || "http://localhost:5173/");
  await page.locator('[data-action="daily"]').waitFor();
  const result = await page.evaluate(async () => {
    const { lessons } = await import("./course.js");
    const { articles } = await import("./data/library.js");
    const click = (selector) => {
      const e = document.querySelector(selector);
      if (!e) throw Error("Missing " + selector);
      e.click();
    };
    const overflow = [],
      checked = new Set();
    function inspectLesson(id, part) {
      if (document.documentElement.scrollWidth > innerWidth)
        overflow.push([id, part]);
      for (const button of document.querySelectorAll(
        ".study-panel [data-word]",
      )) {
        const word = button.dataset.word.toLowerCase();
        if (checked.has(word)) continue;
        button.click();
        if (!document.querySelector("#word-dialog[open] .word-meaning"))
          throw Error("Missing live gloss: " + word + " in lesson " + id);
        click('[data-action="close-word"]');
        checked.add(word);
      }
    }
    for (const l of lessons) {
      click('[data-view="path"]');
      click(`[data-action="stage"][data-stage="${l.stage}"]`);
      click(`[data-action="lesson"][data-id="${l.id}"]`);
      for (let i = 0; i < l.vocab.length; i++) {
        click('[data-action="recognize"][data-choice="-1"]');
        click('[data-action="vocab-next"]');
      }
      for (let i = 0; i < l.sentences.length; i++) {
        click('[data-action="reveal"]');
        inspectLesson(l.id, "sentences");
        click('[data-action="sentence-next"]');
      }
      click(
        `[data-action="grammar-answer"][data-choice="${l.grammar.check.answer}"]`,
      );
      click('[data-action="grammar-confirm"]');
      click('[data-action="mode"][data-mode="zh"]');
      if (!document.querySelector(".translation"))
        throw Error("No translation " + l.id);
      inspectLesson(l.id, "passage");
      click('[data-action="next-step"]');
      for (const q of l.questions) {
        if (q.transfer) inspectLesson(l.id, "transfer");
        click(`[data-action="lesson-answer"][data-choice="${q.answer}"]`);
        click('[data-action="quiz-next"]');
      }
      if (!document.querySelector(".completion"))
        throw Error("Completion missing " + l.id);
      if (document.documentElement.scrollWidth > innerWidth)
        overflow.push(l.id);
    }
    for (const a of articles.filter((a) => a.level >= 2)) {
      click('[data-view="library"]');
      click(`[data-action="article"][data-id="${a.id}"]`);
      for (const q of a.questions) {
        click(`[data-action="article-answer"][data-choice="${q.answer}"]`);
        click('[data-action="article-next"]');
      }
      if (!document.querySelector(".answer-feedback.good"))
        throw Error("Article check missing " + a.id);
    }
    const state = JSON.parse(localStorage.getItem("readstep-adult-v2"));
    return {
      count: state.completed.length,
      lookups: checked.size,
      words: Object.keys(state.words).length,
      articles: articles.filter((a) => a.level >= 2).length,
      overflow,
    };
  });
  assert.equal(result.count, 120);
  assert.ok(result.lookups > 1000);
  assert.ok(result.words >= 850);
  assert.deepEqual(result.overflow, []);
  assert.deepEqual(errors, []);
  console.log(
    "PASS all 120 adult lessons and 8 article quizzes at mobile width",
    result,
  );
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
