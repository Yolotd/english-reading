import { stages, lessons } from "./data/adult/index.js";
import { earlyGlossary } from "./data/curriculum.js";
import { interfaceCases } from "./data/interface-lab.js";
import { lexicon } from "./data/lexicon.js";
import {
  renderPlan,
  renderGrammar,
  grammarCard,
  renderBank,
  renderBankSession,
} from "./adult-ui.js";
import { articles as legacyArticles } from "./data/library.js";
const articles = legacyArticles.filter((a) => a.level >= 2);
import {
  STORAGE_KEY,
  freshState,
  validateState,
  completeLesson,
  addWord,
  reviewWord,
  dueWords,
  tokenize,
  localDay,
  migrateLegacy,
  dueCourseReviews,
  finishCourseReview,
  weeklyPlan,
  wordLoad,
  learnBankWord,
  recordFirstAnswer,
} from "./adult-core.js";

const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
let labIndex = 0,
  labSelected = null,
  labComplete = false;
let corruptBackup = null;
let state = freshState(),
  storageOK = true,
  view = "home",
  session = null,
  review = null,
  reading = null,
  readMode = "original",
  filter = 0,
  wordFilter = "",
  selectedWord = null,
  bank = null,
  grammarDetail = null;
try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      state = validateState(JSON.parse(raw));
    } catch {
      corruptBackup = raw;
      storageOK = false;
    }
  } else {
    const old = localStorage.getItem("readstep-progress-v1");
    if (old) {
      try {
        state = migrateLegacy(JSON.parse(old));
      } catch {
        /* Keep original legacy storage intact. */
      }
    }
  }
} catch {
  storageOK = false;
}
const dict = {};
for (const [en, zh] of lessons.flatMap((l) => l.vocab)) {
  const key = en.toLowerCase();
  dict[key] =
    dict[key] && !dict[key].includes(zh)
      ? dict[key] + "；" + zh
      : dict[key] || zh;
}
Object.assign(dict, {
  i: "我",
  you: "你；你们",
  he: "他",
  she: "她",
  it: "它；这件事",
  we: "我们",
  they: "他们；她们；它们",
  a: "一个（不特指）",
  an: "一个（元音前）",
  the: "这个；那个（特指）",
  is: "是（单数）",
  am: "是（与 I 搭配）",
  are: "是（复数或 you）",
  was: "以前是（单数）",
  were: "以前是（复数）",
  be: "是；成为",
  to: "到；用于动作前",
  of: "……的",
  and: "和；并且",
  but: "但是",
  or: "或者",
  in: "在……里",
  on: "在……上",
  at: "在某处／某时",
  for: "为了；给；持续",
  with: "和……一起；带有",
  from: "从……",
  not: "不",
  no: "不；没有",
  yes: "是的",
  this: "这个",
  that: "那个；连接后面的说明",
  these: "这些",
  those: "那些",
  my: "我的",
  your: "你的",
  his: "他的",
  her: "她的；她",
  our: "我们的",
  their: "他们的",
  me: "我（动作对象）",
  him: "他（动作对象）",
  us: "我们（动作对象）",
  them: "他们（动作对象）",
  do: "做；辅助提问",
  does: "做；辅助提问（单数）",
  did: "做过；过去提问",
  have: "有；完成动作的标记",
  has: "有（单数）",
  had: "以前有",
  can: "能；可以",
  will: "将要",
  would: "会；愿意",
  should: "应该",
  must: "必须",
  if: "如果；是否",
  because: "因为",
  so: "所以；那么",
  as: "作为；像；当……时",
  by: "通过；在……旁边",
  about: "关于；大约",
  up: "向上",
  out: "向外",
  all: "全部",
  some: "一些",
  any: "任何；一些（疑问或否定）",
  there: "那里；there is 表示有",
  here: "这里",
  then: "然后；那时",
  than: "比",
  when: "什么时候；当……时",
  where: "哪里；在……的地方",
  what: "什么；所……的事",
  who: "谁；……的人",
  which: "哪一个；连接补充说明",
  how: "怎样",
  why: "为什么",
  "don't": "不（do not）",
  "doesn't": "不（does not）",
  "didn't": "没有（did not）",
  "it's": "它是（it is）",
  "i'm": "我是（I am）",
  "can't": "不能（cannot）",
  "isn't": "不是（is not）",
  "that's": "那是（that is）",
});
const baseDict = Object.fromEntries(lexicon.map((w) => [w.en, w.zh]));
for (const w of lexicon) {
  for (const form of w.forms.split("/")) {
    const parts = form.split(":");
    if (parts.length === 2)
      for (const value of parts[1].split(",")) {
        if (/^[a-z]+$/.test(value) && !Object.hasOwn(baseDict, value))
          baseDict[value] = w.zh;
      }
  }
}
Object.assign(dict, earlyGlossary);
dict.water = "水；浇水（作动作时）";
function lookup(w) {
  const key = w.toLowerCase().replaceAll("’", "'");
  const current = session
    ? lessons[session.id - 1].vocab.find(([en]) => en.toLowerCase() === key)
    : null;
  return current
    ? current[1]
    : Object.hasOwn(dict, key)
      ? dict[key]
      : Object.hasOwn(state.words, key)
        ? state.words[key].zh
        : Object.hasOwn(baseDict, key)
          ? baseDict[key]
          : "";
}
function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("visible");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $("#toast").classList.remove("visible"), 3500);
}
function persist() {
  if (corruptBackup !== null) {
    toast("旧进度损坏，已保护原始数据。请到设置导出原始记录，再导入有效备份。");
    return false;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    storageOK = true;
    return true;
  } catch {
    storageOK = false;
    toast("当前无法保存进度，请到设置导出备份，关闭网页前妥善保存。");
    return false;
  }
}
function reportSave(message) {
  if (persist()) toast(message);
}
function readingWords(text, mode) {
  if (mode !== "chunks") return words(text);
  const chunks =
    typeof Intl.Segmenter === "function"
      ? [
          ...new Intl.Segmenter("en", { granularity: "sentence" }).segment(
            text,
          ),
        ].map((s) => s.segment)
      : text.match(/[^.!?]+[.!?]*\s*/g) || [text];
  return chunks
    .map((s) => `<span class="reading-line">${words(s)}</span>`)
    .join("");
}

function button(label, action, cls = "", extra = "") {
  return `<button class="${cls}" data-action="${action}" ${extra}>${label}</button>`;
}
const icon = {
  home: "⌂",
  path: "◎",
  grammar: "≡",
  lab: "▣",
  plan: "◷",
  bank: "Aa",
  library: "▤",
  words: "▧",
  settings: "⚙",
};
const labels = {
  home: "今日学习",
  path: "课程目录",
  grammar: "阅读语法",
  lab: "界面实战",
  plan: "复习计划",
  bank: "3000 高频词",
  library: "阅读练习",
  words: "个人词库",
  settings: "学习设置",
};
function words(text) {
  return tokenize(text)
    .map((t) =>
      /^[A-Za-z]/.test(t)
        ? `<button class="word" data-word="${esc(t)}" aria-label="查词 ${esc(t)}">${esc(t)}</button>`
        : esc(t),
    )
    .join("");
}
function nav(v) {
  view = v;
  session = null;
  review = null;
  reading = null;
  bank = null;
  grammarDetail = null;
  render();
  window.scrollTo(0, 0);
}
function render() {
  const next = state.cursor
    ? lessons[state.cursor.lesson - 1]
    : lessons.find((l) => !state.completed.includes(l.id));
  $("#app").innerHTML =
    `<aside class="sidebar"><a class="brand" href="#" data-action="nav" data-view="home"><img src="./icon.svg" alt="" width="38" height="38"><span>慢慢读<small>成人实用英语</small></span></a><nav aria-label="主导航">${Object.entries(
      labels,
    )
      .map(([k, v]) =>
        button(
          `<span aria-hidden="true">${icon[k]}</span>${v}`,
          "nav",
          `nav-item ${view === k ? "active" : ""}`,
          `data-view="${k}" ${view === k ? 'aria-current="page"' : ""}`,
        ),
      )
      .join(
        "",
      )}</nav><div class="sidebar-bottom"><span class="tiny-book">Aa</span><p>词汇、语法、阅读，<br>一步步用起来。</p><small>进度仅保存在当前浏览器</small></div></aside><div class="workspace"><header class="topbar"><span>你的英语阅读练习</span><span class="local-badge"><i></i> ${storageOK ? "本机保存" : "临时模式，请备份"}</span></header><main id="main" tabindex="-1">${bank ? renderBankSession(bank, { esc, button }) : review ? renderReview() : session ? renderLesson() : reading ? renderReading() : grammarDetail ? grammarDetailPage() : view === "home" ? home(next) : view === "path" ? path() : view === "grammar" ? renderGrammar(state, lessons, { esc, button }) : view === "lab" ? renderLab() : view === "plan" ? renderPlan(state, lessons, { esc, button }) : view === "bank" ? renderBank(state, lexicon, { esc, button }) : view === "library" ? library() : view === "words" ? vocabulary() : settings()}</main><footer>慢慢读 · 成人实用英语<span>语法 · 词汇 · 阅读 · 复习</span></footer></div>`;
  if (session || review)
    requestAnimationFrame(() => $("#main")?.focus({ preventScroll: true }));
}
function home(next) {
  const load = wordLoad(state),
    reviews = dueCourseReviews(state),
    plan = weeklyPlan(state)[0],
    current = state.reviewSession
      ? lessons[state.reviewSession.lesson - 1]
      : reviews.length
        ? lessons[reviews[0].lessonId - 1]
        : next || lessons[0];
  return `<section class="page-heading"><div><span class="eyebrow">每天 30 分钟，可分两次</span><h1>把英语用在你的日常里。</h1><p>看懂英文界面、工作邮件和日常文章。词汇、语法与阅读一起练，复习有明确安排。</p></div></section>${state.legacyCompleted ? `<p class="migration-note">旧版 ${state.legacyCompleted} 课记录已保留，词库已带入。新版课程重新编号，原始浏览器记录未覆盖。</p>` : ""}<div class="home-grid"><section class="today-panel"><div class="lesson-top"><span class="pill">${next ? `第 ${current.id} 课 / 共 120 课${reviews.length || state.reviewSession ? " · 复习" : ""}` : "主线已学完，继续独立阅读"}</span><span>${state.minutes} 分钟，可拆分</span></div><div class="today-copy"><h2>${next ? esc(current.title) : "检验陌生文章的理解"}</h2><p>${esc(current.goal)}</p></div><div class="sentence-preview"><span class="preview-label">本课语法 · ${esc(current.grammar.name)}</span><p lang="en">${esc(current.sentences[0].en)}</p><p class="preview-meaning">${esc(current.sentences[0].zh)}</p><div class="preview-line"><span>${esc(current.grammar.form)}</span></div></div>${button(next ? (reviews.length || state.reviewSession ? "先完成到期复习" : "开始今日课程") : "去阅读练习", next ? "daily" : "nav", "primary", next ? `data-id="${next.id}"` : 'data-view="library"')}<p class="quiet-note">${reviews.length ? `${reviews.length} 节课程到期需重温。` : "学完后自动安排第 1、3、7、14、30 天课程复习。"}</p></section><aside class="home-right"><section class="stats-panel"><div class="section-top"><h2>学习记录</h2><span class="mini-seed">◒</span></div><div class="big-number">${state.completed.length}<small>/ 120 课</small></div><div class="progress-track"><div style="width:${(state.completed.length / 120) * 100}%"></div></div><div class="stat-row"><span>个人词库</span><strong>${Object.keys(state.words).length} <small>个词与短语</small></strong></div><p class="fine">课程通过与词库数量都不等于独立阅读能力。首次答题正确率在课程目录查看。</p></section><section class="review-panel"><div class="section-top"><h2>今天的复习与新词</h2><span class="clock">◷</span></div><p>${load.overdue} 个词到期 · 最多新增 ${load.remainingNew} 个高频词</p>${button("查看复习安排", "nav", "text-button", 'data-view="plan"')}${button("学习高频词", "bank", "text-button")}</section></aside></div><section class="prescription"><h2>前 15 分钟，词汇与复习</h2><p>先回忆到期词，再学一组新词。建议每天新增约 8 个词，课程中新收的词也计入额度。到期词过多会暂停词汇专项新增。</p>${button("练习英文界面", "nav", "outline", 'data-view="lab"')}<h2>后 15 分钟，语法与阅读</h2><p>讲清一个语法规则，在例句和成人场景文章里使用，再做理解检查。</p><p class="fine">${plan.type === "review" ? "今天建议集中复习，回到旧课重新检验。" : plan.type === "reading" ? "今天建议泛读，选一篇没读过的文章。" : "今天建议学习新课，同时完成到期复习。"}</p></section><section class="below"><div class="section-top"><h2>十二个单元，逐步进入长文</h2>${button("查看全部课程", "nav", "text-button", 'data-view="path"')}</div><div class="milestones">${stages.map((st, i) => `<button class="milestone" data-action="stage" data-stage="${i}"><span class="stage-num">${i + 1}</span><div><h3>${esc(st.title)}</h3><p>${esc(st.subtitle)}</p></div></button>`).join("")}</div></section>`;
}

function path() {
  return `<div class="page-heading"><div><h1>学习路线</h1><p>从短句起步，逐步减少提示。每单元第 9 课复习，第 10 课做综合阅读，走多快由你决定。</p></div></div><div class="stage-tabs" role="group" aria-label="学习阶段">${stages.map((s, i) => button(`${i + 1} ${esc(s.title)}`, "stage", i === filter ? "chosen" : "", `data-stage="${i}" aria-pressed="${filter === i}"`)).join("")}</div><section class="stage-banner"><span class="stage-num">${filter + 1}</span><div><h2>${esc(stages[filter].title)}</h2><p>${esc(stages[filter].description)}</p></div><span>${lessons.filter((l) => l.stage === filter && state.completed.includes(l.id)).length} / 10 完成</span></section><div class="lesson-list">${lessons
    .filter((l) => l.stage === filter)
    .map(
      (l) =>
        `<button class="lesson-row" data-action="lesson" data-id="${l.id}"><span class="lesson-index ${state.completed.includes(l.id) ? "done" : ""}">${state.completed.includes(l.id) ? "✓" : String(l.id).padStart(2, "0")}</span><div><h3>${esc(l.title)}</h3><p>${esc(l.goal)}</p>${state.firstAnswers[l.id] ? `<small class="first-score">首次作答 ${state.firstAnswers[l.id].filter((x) => x === true).length} / ${state.firstAnswers[l.id].filter((x) => x !== null).length} 正确</small>` : ""}</div><span class="lesson-meta">${l.kind === "checkpoint" ? "综合检验" : l.kind === "review" ? "单元复习" : "词汇 + 语法 + 阅读"}<b>›</b></span></button>`,
    )
    .join(
      "",
    )}</div><p class="fine">可随时选课。建议首次按顺序学习，理解吃力时退回前一阶段。完成基础路线后，继续在阅读书架练习陌生文章。</p>`;
}
function startLesson(id, resume = false, asReview = false) {
  const l = lessons.find((l) => l.id === id);
  if (!l) return;
  view = "home";
  const c =
    asReview && state.reviewSession?.lesson === id
      ? state.reviewSession
      : resume && state.cursor?.lesson === id
        ? state.cursor
        : null;
  session = {
    id,
    step: c?.step || 0,
    index: c?.index || 0,
    revealed: false,
    answers: [],
    selected: null,
    mode: "original",
    asReview,
    reviewClean: true,
    grammarChoice: null,
    grammarPassed: false,
  };
  if (asReview) {
    session.step = c?.step || 1;
    session.index = c?.index || 0;
    session.reviewClean = !state.courseReviews[id]?.dirty && c?.clean !== false;
  }
  if (session.step === 1 && session.index > 0) session.grammarPassed = true;
  if (session.step >= 3) {
    session.step = 3;
    if (session.index >= l.questions.length) session.index = 0;
    session.answers = Array(session.index).fill(true);
  } else if (session.step === 0)
    session.index = Math.min(session.index, l.vocab.length - 1);
  else if (session.step === 1)
    session.index = Math.min(session.index, l.sentences.length - 1);
  saveCursor();
  render();
  window.scrollTo(0, 0);
}
function saveCursor() {
  if (session?.asReview) {
    state.reviewSession = {
      lesson: session.id,
      step: session.step,
      index: session.index,
      clean: session.reviewClean,
    };
    persist();
    return;
  }
  if (session) {
    state.cursor = {
      lesson: session.id,
      step: session.step,
      index: session.index,
    };
    persist();
  }
}
function stepNext() {
  session.step++;
  session.index = 0;
  session.revealed = false;
  session.selected = null;
  saveCursor();
  render();
  window.scrollTo(0, 0);
}
function renderLab() {
  if (labComplete)
    return `<section class="study-panel completion"><h1>界面实战已完成</h1><p>首次作答 ${Object.values(state.labResults).filter((r) => r.first).length} / ${interfaceCases.length} 正确。</p><p>先弄清条件与后果，再做操作。通过模拟练习仍不等于熟悉所有应用界面。</p>${button("查看各题记录", "lab-case", "primary", 'data-id="0"')}</section>`;
  const c = interfaceCases[labIndex];
  return `<div class="page-heading"><div><h1>英文界面实战</h1><p>模拟真实使用中的提示与后果。先读英文，再判断怎样操作，尤其注意否定、条件、付费与权限。</p></div></div><div class="stage-tabs">${interfaceCases.map((x, i) => button(String(i + 1), "lab-case", labIndex === i ? "chosen" : "", `data-id="${i}" aria-label="练习 ${i + 1} ${esc(x.title)}"`)).join("")}</div><section class="study-panel"><span class="eyebrow">${state.labResults[labIndex] ? `本题首次${state.labResults[labIndex].first ? "正确" : "错误"} · 已尝试 ${state.labResults[labIndex].attempts} 次 · ` : ""}模拟界面 ${labIndex + 1} / ${interfaceCases.length}</span><h2>${esc(c.title)}</h2><div class="ui-message" lang="en">${words(c.text)}</div>${quiz({ prompt: c.task, options: c.options, answer: c.answer, explanation: c.explanation }, labIndex, interfaceCases.length, labSelected, "lab-answer", "lab-next")}</section>`;
}
function grammarDetailPage() {
  const l = lessons[grammarDetail - 1];
  return `<div class="session-header">${button("‹ 返回语法目录", "nav", "text-button", 'data-view="grammar"')}<span>第 ${l.id} 课 · ${esc(l.title)}</span></div><section class="study-panel">${grammarCard(l.grammar, { esc, button })}${button("进入本课练习", "lesson", "primary", `data-id="${l.id}"`)}</section>`;
}
function renderLesson() {
  const l = lessons[session.id - 1];
  const step = session.step;
  const names = ["重点词汇", "语法与例句", "阅读应用", "理解检查"];
  let content = "";
  if (step === 0) {
    const i = Math.min(session.index, l.vocab.length - 1);
    const [en, zh] = l.vocab[i];
    content = `<div class="session-label">本课重点词汇 <span>${i + 1} / ${l.vocab.length}</span></div><div class="vocab-flash"><span class="eyebrow">看一眼英文，在心里猜猜意思</span><h2 lang="en">${esc(en)}</h2>${session.revealed ? `<p class="word-meaning">${esc(zh)}</p>` : button("看看意思", "reveal", "outline")}<p class="fine">看词形、词性与常见含义，然后在本课句子里确认它的具体用法。</p></div><div class="session-actions">${session.revealed ? button(i === l.vocab.length - 1 ? "开始读句子" : "收进词库，继续", "vocab-next", "primary") : ""}</div>`;
  }
  if (step === 1) {
    const i = Math.min(session.index, l.sentences.length - 1),
      s = l.sentences[i];
    content = `${grammarCard(l.grammar, { esc, button })}${session.grammarPassed ? "" : quiz(l.grammar.check, 0, 1, session.grammarChoice, "grammar-answer", "grammar-confirm")}${l.tip === l.grammar.rule ? "" : `<div class="tip-box"><span>阅读要点</span><p>${esc(l.tip)}</p></div>`}<div class="session-label">点英文词可以查意思 <span>${i + 1} / ${l.sentences.length}</span></div><div class="sentence-study" lang="en">${session.revealed ? s.chunks.map((c, j) => `<span class="chunk chunk-${j % 3}">${words(c)}</span>`).join(" ") : words(s.en)}</div>${session.revealed ? `<p class="sentence-zh">${esc(s.zh)}</p>` : button("分开看看这句话", "reveal", "outline")}<div class="session-actions">${session.revealed && session.grammarPassed ? button(i === l.sentences.length - 1 ? "进入阅读应用" : "我理解了，下一句", "sentence-next", "primary") : ""}</div>`;
  }
  if (step === 2) {
    content = `<div class="section-top"><span class="pill">阅读应用 · 原创成人训练材料</span><div class="mode-tabs">${["original", "chunks", "zh"].map((m, i) => button(["原文", "逐句", "中文帮助"][i], "mode", session.mode === m ? "chosen" : "", `data-mode="${m}"`)).join("")}</div></div><article class="reading-text"><h2 lang="en">${esc(l.passage.title)}</h2>${l.passage.paragraphs.map((p, i) => `<p lang="en" class="${session.mode === "chunks" ? "line-reading" : ""}">${readingWords(p, session?.mode || readMode)}</p>${session.mode === "zh" ? `<p class="translation">${esc(l.passage.zh[i])}</p>` : ""}`).join("")}</article><div class="session-actions">${button("读完了，检查理解", "next-step", "primary")}</div><p class="fine">先独立阅读，再按需查词和看中文。作答时尽量回到英文寻找证据。</p>`;
  }
  if (step === 3) {
    const i = session.index,
      q = l.questions[i];
    content = quiz(
      q,
      i,
      l.questions.length,
      session.selected,
      "lesson-answer",
      "quiz-next",
    );
  }
  if (step === 4) {
    content = `<div class="completion"><div class="completion-icon">✓</div><span class="eyebrow">第 ${l.id} 课已完成</span><h2>本课理解检查已完成。</h2><p>词汇已进入复习队列，课程复习安排在复习计划中。对照首次答题表现，再用陌生材料验证。</p><div class="summary-chips">${l.vocab.map(([en]) => `<span>${esc(en)}</span>`).join("")}</div>${session.asReview ? button("查看剩余复习", "nav", "primary", 'data-view="plan"') : l.id < 120 ? button("继续下一课", "lesson", "primary", `data-id="${l.id + 1}"`) : button("到阅读书架继续练习", "nav", "primary", 'data-view="library"')}${button("今天先到这里", "nav", "outline", 'data-view="home"')}</div>`;
  }
  return `<div class="session-header">${button("‹ 返回首页", "nav", "text-button", 'data-view="home"')}<span>第 ${l.id} 课 · ${esc(l.title)}</span></div>${step < 4 ? `<div class="steps">${names.map((n, i) => `<span class="${i === step ? "current" : i < step ? "finished" : ""}"><b>${i < step ? "✓" : i + 1}</b>${n}</span>`).join("")}</div>` : ""}<section class="study-panel">${content}</section>`;
}
function quiz(q, i, total, selected, action, nextAction) {
  const answered = selected !== null,
    correct = selected === q.answer;
  return `<div class="session-label">理解检查 <span>${i + 1} / ${total}</span></div><h2 class="quiz-prompt">${esc(q.prompt)}</h2><div class="quiz-options">${q.options.map((o, j) => button(`<span>${String.fromCharCode(65 + j)}</span>${esc(o)}`, action, `${answered && j === selected ? (correct ? "correct" : "incorrect") : ""}`, `data-choice="${j}" ${answered ? "disabled" : ""}`)).join("")}</div>${answered ? `<div class="answer-feedback ${correct ? "good" : "retry"}"><strong>${correct ? "理解对了。" : "再想一想。"}</strong><p>${esc(q.explanation)}</p></div><div class="session-actions">${button(correct ? (i === total - 1 ? "完成理解检查" : "下一题") : "重新选择", nextAction, "primary", `data-correct="${correct}"`)}</div>` : `<p class="fine">读完题目再选择，答错可以重新试。</p>`}`;
}
function beginReview(after = null) {
  const queue = dueWords(state, Date.now(), 24).map((w) => w.en);
  if (!queue.length) {
    if (after) startLesson(after, true);
    else toast("现在没有到期词。");
    return;
  }
  review = { queue, index: 0, revealed: false, after };
  view = "home";
  session = null;
  render();
}
function renderReview() {
  const w = state.words[review.queue[review.index]];
  return `<div class="session-header">${button("‹ 暂停复习", "nav", "text-button", 'data-view="home"')}<span>轻松复习 · ${review.index + 1} / ${review.queue.length}</span></div><section class="study-panel"><div class="vocab-flash"><span class="eyebrow">看到这个词，你还记得吗？</span><h2 lang="en">${esc(w.en)}</h2>${review.revealed ? `<p class="word-meaning">${esc(w.zh)}</p>` : button("显示意思", "review-reveal", "outline")}</div>${review.revealed ? `<p class="fine center">根据看到答案前的真实感觉选择。</p><div class="rating-actions">${button("忘记了", "rating", "outline", 'data-grade="forgot"')}${button("有点印象", "rating", "outline", 'data-grade="hard"')}${button("记得", "rating", "primary", 'data-grade="remember"')}</div>` : ""}<p class="fine center">简单间隔复习，每轮最多 24 个，首页会显示全部到期数量。剩下的词会保留到后续复习。</p></section>`;
}
function library() {
  return `<div class="page-heading"><div><h1>阅读书架</h1><p>先选难度合适的文章。熟悉后换一篇，试试能不能独立读懂。</p></div>${button("粘贴自己的英文", "custom", "primary")}</div><section class="source-section"><h2>转到真实英文网页</h2><p>以下是原始英文网站。先带着一个问题读，找出证据，再决定要不要查词。可复制一小段到本站自由阅读。</p><div class="source-links"><a href="https://support.microsoft.com/en-us/windows/hardware/input-devices/manage-the-language-and-keyboard-input-layout-settings-in-windows" target="_blank" rel="noopener noreferrer"><strong>Windows 语言设置帮助</strong><span>任务：显示语言和应用语言是否必须相同？找到设置路径。</span></a><a href="https://consumer.ftc.gov/articles/getting-and-out-free-trials-auto-renewals-and-negative-option-subscriptions" target="_blank" rel="noopener noreferrer"><strong>美国消费者信息 · 免费试用与续费</strong><span>任务：找出试用、收费和取消的关系，核对你理解的条件。</span></a><a href="https://www.nasa.gov/news/recently-published/" target="_blank" rel="noopener noreferrer"><strong>NASA 英文资讯</strong><span>任务：挑一篇感兴趣的文章，先读标题和首段，说出主体、事件和时间。</span></a></div><p class="fine">外部网站由各自机构维护，难度和内容会变化。下方本站文章为原创训练材料，不能当作美国新闻原文。</p></section><div class="article-grid">${articles.map((a, i) => `<button class="article-card" data-action="article" data-id="${a.id}"><div class="book-art art-${i % 4}"><span>${["Everyday", "Curiosity", "Small stories", "New ideas"][i % 4]}</span><strong lang="en">${esc(a.englishTitle)}</strong><span class="art-symbol">${["◒", "✳", "▥", "◈"][i % 4]}</span></div><div class="article-info"><span class="eyebrow">${["入门", "基础", "初级", "基础进阶", "中级", "中级拓展"][a.level]} · ${esc(a.topic)} · 约 ${a.minutes} 分钟</span><h2>${esc(a.title)}</h2><span class="text-button">开始阅读 ↗</span></div></button>`).join("")}</div>${state.saved.length ? `<section class="below"><h2>我保存的文章</h2>${state.saved.map((a) => `<div class="saved-row">${button(esc(a.title), "saved", "text-button", `data-id="${esc(a.id)}"`)}${button("移除", "delete-article", "text-button", `data-id="${esc(a.id)}"`)}</div>`).join("")}</section>` : ""}`;
}
function renderReading() {
  if (reading.custom)
    return `<div class="page-heading"><div><h1>读自己感兴趣的英文</h1><p>粘贴一小段开始，支持查词和保存。这里提供词义帮助，暂不提供自动全文翻译。</p></div></div><section class="study-panel"><label for="article-title">文章标题</label><input id="article-title" maxlength="100" placeholder="例如，我想了解的一个工具"><label for="custom-text">英文内容</label><textarea id="custom-text" maxlength="30000" rows="10" placeholder="在这里粘贴英文，建议先从 50～200 词开始。"></textarea>${button("开始读这篇文章", "read-custom", "primary")}</section>`;
  const a = reading.article,
    known = tokenize(a.paragraphs.join(" ")).filter((t) => /^[a-z]/i.test(t)),
    familiar = known.filter((t) => {
      const w = state.words[t.toLowerCase()];
      return w && w.interval >= 3;
    }).length;
  return `<div class="session-header">${button("‹ 返回书架", "nav", "text-button", 'data-view="library"')}<span>${esc(a.title)}</span></div><section class="study-panel"><div class="section-top"><span class="pill">${known.length} 词 · 约 ${Math.max(1, Math.ceil(known.length / 70))} 分钟</span><div class="mode-tabs">${button("原文", "read-mode", readMode === "original" ? "chosen" : "", 'data-mode="original"')}${button("逐句", "read-mode", readMode === "chunks" ? "chosen" : "", 'data-mode="chunks"')}${a.zh ? button("中文帮助", "read-mode", readMode === "zh" ? "chosen" : "", 'data-mode="zh"') : ""}</div></div><article class="reading-text"><h1 lang="en">${esc(a.englishTitle || a.title)}</h1>${a.paragraphs.map((p, i) => `<p lang="en" class="${readMode === "chunks" ? "line-reading" : ""}">${readingWords(p, session?.mode || readMode)}</p>${readMode === "zh" && a.zh ? `<p class="translation">${esc(a.zh[i])}</p>` : ""}`).join("")}</article><p class="fine">已复习到较长间隔的词约占本文 ${known.length ? Math.round((familiar / known.length) * 100) : 0}%。这是练习记录估算，不代表阅读理解分数。</p>${a.personal ? button("保存到我的书架", "save-article", "outline") : ""}${a.questions ? `<div class="reading-quiz"><h2>合上中文，看看理解了吗</h2>${reading.quizDone ? `<div class="answer-feedback good"><strong>这篇文章的理解检查已完成。</strong><p>换一篇同阶段文章继续，看看能否减少查词。</p></div>` : quiz(a.questions[reading.index], reading.index, a.questions.length, reading.selected, "article-answer", "article-next")}</div>` : ""}</section>`;
}
function vocabulary() {
  const all = Object.values(state.words).filter(
    (w) =>
      !wordFilter ||
      w.en.includes(wordFilter.toLowerCase()) ||
      w.zh.includes(wordFilter),
  );
  return `<div class="page-heading"><div><h1>我的词库</h1><p>在课程里遇见的词，和阅读时主动收下的词，都在这里。</p></div>${button("复习到期词", "review", "primary")}</div><label class="search-label" for="word-search">搜索英文或中文</label><input id="word-search" type="search" value="${esc(wordFilter)}" placeholder="找一个词，例如 book"><div class="word-table"><div class="word-table-head"><span>单词 / 短语</span><span>中文意思</span><span>复习状态</span></div>${all.length ? all.map((w) => `<button class="word-row" data-word="${esc(w.en)}"><strong lang="en">${esc(w.en)}</strong><span>${esc(w.zh)}</span><small>${w.reviews === 0 ? "等待复习" : w.due <= Date.now() ? "可以复习了" : `${new Date(w.due).toLocaleDateString("zh-CN")} 再见`}</small></button>`).join("") : `<div class="empty"><h2>${wordFilter ? "没有找到这个词" : "先读一句，再收下一个词。"}</h2><p>完成第一组词练习，它们就会出现在这里。</p>${button("开始第一课", "lesson", "primary", 'data-id="1"')}</div>`}</div>`;
}
function settings() {
  return `<div class="page-heading"><div><h1>学习设置</h1><p>给自己留一点空间，也给进度留一份备份。</p></div></div><section class="settings-section"><h2>今天想学多久</h2><p>调整首页的时间提醒。课程可以随时停下，回来接着读。</p><div class="mode-tabs">${[15, 30, 45].map((n) => button(`${n} 分钟`, "minutes", state.minutes === n ? "chosen" : "", `data-minutes="${n}" aria-pressed="${state.minutes === n}"`)).join("")}</div></section><section class="settings-section"><h2>备份学习进度</h2><p>进度保存在当前设备的这个浏览器。换电脑、换浏览器或清除网站数据前，请先导出，再在新设备导入。</p><div class="settings-actions">${button("导出进度备份", "export", "primary")}${button("导出旧版原始备份", "export-legacy", "outline")}${corruptBackup !== null ? button("导出受损原始记录", "export-corrupt", "outline") : ""}<label class="button outline" for="import-file">导入进度备份</label><input class="visually-hidden" id="import-file" type="file" accept=".json,application/json"></div><p class="fine">导入会替换当前进度，操作前会请你确认。网站不会把你的学习记录上传到 GitHub。</p></section><section class="settings-section"><h2>这条路线怎么学</h2><ol class="guide-list"><li>每天前15分钟处理到期词与一组新词，后15分钟学习语法和阅读。</li><li>每课先看明确的语法名称、结构、对比例句和易错点，做语法检查，再读例句。</li><li>先读英文故事，卡住时看中文帮助，再切回原文。</li><li>做理解题，答错看解释，重新选择后再继续。</li><li>每单元第9课混合复习、第10课综合检查。复习计划列出学完后第1、3、7、14、30天的课程任务。</li><li>完成十二单元后继续练习陌生文章，同时积累3000高频词。先检查英文界面操作，再检查文章理解，分别衡量进步。</li></ol><p>这是一条成人实用英语路线。英文界面熟练和文章阅读是不同能力。科技、文学、学术等文章仍有专门词汇，学完课数不能保证读懂所有文章。</p></section><section class="settings-section"><h2>为什么这样学</h2><p>课程组合了明确的词汇与语法教学、难度可理解的阅读、先回忆再反馈、间隔复习和熟悉材料的重复阅读。研究支持这些学习活动，但不证明本网页对每个人都有同样效果。</p><p>语法用来判断句子关系，词汇在语境中确认含义。看过、答对一次和长期掌握分别看待。每课保留理解题首次作答，重试后的通过不覆盖第一次表现。</p><p><a href="https://www.wgtn.ac.nz/lals/resources/paul-nations-resources/paul-nations-publications/publications/documents/1996-Four-strands.pdf" target="_blank" rel="noopener">语言课程的四个部分</a> · <a href="https://doi.org/10.1111/0023-8333.00136" target="_blank" rel="noopener">二语明确教学元分析</a> · <a href="https://doi.org/10.1002/tesq.157" target="_blank" rel="noopener">泛读元分析</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/26173288/" target="_blank" rel="noopener">主动测试与分散练习综述</a></p></section><section class="settings-section"><h2>关于保存与隐私</h2><p>这是公开网页，课程可公开访问。你粘贴的文章和学习进度只保存在本机。本页不接入统计脚本、账号服务或付费模型。浏览器自带英文朗读由设备提供，声音是否可用取决于系统。</p></section>`;
}
function showWord(word) {
  selectedWord = word;
  const zh = lookup(word);
  const dialog = $("#word-dialog");
  dialog.innerHTML = `<div class="dialog-top"><span class="eyebrow">阅读时遇见的词</span>${button("关闭", "close-word", "icon-button", 'aria-label="关闭查词"')}</div><h2 id="word-title" lang="en">${esc(word)}</h2>${zh ? `<p class="word-meaning">${esc(zh)}</p><p class="fine">词义随语境变化，这里显示词典中的常见含义。</p>` : `<p>这个词暂未收录。可以填入你查到的本句含义，保存到词库。</p><label for="manual-meaning">中文意思</label><input id="manual-meaning" maxlength="200" placeholder="填写你确认过的意思">`}<div class="settings-actions">${button("收进词库", "save-word", "primary", `data-meaning="${esc(zh)}"`)}${button("听听发音", "speak", "outline")}</div>`;
  dialog.showModal();
}
document.addEventListener("click", (e) => {
  const word = e.target.closest("[data-word]");
  if (word) {
    showWord(word.dataset.word);
    return;
  }
  const b = e.target.closest("[data-action]");
  if (!b) return;
  const a = b.dataset.action;
  if (a === "lab-case") {
    labComplete = false;
    labIndex = Number(b.dataset.id);
    labSelected = null;
    nav("lab");
    return;
  }
  if (a === "lab-answer") {
    labSelected = Number(b.dataset.choice);
    const correct = labSelected === interfaceCases[labIndex].answer;
    if (!state.labResults[labIndex])
      state.labResults[labIndex] = {
        first: correct,
        last: correct,
        attempts: 1,
      };
    else {
      state.labResults[labIndex].last = correct;
      state.labResults[labIndex].attempts++;
    }
    persist();
    render();
    return;
  }
  if (a === "lab-next") {
    if (b.dataset.correct === "true") {
      if (interfaceCases.every((_, i) => state.labResults[i]?.last === true))
        labComplete = true;
      else if (labIndex === interfaceCases.length - 1)
        labIndex = interfaceCases.findIndex(
          (_, i) => state.labResults[i]?.last !== true,
        );
      else labIndex++;
    }
    labSelected = null;
    render();
    return;
  }
  if (a === "grammar-detail") {
    grammarDetail = Number(b.dataset.id);
    session = null;
    review = null;
    reading = null;
    bank = null;
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (a === "course-review") {
    startLesson(Number(b.dataset.id), false, true);
    return;
  }
  if (a === "grammar-answer") {
    session.grammarChoice = Number(b.dataset.choice);
    if (
      session.asReview &&
      session.grammarChoice !== lessons[session.id - 1].grammar.check.answer
    ) {
      session.reviewClean = false;
      if (state.courseReviews[session.id]?.due <= Date.now())
        state.courseReviews[session.id].dirty = true;
    }
    saveCursor();
    render();
    return;
  }
  if (a === "grammar-confirm") {
    if (b.dataset.correct === "true") session.grammarPassed = true;
    else session.grammarChoice = null;
    render();
    return;
  }
  if (a === "bank-start") {
    const load = wordLoad(state);
    const queue = lexicon
      .filter((w) => !Object.hasOwn(state.words, w.en))
      .slice(0, Math.min(4, load.remainingNew))
      .map((w) => ({ ...w, zh: (lookup(w.en) || w.zh).slice(0, 190) }));
    if (!queue.length) {
      toast("今天先复习已经学过的词，或查看复习计划。");
      return;
    }
    bank = {
      queue,
      index: 0,
      phase: "show",
      options: [],
      selected: null,
      correct: 0,
    };
    render();
    return;
  }
  if (a === "bank-check") {
    const w = bank.queue[bank.index];
    const seen = new Set([w.zh]);
    const distractors = [];
    for (const candidate of [...lexicon].sort(() => Math.random() - 0.5)) {
      const meaning = (lookup(candidate.en) || candidate.zh).slice(0, 190);
      if (!seen.has(meaning)) {
        seen.add(meaning);
        distractors.push(meaning);
      }
      if (distractors.length === 2) break;
    }
    bank.options = [w.zh, ...distractors].sort(() => Math.random() - 0.5);
    bank.correct = bank.options.indexOf(w.zh);
    bank.selected = null;
    bank.phase = "check";
    render();
    return;
  }
  if (a === "bank-answer") {
    bank.selected = Number(b.dataset.choice);
    learnBankWord(
      state,
      bank.queue[bank.index],
      bank.selected === bank.correct,
    );
    persist();
    render();
    return;
  }
  if (a === "bank-next") {
    bank.index++;
    bank.phase = "show";
    bank.selected = null;
    if (bank.index >= bank.queue.length) {
      bank = null;
      render();
      toast("这一组已记录，请按复习计划再次回忆。");
    } else render();
    return;
  }
  if (a === "bank") {
    nav("bank");
    return;
  }
  if (a === "nav") {
    nav(b.dataset.view);
    return;
  }
  if (a === "stage") {
    filter = Number(b.dataset.stage);
    nav("path");
    return;
  }
  if (a === "daily") {
    if (state.reviewSession) {
      startLesson(state.reviewSession.lesson, true, true);
      return;
    }
    const courseDue = dueCourseReviews(state);
    if (courseDue.length) {
      startLesson(courseDue[0].lessonId, false, true);
      return;
    }
    const id = state.cursor?.lesson || Number(b.dataset.id);
    if (!id) {
      nav("library");
      return;
    }
    beginReview(id);
    return;
  }
  if (a === "lesson") {
    startLesson(Number(b.dataset.id));
    return;
  }
  if (a === "review") {
    beginReview();
    return;
  }
  if (a === "reveal") {
    session.revealed = true;
    render();
    return;
  }
  if (a === "vocab-next") {
    const l = lessons[session.id - 1];
    const [en, zh] = l.vocab[Math.min(session.index, l.vocab.length - 1)];
    if (!Object.hasOwn(state.words, en.toLowerCase())) {
      const date = localDay();
      state.newWords[date] = (state.newWords[date] || 0) + 1;
    }
    addWord(state, en, zh, l.id);
    session.index++;
    session.revealed = false;
    if (session.index >= l.vocab.length) stepNext();
    else {
      saveCursor();
      render();
    }
    return;
  }
  if (a === "sentence-next") {
    session.index++;
    session.revealed = false;
    if (session.index >= lessons[session.id - 1].sentences.length) stepNext();
    else {
      saveCursor();
      render();
    }
    return;
  }
  if (a === "next-step") {
    stepNext();
    return;
  }
  if (a === "mode") {
    session.mode = b.dataset.mode;
    render();
    return;
  }
  if (a === "lesson-answer") {
    session.selected = Number(b.dataset.choice);
    const q = lessons[session.id - 1].questions[session.index];
    if (!session.asReview)
      recordFirstAnswer(
        state,
        session.id,
        session.index,
        session.selected === q.answer,
      );
    else if (session.selected !== q.answer) {
      session.reviewClean = false;
      if (state.courseReviews[session.id]?.due <= Date.now())
        state.courseReviews[session.id].dirty = true;
    }
    saveCursor();
    persist();
    render();
    return;
  }
  if (a === "quiz-next") {
    if (b.dataset.correct !== "true") {
      session.selected = null;
      render();
      return;
    }
    session.answers[session.index] = true;
    session.index++;
    session.selected = null;
    const l = lessons[session.id - 1];
    if (session.index === l.questions.length) {
      if (session.asReview || completeLesson(state, l.id, session.answers)) {
        if (session.asReview) {
          finishCourseReview(state, l.id, session.reviewClean);
          state.reviewSession = null;
        }
        session.step = 4;
        persist();
        render();
      } else {
        session.index = 0;
        session.answers = [];
        render();
      }
    } else {
      saveCursor();
      render();
    }
    return;
  }
  if (a === "review-reveal") {
    review.revealed = true;
    render();
    return;
  }
  if (a === "rating") {
    reviewWord(state, review.queue[review.index], b.dataset.grade);
    persist();
    review.index++;
    review.revealed = false;
    if (review.index >= review.queue.length) {
      const after = review.after;
      review = null;
      if (after && wordLoad(state).overdue < 24) startLesson(after, true);
      else {
        render();
        toast("这轮复习完成了，稍后再见。");
      }
    } else render();
    return;
  }
  if (a === "article") {
    reading = {
      article: articles.find((x) => x.id === b.dataset.id),
      index: 0,
      selected: null,
    };
    view = "library";
    readMode = "original";
    render();
    return;
  }
  if (a === "custom") {
    view = "library";
    reading = { custom: true };
    render();
    return;
  }
  if (a === "read-custom") {
    const text = $("#custom-text").value.trim(),
      title = $("#article-title").value.trim() || "我的英文阅读";
    if (!/[A-Za-z]/.test(text)) {
      toast("先粘贴一段英文内容。");
      return;
    }
    reading = {
      article: { title, paragraphs: text.split(/\n\s*\n/), personal: true },
      index: 0,
      selected: null,
    };
    readMode = "original";
    render();
    return;
  }
  if (a === "read-mode") {
    readMode = b.dataset.mode;
    render();
    return;
  }
  if (a === "save-article") {
    const ar = reading.article,
      text = ar.paragraphs.join("\n\n");
    if (state.saved.length >= 100) {
      toast("书架最多保存 100 篇，请先移除旧文章。");
      return;
    }
    if (state.saved.some((x) => x.text === text)) {
      toast("这篇文章已经保存过了。");
      return;
    }
    state.saved.push({ id: crypto.randomUUID(), title: ar.title, text });
    reportSave("已保存到阅读书架。");
    return;
  }
  if (a === "saved") {
    const ar = state.saved.find((x) => x.id === b.dataset.id);
    reading = {
      article: {
        title: ar.title,
        paragraphs: ar.text.split(/\n\s*\n/),
        personal: true,
      },
    };
    readMode = "original";
    render();
    return;
  }
  if (a === "delete-article") {
    if (confirm("从本机书架移除这篇文章？")) {
      state.saved = state.saved.filter((x) => x.id !== b.dataset.id);
      persist();
      render();
    }
    return;
  }
  if (a === "article-answer") {
    reading.selected = Number(b.dataset.choice);
    render();
    return;
  }
  if (a === "article-next") {
    if (b.dataset.correct === "true") {
      reading.index++;
      if (reading.index === reading.article.questions.length)
        reading.quizDone = true;
    }
    reading.selected = null;
    render();
    return;
  }
  if (a === "minutes") {
    state.minutes = Number(b.dataset.minutes);
    persist();
    render();
    return;
  }
  if (a === "export") {
    const url = URL.createObjectURL(
      new Blob(
        [
          JSON.stringify({
            app: "readstep",
            exportedAt: new Date().toISOString(),
            state,
          }),
        ],
        { type: "application/json" },
      ),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `慢慢读-进度-${localDay()}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("已导出，请保存好备份文件。");
    return;
  }
  if (a === "export-legacy") {
    let raw;
    try {
      raw = localStorage.getItem("readstep-progress-v1");
    } catch {}
    if (!raw) {
      toast("当前浏览器没有旧版记录。");
      return;
    }
    let exported = raw;
    try {
      exported = JSON.stringify({ app: "readstep", state: JSON.parse(raw) });
    } catch {}
    const link = document.createElement("a"),
      url = URL.createObjectURL(
        new Blob([exported], { type: "application/json" }),
      );
    link.href = url;
    link.download = "慢慢读-旧版原始备份.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }
  if (a === "export-corrupt") {
    const link = document.createElement("a"),
      url = URL.createObjectURL(
        new Blob([corruptBackup], { type: "application/json" }),
      );
    link.href = url;
    link.download = "慢慢读-受损原始记录.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }
  if (a === "close-word") {
    $("#word-dialog").close();
    return;
  }
  if (a === "save-word") {
    const meaning = b.dataset.meaning || $("#manual-meaning")?.value.trim();
    try {
      addWord(state, selectedWord, meaning || "");
      $("#word-dialog").close();
      reportSave("已收进词库，将在复习时再见。");
    } catch (err) {
      toast(err.message);
    }
    return;
  }
  if (a === "speak") {
    if (!("speechSynthesis" in window)) {
      toast("当前浏览器不支持朗读。");
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(selectedWord);
    u.lang = "en-US";
    u.rate = 0.8;
    u.onerror = () => toast("设备暂时无法朗读，可以稍后再试。");
    speechSynthesis.speak(u);
    return;
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "word-search") {
    const pos = e.target.selectionStart;
    wordFilter = e.target.value;
    render();
    $("#word-search").focus();
    $("#word-search").setSelectionRange?.(pos, pos);
  }
});
document.addEventListener("change", async (e) => {
  if (e.target.id !== "import-file" || !e.target.files[0]) return;
  try {
    const f = e.target.files[0];
    if (f.size > 25000000)
      throw Error("备份文件太大，请选择小于 25 MB 的进度文件");
    const raw = JSON.parse(await f.text());
    if (raw.app !== "readstep") throw Error("请选择慢慢读导出的备份");
    const restored =
      raw.state?.version === 1
        ? migrateLegacy(raw.state)
        : validateState(raw.state);
    if (
      !confirm(
        `导入 ${restored.completed.length} 课进度和 ${Object.keys(restored.words).length} 个词，替换当前本机进度？建议先导出当前备份。`,
      )
    )
      return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(restored));
    state = restored;
    corruptBackup = null;
    storageOK = true;
    render();
    toast("学习进度已导入。");
  } catch (err) {
    toast(err.message || "读取失败，当前进度已保留。");
  } finally {
    if ($("#import-file")) $("#import-file").value = "";
  }
});
if (!storageOK)
  setTimeout(
    () =>
      toast("未能读取进度或浏览器限制了存储。请保留旧备份，及时导出当前进度。"),
    500,
  );
render();
