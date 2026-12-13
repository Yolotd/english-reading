import { lessons as original } from "./data/adult/index.js";
import { bridges } from "./data/bridges.js";
import { transfers } from "./data/transfer.js";

export { stages } from "./data/adult/index.js";
// Some headwords have several senses. Use the one illustrated by this card.
const cardSense = {
  1: { email: "电子邮件地址" },
  4: { original: "原文件" },
  8: { public: "公共的", answer: "答案" },
  9: { leave: "让……保持某种状态", finish: "完成" },
  11: { entry: "一条记录" },
  17: { contact: "联系方式" },
};
export const lessons = original.map((l) => {
  const bridge = bridges[l.id];
  const fresh = bridge?.transfer || transfers[l.id];
  const transfer = {
    ...fresh,
    transfer: true,
    explanation: fresh.zh + " " + fresh.explanation,
  };
  const vocab = l.vocab.map(([word, zh]) => [
    word,
    cardSense[l.id]?.[word] ?? zh,
  ]);
  return { ...l, vocab, bridge, questions: [...l.questions, transfer] };
});
