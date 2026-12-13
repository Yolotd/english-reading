import { addWord, localDay, reviewWord } from "./adult-core.js?v=3";

export function chooseMeanings(lesson, i) {
  const target = lesson.vocab[i][1];
  const others = [...new Set(lesson.vocab.map((pair) => pair[1]))].filter(
    (meaning) => meaning !== target,
  );
  // Shuffle once per card, keeping the choices stable until feedback.
  const options = [target];
  while (options.length < 3 && others.length) {
    const n = Math.floor(Math.random() * others.length);
    options.splice(
      Math.floor(Math.random() * (options.length + 1)),
      0,
      others.splice(n, 1)[0],
    );
  }
  return options;
}

export function inContext(lesson, en) {
  if (!lesson) return "";
  const sentences = [
    ...lesson.sentences.map((s) => s.en),
    ...lesson.passage.paragraphs.flatMap((p) => p.split(/(?<=[.!?])\s+/)),
  ];
  const match = new RegExp(
    "\\b" + en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b",
    "i",
  );
  return sentences.find((line) => match.test(line)) || "";
}

export function recordRecognition(s, lesson, i, correct, now = Date.now()) {
  const [en, zh] = lesson.vocab[i],
    key = en.toLowerCase();
  const row = (s.recognition[lesson.id] ??= []);
  if (row[i] != null) {
    if (s.words[key]?.due <= now)
      reviewWord(s, key, correct ? "remember" : "forgot", now);
    return;
  }
  while (row.length < i) row.push(null);
  row[i] = correct;
  if (!Object.hasOwn(s.words, key)) {
    addWord(s, key, zh, lesson.id, now);
    const date = localDay(now);
    s.newWords[date] = (s.newWords[date] || 0) + 1;
  }
  if (!correct || s.words[key].due <= now)
    reviewWord(s, key, correct ? "remember" : "forgot", now);
}

export function batchSize(s, id) {
  const attempts = (s.recognition[id] || []).filter((v) => v != null);
  const sample =
    attempts.length >= 2
      ? attempts
      : (s.recognition[id - 1] || []).filter((v) => v != null);
  if (
    s.minutes === 15 ||
    (sample.length >= 2 && sample.filter((x) => !x).length >= sample.length / 2)
  )
    return 2;
  if (sample.length >= 3 && sample.every(Boolean)) return 5;
  return 3;
}
export function guidedLines(lesson, index) {
  if (!lesson.bridge) return null;
  const en = lesson.passage.paragraphs[index].split(/(?<=[.!?])\s+/);
  const zh = lesson.passage.zh[index].split(/(?<=[。！？])/);
  if (en.length !== zh.length) return null;
  return en.map((line, i) => [line, zh[i]]);
}
