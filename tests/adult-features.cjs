const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const url = process.env.TEST_URL || "http://localhost:5173/";
  await page.goto(url);
  await page.locator('[data-view="bank"]').waitFor();
  await page.locator('[data-view="bank"]').click();
  for (let round = 0; round < 2; round++) {
    await page.locator('[data-action="bank-start"]').click();
    for (let i = 0; i < 4; i++) {
      await page.locator('[data-action="bank-check"]').click();
      assert.equal(
        await page.locator('[data-action="bank-answer"]').count(),
        3,
      );
      const options = await page
        .locator('[data-action="bank-answer"]')
        .allTextContents();
      assert.equal(new Set(options).size, 3);
      await page.locator('[data-action="bank-answer"]').first().click();
      await page.locator('[data-action="bank-next"]').click();
    }
  }
  assert.equal(await page.locator('[data-action="bank-start"]').count(), 0);
  let stored = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("readstep-adult-v2")),
  );
  assert.equal(Object.values(stored.newWords)[0], 8);
  await page.locator('.nav-item[data-view="lab"]').click();
  const cases = await page.evaluate(async () => {
    const { interfaceCases } = await import("./data/interface-lab.js");
    return interfaceCases;
  });
  await page.locator('[data-action="lab-case"][data-id="11"]').click();
  await page
    .locator('[data-action="lab-answer"]')
    .nth(cases[11].answer)
    .click();
  await page.locator('[data-action="lab-next"]').click();
  assert.equal(
    await page.getByRole("heading", { name: "界面实战已完成" }).count(),
    0,
  );
  await page.evaluate(() => {
    const key = "readstep-adult-v2",
      s = JSON.parse(localStorage.getItem(key));
    s.labResults = {};
    localStorage.setItem(key, JSON.stringify(s));
  });
  await page.reload();
  await page.locator('.nav-item[data-view="lab"]').click();
  for (let i = 0; i < cases.length; i++) {
    if (i === 0) {
      await page
        .locator('[data-action="lab-answer"]')
        .nth((cases[i].answer + 1) % 3)
        .click();
      await page.locator('[data-action="lab-next"]').click();
    }
    await page
      .locator('[data-action="lab-answer"]')
      .nth(cases[i].answer)
      .click();
    await page.locator('[data-action="lab-next"]').click();
  }
  await page.getByRole("heading", { name: "界面实战已完成" }).waitFor();
  stored = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("readstep-adult-v2")),
  );
  assert.equal(Object.keys(stored.labResults).length, 12);
  assert.equal(stored.labResults[0].first, false);
  // Course review interruption retains failures and does not overwrite a main-course cursor.
  await page.evaluate(async () => {
    const c = await import("./adult-core.js");
    const s = c.freshState();
    c.completeLesson(s, 1, [true, true, true], Date.now() - 86400010);
    s.firstAnswers[1] = [true, false, true];
    s.cursor = { lesson: 5, step: 0, index: 0 };
    localStorage.setItem(c.STORAGE_KEY, JSON.stringify(s));
  });
  await page.reload();
  await page.locator('[data-action="daily"]').click();
  const lesson = await page.evaluate(async () => {
    const { lessons } = await import("./course.js");
    return lessons[0];
  });
  await page
    .locator('[data-action="grammar-answer"]')
    .nth((lesson.grammar.check.answer + 1) % 3)
    .click();
  await page.reload();
  await page.locator('[data-action="daily"]').click();
  stored = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("readstep-adult-v2")),
  );
  assert.equal(stored.courseReviews[1].dirty, true);
  assert.equal(stored.cursor.lesson, 5);
  await page
    .locator('[data-action="grammar-answer"]')
    .nth(lesson.grammar.check.answer)
    .click();
  await page.locator('[data-action="grammar-confirm"]').click();
  for (const q of lesson.questions) {
    if (q.transfer) {
      await page.locator(".ui-message .word").first().click();
      await page.keyboard.press("Escape");
    }
    await page.locator('[data-action="lesson-answer"]').nth(q.answer).click();
    await page.locator('[data-action="quiz-next"]').click();
  }
  stored = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("readstep-adult-v2")),
  );
  assert.deepEqual(stored.firstAnswers[1], [true, false, true, true]);
  assert.equal(stored.assisted[1], true);
  assert.equal(stored.courseReviews[1].step, 0);
  assert.equal(stored.reviewHistory.at(-1).passed, false);
  assert.equal(stored.reviewSession, null);
  assert.equal(stored.cursor.lesson, 5);
  await page.locator('.nav-item[data-view="plan"]').click();
  assert.ok((await page.locator(".day-cell").count()) === 7);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
  );
  // Revisit an unknown course word and a manually collected word with no lesson.
  await page.evaluate(async () => {
    const c = await import("./adult-core.js");
    const s = c.freshState();
    c.addWord(s, "status", "状态", 1, Date.now() - 100);
    c.addWord(s, "café", "咖啡馆", 0, Date.now() - 50);
    s.cursor = { lesson: 2, step: 1, index: 2 };
    localStorage.setItem(c.STORAGE_KEY, JSON.stringify(s));
  });
  await page.reload();
  await page.locator('[data-action="review"]').click();
  await page.locator('[data-action="review-reveal"]').click();
  assert.match(
    await page.locator(".vocab-flash").innerText(),
    /此页面显示你的账号状态/,
  );
  await page.locator('[data-grade="forgot"]').click();
  await page.locator('[data-action="review-reveal"]').click();
  await page.locator('[data-grade="remember"]').click();
  await page.reload();
  stored = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("readstep-adult-v2")),
  );
  assert.equal(stored.words.status.lapses, 1);
  assert.equal(stored.words.café.interval, 1);
  assert.ok(stored.words.status.due < stored.words.café.due);
  assert.deepEqual(stored.cursor, { lesson: 2, step: 1, index: 2 });
  // Legacy data is migrated to the new key without falsely transferring lesson completion.
  await page.evaluate(async () => {
    localStorage.removeItem("readstep-adult-v2");
    const old = (await import("./core.js")).freshState();
    old.completed = [1, 60];
    localStorage.setItem("readstep-progress-v1", JSON.stringify(old));
  });
  await page.reload();
  await page.getByText(/旧版 2 课记录已保留/).waitFor();
  await page.locator('[data-view="settings"]').click();
  await page.locator('[data-action="minutes"][data-minutes="30"]').click();
  stored = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("readstep-adult-v2")),
  );
  assert.deepEqual(stored.completed, []);
  assert.equal(stored.legacyCompleted, 2);
  assert.deepEqual(
    await page.evaluate(
      () => JSON.parse(localStorage.getItem("readstep-progress-v1")).completed,
    ),
    [1, 60],
  );
  assert.deepEqual(errors, []);
  console.log(
    "PASS 8-word daily limit, unique choices, 12 interface tasks and first score, interrupted review failure/history, separate main cursor, weekly plan, legacy migration",
  );
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
