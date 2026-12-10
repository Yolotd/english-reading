import test from "node:test";
import assert from "node:assert/strict";
import {
  freshState,
  validateState,
  migrateLegacy,
  completeLesson,
  finishCourseReview,
  dueCourseReviews,
  weeklyPlan,
  recordFirstAnswer,
  wordLoad,
  learnBankWord,
  localDay,
} from "../site/adult-core.js";
import { freshState as legacyState } from "../site/core.js";
test("legacy progress survives without falsely completing new curriculum", () => {
  const old = legacyState();
  old.completed = [1, 60];
  const s = migrateLegacy(old);
  assert.equal(s.version, 2);
  assert.deepEqual(s.completed, []);
  assert.equal(s.legacyCompleted, 2);
  assert.deepEqual(validateState(s), s);
});
test("lesson120 can complete once and creates actual future review", () => {
  const s = freshState(),
    now = new Date("2026-12-10T10:00:00Z").getTime();
  assert.equal(completeLesson(s, 120, [true, true, true], now), true);
  completeLesson(s, 120, [true, true, true], now);
  assert.equal(s.completed.length, 1);
  assert.equal(dueCourseReviews(s, now).length, 0);
  assert.equal(dueCourseReviews(s, now + 86400001).length, 1);
  finishCourseReview(s, 120, true, now + 86400000);
  assert.equal(s.courseReviews["120"].due, now + 3 * 86400000);
});
test("failed recall returns course to next day and original first score stays", () => {
  const s = freshState();
  completeLesson(s, 1, [true, true, true], 0);
  finishCourseReview(s, 1, false, 86400000);
  assert.equal(s.courseReviews["1"].due, 2 * 86400000);
  recordFirstAnswer(s, 1, 0, false);
  recordFirstAnswer(s, 1, 0, true);
  assert.equal(s.firstAnswers["1"][0], false);
});
test("planned word learning is capped per day and defers new words during overload", () => {
  const s = freshState(),
    now = Date.now();
  for (let i = 0; i < 8; i++)
    learnBankWord(
      s,
      { en: "word" + String.fromCharCode(97 + i), zh: "词" },
      true,
      now,
    );
  assert.equal(wordLoad(s, now).remainingNew, 0);
  assert.equal(s.newWords[localDay(now)], 8);
  for (let i = 0; i < 25; i++)
    s.words["extra" + i] = {
      en: "extra" + i,
      zh: "词",
      lesson: 0,
      due: 0,
      interval: 0,
      reviews: 0,
      lapses: 0,
    };
  assert.equal(wordLoad(s, now).remainingNew, 0);
});
test("seven day plan includes course due dates and review day", () => {
  const s = freshState();
  completeLesson(s, 1, [true, true, true], Date.now());
  const plan = weeklyPlan(s);
  assert.equal(plan.length, 7);
  assert.ok(plan.some((d) => d.courseIds.includes(1)));
  assert.ok(plan.some((d) => d.type === "review"));
});
test("early practice cannot skip spaced course reviews", () => {
  const s = freshState();
  completeLesson(s, 1, [true, true, true], 1000);
  const due = s.courseReviews["1"].due;
  for (let i = 0; i < 5; i++) finishCourseReview(s, 1, true, 1001 + i);
  assert.equal(s.courseReviews["1"].due, due);
  assert.equal(s.courseReviews["1"].step, 0);
  assert.equal(s.reviewHistory.length, 5);
  assert.ok(s.reviewHistory.every((r) => r.scheduled === false));
});
test("missing course schedule and nonboolean dirty flag are rejected", () => {
  const s = freshState();
  completeLesson(s, 1, [true, true, true]);
  const t = structuredClone(s);
  t.courseReviews = {};
  assert.throws(() => validateState(t));
  s.courseReviews["1"].dirty = true;
  assert.equal(validateState(s).courseReviews["1"].dirty, true);
  finishCourseReview(s, 1, true, s.courseReviews["1"].due);
  assert.equal(s.courseReviews["1"].step, 0);
  assert.equal(s.reviewHistory[0].passed, false);
});
test("orphaned review resume is rejected", () => {
  const s = freshState();
  s.reviewSession = { lesson: 1, step: 3, index: 2, clean: true };
  assert.throws(() => validateState(s));
});
