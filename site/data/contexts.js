import { lessons } from './adult/index.js';

// Individual sentences and translations from the first twenty original adult lessons.
// Existing example translations take priority. Six short supplementary sentences below
// provide the exact headword where the passage has only an inflection or possessive.
const passageContexts = {
  1: [
    ['This page shows your account status.','此页面显示你的账号状态。'],
    ['Check the email in your profile.','检查个人资料中的电子邮件地址。'],
    ['Continue with this account.','使用这个账号继续。']
  ],
  2: [
    ['The Save button creates a copy.','保存按钮会创建一个副本。']
  ],
  3: [
    ['Click Cancel to close this window.','点击取消以关闭此窗口。'],
    ['Exit only after you check the change.','检查更改后再退出。']
  ],
  4: [
    ['This version is a backup.','这个版本是一份备份。'],
    ['Rename it before you proceed.','继续执行前给它重命名。'],
    ['Do not replace or delete the original.','不要替换或删除原文件。']
  ],
  5: [
    ['Check the connection.','检查连接。'],
    ['Sync is unavailable now.','目前无法同步。'],
    ['Retry when the network is online.','网络恢复在线时重试。']
  ],
  6: [
    ['The user is signed in.','用户已经登录。'],
    ['Check the role in this workspace.','检查此工作区中的角色。'],
    ['A guest is not a team member.','访客不是团队成员。'],
    ['The owner has admin access.','所有者拥有管理员访问权限。']
  ],
  7: [
    ['Check the result after an upload.','上传后检查结果。'],
    ['Refresh the page for an updated status.','刷新页面以查看更新后的状态。'],
    ['A pending download is not complete.','待处理的下载并未完成。'],
    ['A failed upload needs another try.','失败的上传需要再试。']
  ],
  8: [
    ['Is this a public device?','这是公共设备吗？'],
    ['Check the answer before you continue.','继续前先确认答案。'],
    ['Keep the session private.','保持会话私密。'],
    ['A hidden password is not visible on the screen.','隐藏的密码在屏幕上不可见。']
  ],
  9: [
    ['This is a shared computer.','这是一台共享电脑。'],
    ['Finish the document before you sign out.','退出登录前处理完文档。'],
    ['Follow the instruction to save your work.','按指令保存你的工作。']
  ],
  10: [
    ['Export creates a temporary copy in the selected location.','导出会在所选位置创建一个临时副本。'],
    ['An invalid destination stops the export.','无效的目标位置会中止导出。'],
    ['Read the warning.','阅读警告。']
  ],
  11: [
    ['This application needs an identity number and an organization name.','此申请需要身份证明号码和组织名称。'],
    ['Each field has an example.','每个字段都有示例。'],
    ['An employee can create one entry.','一名员工可以创建一条记录。'],
    ['Choose an option before you continue.','继续前选择一个选项。']
  ],
  12: [
    ['The sender puts a reference number in the subject.','发件人在主题中放入参考编号。'],
    ['The recipient checks each item in the invoice.','收件人检查发票中的每个项目。'],
    ['A receipt arrives later in another message.','收据稍后会通过另一封消息送达。']
  ],
  13: [
    ['This record includes one photo and two documents.','这条记录包含一张照片和两份文档。'],
    ['Put each item in a category.','把每个项目放进一个类别。'],
    ['The available categories appear below.','可用类别列在下方。'],
    ['Count the selected boxes and check the total.','数一数已选方框，并核对总数。'],
    ['Keep one copy of each document, not two copies of every photo.','每份文档保留一个副本，不是每张照片保留两个副本。'],
    // Supplement: the original text has only the plural "boxes".
    ['Select one box.','选择一个方框。']
  ],
  14: [
    ['The support request includes three details about the equipment.','这份支持请求包含关于设备的三个细节。'],
    ['Add one piece of advice for the next user.','给下一位用户添加一条建议。'],
    // Supplement: the original text has only the plural "details".
    ['Add one detail.','添加一个细节。']
  ],
  15: [
    ['The manager checks the notice.','经理检查这份通知。'],
    ['Give him a copy.','给他一个副本。'],
    ['Our colleague Ana sends it to the client.','我们的同事安娜把它发给客户。'],
    ['Ask her about the address.','向她询问地址。'],
    ['Send it to them and keep a copy for us.','把它发给他们，并给我们留一个副本。'],
    // Supplement: the existing example has the inflection "receives".
    ['I receive the notice.','我收到这份通知。']
  ],
  16: [
    ['Keep personal files in your directory.','把个人文件保存在你的目录中。'],
    ['The shared directory is ours, not theirs.','共享目录是我们的，不是他们的。'],
    ['Check your permission before opening their folder.','打开他们的文件夹前检查你的权限。'],
    ['This file is yours.','这份文件是你的。'],
    ['My folder is not shared.','我的文件夹没有共享。']
  ],
  17: [
    ['The assistant adds an appointment to the department calendar.','助理在部门日历中添加一个预约。'],
    ['The meeting room is available.','会议室可用。'],
    ['The manager’s appointment appears at ten.','经理的预约显示在十点。'],
    ['The assistant is not the organizer.','助理不是组织者。'],
    // Supplements: singular employee/schedule replace the plural forms in the passage.
    ['The employee is in the meeting room.','这名员工在会议室里。'],
    ['My schedule is private.','我的日程是私密的。']
  ],
  18: [
    ['Find the link between the subject and the attachment.','在主题和附件之间寻找链接。'],
    ['A warning appears above the footer.','一条警告显示在页脚上方。'],
    ['Do not share a private attachment outside the team.','不要把私密附件分享到团队以外。']
  ],
  19: [
    ['This travel expense folder has two meal receipts.','这个差旅费用文件夹中有两张餐费收据。'],
    ['One receipt has no currency information.','其中一张收据没有币种信息。'],
    ['Add proof of payment with the correct date.','添加带有正确日期的付款凭证。']
  ],
  20: [
    ['The project handover includes two contracts and one index.','项目交接材料包含两份合同和一份索引。'],
    ['A signature is missing from one contract.','其中一份合同缺少签名。'],
    // Supplement: the original text has owner's/author's rather than the bare headwords.
    ['The owner is not the author.','所有者不是作者。']
  ]
};

function containsHeadword(text, headword) {
  const tokens = value => value.toLowerCase().replaceAll('’',"'").match(/[a-z]+(?:'[a-z]+)*/g) || [];
  return (` ${tokens(text).join(' ')} `).includes(` ${tokens(headword).join(' ')} `);
}

export const contexts = Object.fromEntries(lessons.slice(0,20).map(lesson => [
  lesson.id,
  lesson.vocab.map(([word]) => {
    const example = lesson.sentences.find(sentence => containsHeadword(sentence.en,word));
    if (example) return [example.en,example.zh];
    const pair = passageContexts[lesson.id].find(([en]) => containsHeadword(en,word));
    if (!pair) throw new Error(`Missing introductory context: ${lesson.id}/${word}`);
    return [...pair];
  })
]));
