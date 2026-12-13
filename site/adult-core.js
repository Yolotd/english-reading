import { validateState as validateLegacy } from "./core.js";
export const STORAGE_KEY = "readstep-adult-v2";
const DAY = 86400000;
export const localDay = (now = Date.now()) => {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
export const freshState = () => ({
  version: 2,
  completed: [],
  words: {},
  activity: {},
  cursor: null,
  saved: [],
  minutes: 30,
  startedAt: Date.now(),
  courseReviews: {},
  firstAnswers: {},
  recognition: {},
  assisted: {},
  newWords: {},
  legacyCompleted: 0,
  reviewSession: null,
  labResults: {},
  reviewHistory: [],
});
export function completeLesson(state, id, answers, now = Date.now()) {
  if (
    !Number.isInteger(id) ||
    id < 1 ||
    id > 120 ||
    answers.length < 2 ||
    !Array.from(answers).every((a) => a === true)
  )
    return false;
  if (!state.completed.includes(id)) {
    state.completed.push(id);
    const day = localDay(now);
    state.activity[day] = (state.activity[day] || 0) + 1;
    state.courseReviews[id] = {
      lessonId: id,
      started: now,
      due: now + DAY,
      step: 0,
      count: 0,
    };
  }
  state.cursor = null;
  return true;
}
export const tokenize = (text) =>
  text.match(
    /[A-Za-zÉé]+(?:['’][A-Za-zÉé]+)*(?:-[A-Za-zÉé]+)*|[^A-Za-zÉé]+/g,
  ) || [];
export function addWord(state, en, zh, lesson = 0, now = Date.now()) {
  en = String(en).toLowerCase().trim();
  zh = String(zh).trim();
  if (
    !/^[a-z][a-zé '\-’]{0,79}$/.test(en) ||
    !zh ||
    zh.length > 200 ||
    ["constructor", "prototype"].includes(en)
  )
    throw Error("请填写有效的英文词或短语及中文意思");
  if (!Object.hasOwn(state.words, en))
    state.words[en] = {
      en,
      zh,
      lesson,
      due: now,
      interval: 0,
      reviews: 0,
      lapses: 0,
    };
  else state.words[en].zh = zh;
}
export function reviewWord(state, en, grade, now = Date.now()) {
  const w = state.words[en];
  if (!w || !["forgot", "hard", "remember"].includes(grade)) return;
  w.reviews++;
  if (grade === "forgot") {
    w.lapses++;
    w.interval = 0;
    w.due = now + 10 * 60000;
  } else {
    w.interval =
      grade === "hard"
        ? 1
        : Math.min(
            90,
            Math.max(1, w.interval === 0 ? 1 : Math.round(w.interval * 2.5)),
          );
    w.due = now + w.interval * DAY;
  }
}
export const dueWords = (state, now = Date.now(), limit = 12) =>
  Object.values(state.words)
    .filter((w) => w.due <= now)
    .sort((a, b) => a.due - b.due)
    .slice(0, limit);
export function migrateLegacy(raw) {
  const old = validateLegacy(raw),
    s = freshState();
  s.words = Object.fromEntries(
    Object.entries(old.words).map(([key, w]) => [key, { ...w, lesson: 0 }]),
  );
  s.saved = old.saved;
  s.legacyCompleted = old.completed.length;
  return s;
}
const REVIEW_DAYS = [1, 3, 7, 14, 30];
export const dueCourseReviews = (s, now = Date.now()) =>
  Object.values(s.courseReviews)
    .filter((r) => r.due <= now)
    .sort((a, b) => a.due - b.due);
export function finishCourseReview(s, id, passed, now = Date.now()) {
  const r = s.courseReviews[id];
  if (!r) return false;
  if (now < r.due) {
    s.reviewHistory.push({
      id,
      at: now,
      passed: Boolean(passed),
      scheduled: false,
      nextDue: r.due,
    });
    return false;
  }
  r.count++;
  passed = passed && !r.dirty;
  r.dirty = false;
  if (passed) {
    r.step = Math.min(5, r.step + 1);
    r.due =
      r.step < 5
        ? Math.max(now + DAY, r.started + REVIEW_DAYS[r.step] * DAY)
        : now + 30 * DAY;
  } else {
    r.step = 0;
    r.due = now + DAY;
  }
  s.reviewHistory.push({
    id,
    at: now,
    passed: Boolean(passed),
    scheduled: true,
    nextDue: r.due,
  });
}
export function recordFirstAnswer(s, id, index, correct) {
  if (!s.firstAnswers[id]) s.firstAnswers[id] = [];
  const a = s.firstAnswers[id];
  while (a.length <= index) a.push(null);
  if (a[index] === null) a[index] = Boolean(correct);
}
export function wordLoad(s, now = Date.now()) {
  const overdue = dueWords(s, now, 20000).length,
    used = s.newWords[localDay(now)] || 0;
  return {
    overdue,
    used,
    remainingNew:
      overdue >= 24 ? 0 : Math.max(0, (s.minutes === 15 ? 4 : 8) - used),
    reviewLimit: s.minutes === 15 ? 8 : s.minutes === 30 ? 12 : 24,
  };
}
export function learnBankWord(s, word, correct, now = Date.now()) {
  const existed = Object.hasOwn(s.words, word.en);
  if (!existed && wordLoad(s, now).remainingNew === 0) return false;
  addWord(s, word.en, word.zh, 0, now);
  if (!existed) {
    const date = localDay(now);
    s.newWords[date] = (s.newWords[date] || 0) + 1;
  }
  reviewWord(s, word.en, correct ? "remember" : "forgot", now);
  return true;
}
export function weeklyPlan(s, now = Date.now()) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const today = start.getTime();
  const origin = new Date(s.startedAt);
  origin.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const at = date.getTime();
    const day = Math.round((at - origin.getTime()) / DAY);
    const tomorrow = new Date(at);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const inDay = (r) => (i === 0 || r.due >= at) && r.due < tomorrow.getTime();
    return {
      date: localDay(at),
      type:
        ((day % 7) + 7) % 7 === 5
          ? "review"
          : ((day % 7) + 7) % 7 === 6
            ? "reading"
            : "lesson",
      wordCount: Object.values(s.words).filter(inDay).length,
      courseIds: Object.values(s.courseReviews)
        .filter(inDay)
        .map((r) => r.lessonId),
    };
  });
}
export function validateState(raw) {
  const fail = () => {
    throw Error("备份格式不正确，原有进度已保留");
  };
  if (
    !raw ||
    raw.version !== 2 ||
    !Array.isArray(raw.completed) ||
    raw.completed.length > 120 ||
    new Set(raw.completed).size !== raw.completed.length ||
    raw.completed.some((n) => !Number.isInteger(n) || n < 1 || n > 120)
  )
    fail();
  if (
    !raw.words ||
    typeof raw.words !== "object" ||
    Array.isArray(raw.words) ||
    Object.keys(raw.words).length > 20000
  )
    fail();
  const out = freshState();
  out.completed = [...raw.completed];
  for (const [en, w] of Object.entries(raw.words)) {
    if (
      !w ||
      typeof w.en !== "string" ||
      w.en !== en ||
      typeof w.zh !== "string" ||
      !Number.isInteger(w.lesson) ||
      w.lesson < 0 ||
      w.lesson > 120 ||
      !Number.isFinite(w.due) ||
      w.due < 0 ||
      w.due > 8640000000000000 ||
      !Number.isFinite(w.interval) ||
      w.interval < 0 ||
      w.interval > 90 ||
      !Number.isInteger(w.reviews) ||
      w.reviews < 0 ||
      !Number.isInteger(w.lapses) ||
      w.lapses < 0 ||
      w.lapses > w.reviews
    )
      fail();
    addWord(out, en, w.zh, w.lesson, w.due);
    out.words[en] = {
      en,
      zh: w.zh,
      lesson: w.lesson,
      due: w.due,
      interval: w.interval,
      reviews: w.reviews,
      lapses: w.lapses,
    };
  }
  if (
    !raw.activity ||
    typeof raw.activity !== "object" ||
    Array.isArray(raw.activity) ||
    Object.entries(raw.activity).some(
      ([d, n]) =>
        !/^\d{4}-\d{2}-\d{2}$/.test(d) ||
        !Number.isInteger(n) ||
        n < 0 ||
        n > 120,
    )
  )
    fail();
  out.activity = { ...raw.activity };
  if (raw.cursor !== null) {
    const c = raw.cursor;
    if (
      !c ||
      !Number.isInteger(c.lesson) ||
      c.lesson < 1 ||
      c.lesson > 120 ||
      !Number.isInteger(c.step) ||
      c.step < 0 ||
      c.step > 3 ||
      !Number.isInteger(c.index) ||
      c.index < 0 ||
      (c.step === 0 && c.index > 15) ||
      (c.step === 1 && c.index > 4) ||
      (c.step === 2 && c.index !== 0) ||
      (c.step === 3 && c.index > 4)
    )
      fail();
    out.cursor = { lesson: c.lesson, step: c.step, index: c.index };
  }
  if (
    !Array.isArray(raw.saved) ||
    raw.saved.length > 100 ||
    new Set(raw.saved.map((a) => a?.id)).size !== raw.saved.length ||
    raw.saved.some(
      (a) =>
        !a ||
        typeof a.id !== "string" ||
        !a.id ||
        a.id.length > 80 ||
        typeof a.title !== "string" ||
        a.title.length > 100 ||
        typeof a.text !== "string" ||
        a.text.length > 30000,
    )
  )
    fail();
  out.saved = raw.saved.map(({ id, title, text }) => ({ id, title, text }));
  if (![15, 30, 45].includes(raw.minutes)) fail();
  out.minutes = raw.minutes;
  if (
    !Number.isFinite(raw.startedAt) ||
    raw.startedAt < 0 ||
    !Number.isInteger(raw.legacyCompleted) ||
    raw.legacyCompleted < 0 ||
    raw.legacyCompleted > 60
  )
    fail();
  out.startedAt = raw.startedAt;
  out.legacyCompleted = raw.legacyCompleted;
  if (raw.reviewSession !== null && raw.reviewSession !== undefined) {
    const c = raw.reviewSession;
    if (
      !c ||
      !Number.isInteger(c.lesson) ||
      c.lesson < 1 ||
      c.lesson > 120 ||
      !Number.isInteger(c.step) ||
      c.step < 1 ||
      c.step > 3 ||
      !Number.isInteger(c.index) ||
      c.index < 0 ||
      c.index > 4 ||
      typeof c.clean !== "boolean"
    )
      fail();
    out.reviewSession = {
      lesson: c.lesson,
      step: c.step,
      index: c.index,
      clean: c.clean,
    };
  }
  for (const key of ["courseReviews", "firstAnswers", "newWords"])
    if (!raw[key] || typeof raw[key] !== "object" || Array.isArray(raw[key]))
      fail();
  for (const [id, r] of Object.entries(raw.courseReviews)) {
    if (
      !/^\d+$/.test(id) ||
      !out.completed.includes(Number(id)) ||
      !r ||
      r.lessonId !== Number(id) ||
      !Number.isFinite(r.started) ||
      r.started < 0 ||
      !Number.isFinite(r.due) ||
      r.due < 0 ||
      !Number.isInteger(r.step) ||
      r.step < 0 ||
      r.step > 5 ||
      !Number.isInteger(r.count) ||
      r.count < 0 ||
      (r.dirty !== undefined && typeof r.dirty !== "boolean")
    )
      fail();
    out.courseReviews[id] = { ...r };
  }
  if (out.completed.some((id) => !Object.hasOwn(out.courseReviews, id))) fail();
  if (
    out.reviewSession &&
    !Object.hasOwn(out.courseReviews, out.reviewSession.lesson)
  )
    fail();
  for (const [id, a] of Object.entries(raw.firstAnswers)) {
    if (
      !/^\d+$/.test(id) ||
      Number(id) < 1 ||
      Number(id) > 120 ||
      !Array.isArray(a) ||
      a.length > 12 ||
      a.some((v) => v !== null && typeof v !== "boolean")
    )
      fail();
    out.firstAnswers[id] = [...a];
  }
  // Optional fields keep existing v2 backups valid without guessing past results.
  for (const key of ["recognition", "assisted"]) {
    if (raw[key] === undefined) continue;
    if (!raw[key] || typeof raw[key] !== "object" || Array.isArray(raw[key]))
      fail();
    for (const [id, value] of Object.entries(raw[key])) {
      if (!/^[1-9]\d*$/.test(id) || Number(id) > 120) fail();
      if (key === "assisted") {
        if (value !== true) fail();
        out.assisted[id] = true;
      } else {
        if (
          !Array.isArray(value) ||
          value.length > 10 ||
          value.some((v) => v !== null && typeof v !== "boolean")
        )
          fail();
        out.recognition[id] = value.slice();
      }
    }
  }
  for (const [date, n] of Object.entries(raw.newWords)) {
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isInteger(n) ||
      n < 0 ||
      n > 3000
    )
      fail();
    out.newWords[date] = n;
  }
  if (
    !raw.labResults ||
    typeof raw.labResults !== "object" ||
    Array.isArray(raw.labResults) ||
    !Array.isArray(raw.reviewHistory) ||
    raw.reviewHistory.length > 10000
  )
    fail();
  for (const [id, r] of Object.entries(raw.labResults)) {
    if (
      !/^\d+$/.test(id) ||
      Number(id) < 0 ||
      Number(id) > 11 ||
      !r ||
      typeof r.first !== "boolean" ||
      typeof r.last !== "boolean" ||
      !Number.isInteger(r.attempts) ||
      r.attempts < 1
    )
      fail();
    out.labResults[id] = { first: r.first, last: r.last, attempts: r.attempts };
  }
  for (const r of raw.reviewHistory) {
    if (
      !r ||
      !Number.isInteger(r.id) ||
      !out.completed.includes(r.id) ||
      !Number.isFinite(r.at) ||
      r.at < 0 ||
      typeof r.passed !== "boolean" ||
      typeof r.scheduled !== "boolean" ||
      !Number.isFinite(r.nextDue) ||
      r.nextDue < 0
    )
      fail();
    out.reviewHistory.push({
      id: r.id,
      at: r.at,
      passed: r.passed,
      scheduled: r.scheduled,
      nextDue: r.nextDue,
    });
  }
  return out;
}
