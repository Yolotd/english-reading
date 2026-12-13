import {
  wordLoad,
  weeklyPlan,
  dueCourseReviews,
  localDay,
} from "./adult-core.js?v=3";
export function renderPlan(state, lessons, h) {
  const { button, esc } = h;
  const due = dueCourseReviews(state);
  return `<div class="page-heading"><div><h1>复习计划</h1><p>每天先处理到期内容。课程复习按学完后第 1、3、7、14、30 天安排，答错会缩短间隔。五轮完成后每30天继续巩固，提前练习不推进正式计划。</p></div></div><section class="prescription"><h2>今天要做什么</h2><p>${wordLoad(state).overdue} 个到期词，${due.length} 节到期课程。下方按日期汇总，今天包含逾期和稍后到期的任务。</p>${button("开始到期词复习", "review", "primary")}${button("学习今天的高频词", "bank", "outline")}</section><div class="week-grid">${weeklyPlan(
    state,
  )
    .map(
      (d, i) =>
        `<section class="day-cell ${i === 0 ? "today" : ""}"><strong>${i === 0 ? "今天" : new Date(d.date + "T12:00:00").toLocaleDateString("zh-CN", { weekday: "short" })}</strong><small>${d.date.slice(5)}</small><p>${{ lesson: "新课 + 到期复习", review: "复习日，优先巩固", reading: "泛读日，读一篇新文章" }[d.type]}</p><span>${d.wordCount} 词 · ${d.courseIds.length} 节课</span></section>`,
    )
    .join("")}</div><h2 class="block-title">课程复习清单</h2>${
    Object.values(state.courseReviews).length
      ? Object.values(state.courseReviews)
          .sort((a, b) => a.due - b.due)
          .map(
            (r) =>
              `<div class="review-course"><div><strong>第 ${r.lessonId} 课 · ${esc(lessons[r.lessonId - 1].title)}</strong><p>${new Date(r.due).toLocaleString("zh-CN", { month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" })} · ${r.due <= Date.now() ? "已到期" : "尚未到期"} · 已复习 ${r.count} 次</p></div>${button(r.due <= Date.now() ? "重新检验" : "提前练习", "course-review", "outline", `data-id="${r.lessonId}"`)}</div>`,
          )
          .join("")
      : `<p class="fine">完成第一课后，会在这里生成具体的复习日期。</p>`
  }<section class="settings-section"><h2>最近复习记录</h2>${
    state.reviewHistory.length
      ? state.reviewHistory
          .slice(-20)
          .reverse()
          .map(
            (r) =>
              `<p>${new Date(r.at).toLocaleString("zh-CN")} · 第 ${r.id} 课 · ${r.passed ? "本轮无错题" : "本轮有错题"} · ${r.scheduled ? "正式复习" : "提前练习，日期不变"}</p>`,
          )
          .join("")
      : "<p>完成课程复习后显示日期与结果，最多展示最近20次。</p>"
  }</section><section class="settings-section"><h2>每周如何安排</h2><p>以首次使用日为起点，每周前五天安排新课与到期复习，第六天集中巩固，第七天阅读陌生材料。每单元第 9 课是用新材料复习句型，含新词，第 10 课是综合检查。课数决定进度，日历只是可调整的安排。</p><p>每次词汇复习先回忆，再看答案。课程复习需要重新做语法与理解题，有错题就次日再检验。日期是实用调度规则，不是对你个人效果的保证。</p></section>`;
}
export function renderGrammar(state, lessons, h) {
  const { esc, button } = h;
  return `<div class="page-heading"><div><h1>阅读语法</h1><p>语法说明句子怎样组织意思。先理解一个规则，再到具体句子和文章里验证。</p></div></div><div class="grammar-index">${lessons.map((l) => `<button class="grammar-link" data-action="grammar-detail" data-id="${l.id}"><span>${l.id}</span><div><strong>${esc(l.grammar.name)}</strong><small>${esc(l.title)}</small></div><b>›</b></button>`).join("")}</div>`;
}
export function grammarCard(g, h) {
  const { esc } = h;
  return `<div class="grammar-card"><span class="eyebrow">本课语法</span><h2>${esc(g.name)}</h2><p>${esc(g.rule)}</p><div class="grammar-form">${esc(g.form)}</div><div class="grammar-contrasts">${g.contrast.map((c) => `<div><p lang="en">${esc(c.en)}</p><p>${esc(c.zh)}</p></div>`).join("")}</div><p class="grammar-warning"><strong>容易误解的地方</strong><br>${esc(g.mistake)}</p></div>`;
}
export function renderBank(state, lexicon, h) {
  const { esc, button } = h;
  const load = wordLoad(state),
    seen = lexicon.filter((w) => Object.hasOwn(state.words, w.en)).length;
  return `<div class="page-heading"><div><h1>3000 高频词学习</h1><p>按常用程度积累，专项新词每日最多 ${state.minutes === 15 ? 4 : 8} 个。课程中新收的词也会占用这项额度。英文界面与日常文章仍需要语法和语境练习。</p></div></div><section class="bank-intro"><div><strong>${seen}<small> / ${lexicon.length}</small></strong><p>已收入个人词库，尚不等于全部记住</p></div><div><strong>${load.remainingNew}<small> 个</small></strong><p>今天专项最多可新增，各模块已收入 ${load.used} 个</p></div><div>${button(load.remainingNew ? "开始一组新词" : "复习已学词", load.remainingNew ? "bank-start" : "review", "primary")}</div></section><p class="fine">${load.overdue >= 24 ? "到期词较多，暂停新增，先完成复习。" : "每个词先看意思，再通过一次词义回忆检查。失败的词会在短间隔后回来。"} 先学主线时，新收的重点词也占用专项额度。手动继续更多课程不会被锁住，建议分次学习，主线已收录的词会跳过。</p><div class="word-table"><div class="word-table-head"><span>词条</span><span>常见释义</span><span>状态</span></div>${lexicon
    .slice(0, 100)
    .map(
      (w) =>
        `<button class="word-row" data-word="${esc(w.en)}"><strong lang="en">${esc(w.en)}</strong><span>${esc(w.zh.split("；")[0])}</span><small>${Object.hasOwn(state.words, w.en) ? "已收入词库" : "待学习"}</small></button>`,
    )
    .join(
      "",
    )}</div><p class="fine">这里预览前 100 个词，学习队列会依次提供全部 3000 个不同词条。来源为开放 ECDICT 词典的 BNC 频率排序，不是美国网络专用词表，释义随语境变化。<a href="./vendor/README.md" target="_blank" rel="noopener">查看数据来源与许可</a></p>`;
}
export function renderBankSession(bank, h) {
  const { esc, button } = h;
  const w = bank.queue[bank.index];
  return `<div class="session-header">${button("‹ 返回词汇计划", "nav", "text-button", 'data-view="bank"')}<span>今日词汇 · ${bank.index + 1} / ${bank.queue.length}</span></div><section class="study-panel"><div class="vocab-flash"><span class="eyebrow">${bank.phase === "show" ? "认识词义与词形" : "先回忆，再选择最贴近的常见含义"}</span><h2 lang="en">${esc(w.en)}</h2>${bank.phase === "show" ? `<p class="word-meaning">${esc(w.zh)}</p>${button("遮住意思，检查记忆", "bank-check", "primary")}` : `<div class="quiz-options">${bank.options.map((o, i) => button(esc(o), "bank-answer", bank.selected === i ? (i === bank.correct ? "correct" : "incorrect") : "", `data-choice="${i}" ${bank.selected !== null ? "disabled" : ""}`)).join("")}</div>${bank.selected !== null ? `<div class="answer-feedback ${bank.selected === bank.correct ? "good" : "retry"}"><strong>${bank.selected === bank.correct ? "这次认出来了。" : "这次还没记住。"}</strong><p>${esc(w.zh)}</p></div>${button(bank.index === bank.queue.length - 1 ? "完成这一组" : "继续下一个词", "bank-next", "primary")}` : ""}`}</div><p class="fine">一次答对只记作一次成功回忆。词义需要在不同文章中继续巩固。</p></section>`;
}
