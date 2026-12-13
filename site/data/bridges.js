// Hand-authored support for the adult course. These are practice prompts, not live UI guarantees.
export const bridges = {
  1: {
    lines: [
      [['The account','这个账号'],['is','接着说明它的状态'],['active.','有效、可使用。']],
      [['Your profile','你的个人资料'],['is','接着说明资料的状态'],['ready.','已准备好。']],
      [['The email','这个电子邮件地址'],['is','接着说明地址的情况'],['correct.','正确。']]
    ],
    focus:'先找这句话在说哪个东西，再看它现在是什么状态。',
    transfer:{en:'Your account is ready.',zh:'你的账号已准备好。',prompt:'这句话确认了哪一项？',options:['你的账号已准备好','你的个人资料已准备好','你的账号已停用'],answer:0,explanation:'Your account 是“你的账号”；is ready 连起来说明“已准备好”。这里说的是账号，不是 profile（个人资料）。'}
  },
  2: {
    lines:[
      [['The system','这个系统'],['saves','执行保存'],['the report.','这份报告。']],
      [['Select','选择'],['the folder.','这个文件夹。']],
      [['Confirm','确认'],['the file name.','这个文件的名称。']]
    ],
    focus:'先看谁在做，再看做什么、对哪个东西做；按钮提示也可能直接从动作开始。',
    transfer:{en:'Select the report.',zh:'选择这份报告。',prompt:'界面要求你做什么？',options:['保存这份报告','选择这个文件夹','选择这份报告'],answer:2,explanation:'Select 是“选择”，后面的 the report 是要选择的对象。它没有要求保存，也没有把对象写成 folder。'}
  },
  3:{
    lines:[
      [['Open','打开'],['the dialog.','这个对话框。']],
      [['Keep','保留'],['the draft.','这份草稿。']],
      [['Cancel','取消'],['the change.','这项更改。']]
    ],
    focus:'动作词放在开头时，通常是在让你操作；把后面的对象一起读完。',
    transfer:{en:'Open the draft.',zh:'打开这份草稿。',prompt:'这条提示的动作和对象是什么？',options:['保留草稿','打开草稿','关闭草稿'],answer:1,explanation:'Open 表示打开，the draft 指这份草稿。Keep 才是保留，close 才是关闭；认出 draft 还不够，要同时认动作。'}
  },
  4:{
    lines:[
      [['Do not','不要'],['overwrite','覆盖'],['the original.','原文件。']],
      [['Rename','重命名'],['the backup.','这份备份。']],
      [['Review','核查'],['the warning.','这条警告。']]
    ],
    focus:'看见 Do not，先记住“不要”，再看它禁止哪个动作。',
    transfer:{en:'Do not rename the original.',zh:'不要给原文件重命名。',prompt:'哪种理解符合这条提示？',options:['给原文件重命名','不要给原文件重命名','不要给备份重命名'],answer:1,explanation:'Do not 否定 rename（重命名），the original 指原文件。读完要同时确认被禁止的动作和它的对象。'}
  },
  5:{
    lines:[
      [['The device','这个设备'],['is','接着说明设备状态'],['offline.','离线。']],
      [['The network','这个网络'],['is not','接着否定后面的状态'],['available.','可用；连起来是“不可用”。']],
      [['The local copy','这个本地副本'],['is','接着说明副本状态'],['available.','可用。']]
    ],
    focus:'离线、不可用和已删除不是一回事；只按句子给出的状态判断。',
    transfer:{en:'The network is offline.',zh:'网络处于离线状态。',prompt:'这句话只确认了什么？',options:['网络离线','本地副本已删除','网络在线'],answer:0,explanation:'The network 是网络，is offline 说明它离线。句子没有说本地副本被删除，offline 也不是 online。'}
  },
  6:{
    lines:[
      [['I','我'],['am','接着说明我的身份'],['a member.','一名成员。']],
      [['You','你'],['are','接着说明你的身份'],['a guest.','一名访客。']],
      [['The owner','这个所有者'],['is','接着说明他的角色'],['an admin.','一名管理员。']]
    ],
    focus:'am、are、is 都能连接“谁”和“是什么身份”，先认清说的是谁。',
    transfer:{en:'You are an admin.',zh:'你是一名管理员。',prompt:'这句话说谁是什么身份？',options:['所有者是一名访客','我是一名成员','你是一名管理员'],answer:2,explanation:'You 指“你”，are 连接身份，an admin 是“一名管理员”。不能把 You 看成 I，也不能把 admin 看成 guest。'}
  },
  7:{
    lines:[
      [['Changes','这些更改'],['are','和 saved 一起报告结果'],['saved.','已保存。']],
      [['The upload','这次上传'],['is','和 completed 一起报告结果'],['completed.','已完成。']],
      [['The download','这次下载'],['is','接着说明当前状态'],['pending.','待处理，尚未完成。']]
    ],
    focus:'Save 是让你保存；are saved 才是在报告保存结果。待处理还不算完成。',
    transfer:{en:'The upload is pending.',zh:'上传正待处理。',prompt:'现在能把这次上传记为完成吗？',options:['能，已经保存成功','不能，上传仍待处理','不能，因为明确已被删除'],answer:1,explanation:'这里把对象换成 upload，但 pending 仍表示待处理。is pending 不是 is completed，也没有说明删除。'}
  },
  8:{
    lines:[
      [['Is','放到前面表示“是不是”'],['the session','这个会话'],['secure?','安全？']],
      [['The password','这个密码'],['is','和 hidden 一起说明显示状态'],['hidden.','已隐藏。']],
      [['Lock','锁定'],['the screen.','这个屏幕。']]
    ],
    focus:'Is 开头并带问号是在提问；不能把待确认的问题当成已经确认的事实。',
    transfer:{en:'Is the password visible?',zh:'密码可见吗？',prompt:'这句话是什么意思？',options:['密码已经隐藏','密码一定可见','密码可见吗'],answer:2,explanation:'Is 放到 the password 前，并用问号结尾，是在问 visible（可见）这个状态是否成立。问句本身没有给答案。'}
  },
  9:{
    lines:[
      [['The document','这份文档'],['is','接着说明文档状态'],['unsaved.','尚未保存。']],
      [['Protect','保护'],['your','你的'],['personal information.','个人信息。']],
      [['Do not','不要'],['leave','让……保持某种状态'],['the browser','这个浏览器'],['open.','开着；整句是“不要让浏览器开着”。']]
    ],
    focus:'先分清“尚未保存”这个现状与“不要做”的指示，别把两者混成保存成功。',
    transfer:{en:'Do not close the document.',zh:'不要关闭这份文档。',prompt:'这条提示禁止哪个操作？',options:['关闭这份文档','保存这份文档','退出这个浏览器'],answer:0,explanation:'Do not 禁止 close，后面的 the document 指这份文档。它没有禁止 save，也没有写 browser。'}
  },
  10:{
    lines:[
      [['The format','这个格式'],['is','接着说明格式状态'],['valid.','有效、符合要求。']],
      [['Verify','核实'],['the destination.','这个目标位置。']],
      [['Retain','保留'],['the original.','原件。']]
    ],
    focus:'格式有效只说明格式这一项；目标位置还需要单独核实。',
    transfer:{en:'Verify the format.',zh:'核实这个格式。',prompt:'这条提示要求什么，而不是报告什么？',options:['已确认所有位置都正确','保留原件','核实格式'],answer:2,explanation:'Verify 放在开头是要求你核实，the format 是核实对象。它没有 is valid，所以并非报告格式已经有效。'}
  },
  11:{
    lines:[
      [['Create','创建'],['an account.','一个账号。']],
      [['Enter','输入'],['an email address.','一个电子邮件地址。']],
      [['Choose','选择'],['a user name.','一个用户名。']]
    ],
    focus:'a、an 常表示一个；先把“一个什么”读成一小组，再做前面的动作。',
    transfer:{en:'Create a new file.',zh:'创建一个新文件。',prompt:'按照这条提示应该做什么？',options:['给现有文件重命名','创建一个新文件','打开一个账号'],answer:1,explanation:'Create 是创建，a new file 是一个新文件。a 与 new file 连着读，不能把 new 漏掉当成修改旧文件。'}
  },
  12:{
    lines:[
      [['A message','一封消息'],['has','带有'],['an attachment.','一个附件。']],
      [['The attachment','刚提到的那个附件'],['is','接着说明它是什么'],['an invoice.','一张发票。']],
      [['Check','检查'],['the amount.','这个金额。']]
    ],
    focus:'先介绍“一个”，再用 the 接着说同一个；发票和收据要分别认。',
    transfer:{en:'Check the invoice.',zh:'检查这张发票。',prompt:'要求检查的是哪个对象？',options:['这张发票','这张收据','邮件主题'],answer:0,explanation:'Check 是检查；the invoice 是已知的那张发票。receipt 才是收据，subject 才是主题。'}
  },
  13:{
    lines:[
      [['One document','一份文档'],['is','接着说明这一份的状态'],['ready.','已准备好。']],
      [['Two copies','两个副本'],['are','接着说明这两个的状态'],['ready.','已准备好。']],
      [['Select','选择'],['three boxes.','三个方框。']]
    ],
    focus:'数量和东西名称一起读：one 是一个，two 是两个，three 是三个。',
    transfer:{en:'Two documents are ready.',zh:'两份文档已准备好。',prompt:'有几份什么东西准备好了？',options:['一份文档','两个副本','两份文档'],answer:2,explanation:'Two 给数量二，documents 指多份文档；are ready 说明它们已准备好。copies 才是副本。'}
  },
  14:{
    lines:[
      [['The information','这些信息'],['is','接着说明信息的情况'],['useful.','有用。']],
      [['The software','这个软件'],['is','接着说明软件状态'],['available.','可用。']],
      [['We','我们'],['need','需要'],['more','更多'],['storage space.','存储空间。']]
    ],
    focus:'information、advice 这类词不直接加 s 来数；读到 is 也不代表只有一条。',
    transfer:{en:'The advice is useful.',zh:'这些建议有用。',prompt:'这句话评价的是什么？',options:['软件可用','建议有用','空间充足'],answer:1,explanation:'The advice 指这些建议，is useful 说明有用。advice 在这里不能直接加 s；is 也不能证明只有一条建议。'}
  },
  15:{
    lines:[
      [['We','我们'],['send','发送'],['the notice.','这份通知。']],
      [['The client','这位客户'],['receives','收到'],['it.','它；这里接着指通知。']],
      [['Send','发送'],['it','它，也就是前面的通知'],['to them.','给他们。']]
    ],
    focus:'分开看“谁发、发什么、给谁”；it、them 要接回前面的人或东西。',
    transfer:{en:'Send the invoice to her.',zh:'把这张发票发给她。',prompt:'应该把什么发给谁？',options:['把收据发给他们','让她发出通知','把发票发给她'],answer:2,explanation:'Send 后的 the invoice 是发送对象；to her 指接收者“她”。her 在这里不是“她的”，后面没有接所属物品。'}
  },
  16:{
    lines:[
      [['This','这'],['is','接着说明它是什么'],['your directory.','你的目录。']],
      [['The shared folder','这个共享文件夹'],['is','接着说明属于谁'],['ours.','我们的。']],
      [['Their files','他们的文件'],['are','接着说明文件状态'],['private.','私密的。']]
    ],
    focus:'your 后面要说是什么东西；yours、ours、theirs 可以直接表示谁的东西。',
    transfer:{en:'This folder is theirs.',zh:'这个文件夹是他们的。',prompt:'这句话确认了什么？',options:['文件夹属于他们','文件夹一定公开','文件夹属于我们'],answer:0,explanation:'This folder 是这个文件夹；is theirs 说明是他们的。所属关系不自动说明公开权限，ours 才是我们的。'}
  },
  17:{
    lines:[
      [['The manager’s','这位经理的'],['calendar','日历'],['is','接着说明日历状态'],['open.','已打开。']],
      [['The employees’','这些员工的'],['schedules','日程'],['are','接着说明日程状态'],['private.','私密的。']],
      [['Check','检查'],['the organizer’s','这位组织者的'],['contact.','联系方式。']]
    ],
    focus:'看到名称后面的撇号，接着找“是谁的什么”；员工一人和多人也要分清。',
    transfer:{en:'The organizer’s calendar is private.',zh:'组织者的日历是私密的。',prompt:'哪个人的什么东西是私密的？',options:['经理的联系方式','组织者的日历','所有员工的账号'],answer:1,explanation:'organizer’s 表示组织者的，后面的 calendar 是日历；is private 说明私密状态。不能把 organizer 换成 manager。'}
  },
  18:{
    lines:[
      [['The link','这个链接'],['is','接着交代位置'],['below','在……下方'],['the header.','顶部区域。']],
      [['The attachment','这个附件'],['is','接着交代位置'],['inside','在……里面'],['the message.','这封消息。']],
      [['The sidebar','这个侧栏'],['is','接着交代位置'],['beside','在……旁边'],['the text.','正文。']]
    ],
    focus:'把位置词和后面的参照物连起来：below the header 就是在顶部区域下方。',
    transfer:{en:'The file is below the link.',zh:'文件在链接下方。',prompt:'按这句话应该到哪里找文件？',options:['链接上方','链接内部','链接下方'],answer:2,explanation:'The file 是要找的文件；below the link 以链接为参照，表示在它下方。below 与 above 的方向相反。'}
  },
  19:{
    lines:[
      [['The claim','这份报销申请'],['needs','需要'],['a receipt.','一张收据。']],
      [['The payment date','这个付款日期'],['is','接着说明这一项的情况'],['missing.','缺失。']],
      [['Your summary','你的摘要'],['is','接着交代位置'],['above','在……上方'],['the files.','这些文件。']]
    ],
    focus:'先核对申请缺什么，再看是谁的材料；有文件不等于日期等信息齐全。',
    transfer:{en:'The receipt has no date.',zh:'这张收据没有日期。',prompt:'这张收据目前缺什么？',options:['日期','所有金额信息','收据本身'],answer:0,explanation:'The receipt 说明收据存在；has no date 说明没有日期。no 否定后面的 date，不能扩大成整张收据不存在。'}
  },
  20:{
    lines:[
      [['The archive','这份档案'],['has','包含'],['an index.','一份索引。']],
      [['The author’s','这位作者的'],['note','备注'],['is','接着交代位置'],['inside.','在里面。']],
      [['Send','发送'],['it','它，需联系上下文确定所指文件'],['to','给'],['the recipient.','这位接收者。']]
    ],
    focus:'把文件、所属人和接收者分别核对；同一句里的几个角色不一定是同一个人。',
    transfer:{en:'Send the contract to the owner.',zh:'把这份合同发给所有者。',prompt:'这条提示把谁指定为合同接收者？',options:['作者','合同签名者','所有者'],answer:2,explanation:'Send 后面的 the contract 是发送对象；to the owner 指定接收者是所有者。作者和签名者都不能仅凭身份猜成接收者。'}
  }
};

// Small contextual entries written for these texts. Include normal word forms rather than guessing stems.
// Apostrophes are normalized to ASCII, matching the app lookup key.
export const helperGlossary = {
  a:'一个；一位（不特指）',about:'关于；大约',above:'在……上方',access:'访问；访问权限',account:'账号',active:'有效的；处于启用状态的',
  add:'添加',address:'地址；本课 email address 指电子邮件地址',adds:'添加（add 的第三人称单数）',admin:'管理员',advice:'建议（通常不可数）',
  after:'在……之后',am:'和 I 搭配，连接身份或状态',amount:'金额；数量',an:'一个；一位（后接元音开头的读音）',ana:'安娜（示例中的人名）',
  and:'和；并且',another:'另一个',answer:'答案；回答',appear:'出现；显示',appears:'出现；显示（appear 的第三人称单数）',
  application:'申请；也可指应用程序',appointment:'预约',archive:'档案；归档资料',are:'连接身份、状态或位置；用于 you 或复数等',arrives:'到达（arrive 的第三人称单数）',
  ask:'询问；请求',assistant:'助理',at:'在某地点或某时刻',attachment:'附件',"author's":'作者的',available:'可用的；可获得的',
  backup:'备份；备份副本',before:'在……之前',belong:'属于',below:'在……下方；下文',beside:'在……旁边',between:'在……之间',
  both:'两者都；两个',boxes:'方框；也可指盒子（box 的复数）',browser:'浏览器',but:'但是',button:'按钮',calendar:'日历',
  can:'能；可以',cancel:'取消',carefully:'仔细地',categories:'类别（category 的复数）',category:'类别',change:'更改；变化',changes:'更改（复数）；也可表示“改变”这一动作',
  changing:'更改；正在改变（change 的 ing 形式）',check:'检查；核对',checks:'检查；核对（check 的第三人称单数）',choose:'选择',claim:'申请；本课指报销申请',
  click:'点击',client:'客户',clients:'客户（client 的复数）',close:'关闭；也可指靠近',colleague:'同事',complete:'完成；完整的；已完成的',
  completed:'已完成（complete 的过去式或过去分词）',computer:'电脑',confirm:'确认',confirms:'确认（confirm 的第三人称单数）',connection:'连接',contact:'联系；联系方式；联系人',
  continue:'继续',contract:'合同',contracts:'合同（contract 的复数）',copies:'副本（copy 的复数）；也可表示复制',copy:'副本；复制',correct:'正确的；也可表示改正',
  count:'数一数；计数',counted:'被计数；数过（count 的过去式或过去分词）',create:'创建',creates:'创建（create 的第三人称单数）',currency:'货币；币种',date:'日期',
  delete:'删除',department:'部门',destination:'目标位置；目的地',details:'细节；具体信息（detail 的复数）',device:'设备',dialog:'对话框',directory:'目录',
  do:'做；也可帮助构成否定或疑问',document:'文档',documents:'文档（document 的复数）',does:'do 的第三人称单数；也帮助构成否定或疑问',download:'下载',draft:'草稿',
  each:'每一个',email:'电子邮件；此处也指电子邮件地址',employee:'员工',employees:'员工（employee 的复数）；employees’ 表示多名员工的',enter:'输入；进入',entry:'条目；记录',
  equipment:'设备（通常不可数）',every:'每一个；每次',example:'示例；例子',exit:'退出',expense:'费用；开支',expenses:'费用；开支（expense 的复数）',export:'导出',
  failed:'失败的；失败了（fail 的过去式或过去分词）',field:'字段；填写栏',file:'文件；也可表示归档',files:'文件（file 的复数）；也可表示归档',final:'最终的',
  find:'找到；查找',finish:'完成；结束',folder:'文件夹',follow:'遵循；跟随',footer:'页脚；底部区域',for:'给；为了；供……使用',format:'格式',free:'空闲的；可用的；也可指免费',
  from:'从；来自',give:'给',guest:'访客',handover:'交接',has:'有；包含（have 的第三人称单数）',have:'有；拥有；也用于其他动词结构',header:'顶部区域；页眉',
  help:'帮助',her:'她（动作对象）；也可指她的',here:'这里；在此处',hidden:'隐藏的；已被隐藏',him:'他（动作对象）',i:'我',identity:'身份',in:'在……里面；在某时段',
  includes:'包含（include 的第三人称单数）',index:'索引',information:'信息（通常不可数）',inside:'在……里面；在内部',installing:'安装；正在安装（install 的 ing 形式）',instruction:'指令；说明',
  invalid:'无效的；不符合要求的',invoice:'发票；列出应付金额的账单',is:'连接身份、状态或位置；常用于单数',it:'它；这件事，具体指什么要看前文',item:'项目；条目；物品',
  keep:'保留；保持',later:'稍后；后来',leave:'离开；也可指让某物保持某状态',link:'链接',links:'链接（link 的复数）；也可表示连接',lists:'列出；也可指清单（复数）',
  local:'本地的',location:'位置',lock:'锁定；锁',locked:'已锁定的；锁定了',manager:'经理',"manager's":'经理的',meal:'一餐；餐食',mean:'意味着',meeting:'会议',
  member:'成员',message:'消息',missing:'缺失的；不见的',more:'更多',move:'移动',my:'我的',name:'名称；名字',need:'需要',needs:'需要（need 的第三人称单数）；也可指需求',
  network:'网络',new:'新的',next:'下一个；接下来的',no:'没有；不',not:'不；否定后面的动作或状态',note:'备注；便条',notice:'通知；也可表示注意到',now:'现在',number:'号码；数字；数量',
  of:'……的',offline:'离线的',on:'在……上；处于某种状态',one:'一；一个',online:'在线的',only:'只；只有',open:'打开；开着的',opening:'打开；正在打开（open 的 ing 形式）',
  option:'选项',or:'或者',organization:'组织；机构',organizer:'组织者',"organizer's":'组织者的',original:'原始的；原件或原文件',other:'其他的',our:'我们的',ours:'我们的东西',
  out:'向外；sign out 连起来表示退出登录',outside:'在……外面；超出某范围',overwrite:'覆盖；用新内容替换原内容',owner:'所有者',"owner's":'所有者的',page:'页面；页',password:'密码',
  pay:'支付',payment:'付款',pending:'待处理的；尚未完成的',permission:'权限；许可',personal:'个人的',photo:'照片',piece:'一条；一件；用于计量部分不可数事物',plural:'复数的；复数',
  private:'私密的；私用的',proceed:'继续执行',profile:'个人资料',project:'项目',proof:'证明；凭证',protect:'保护',public:'公开的；公共的',put:'放置',puts:'放置（put 的第三人称单数）',
  read:'阅读',ready:'准备好的；就绪的',receipt:'收据；回执，具体用途看上下文',receipts:'收据；回执（receipt 的复数）',receives:'收到（receive 的第三人称单数）',recipient:'接收者',
  record:'记录；记录下来',reference:'参考；此处 reference number 指参考编号',refresh:'刷新',remain:'保持；仍然处于',rename:'重命名',replace:'替换',report:'报告；报告情况',
  request:'请求；申请',result:'结果',retain:'保留',retry:'重试',review:'核查；复习；审查',role:'角色',room:'房间；也可指空间',s:'字母 s；此处指名词复数常用的词尾',
  save:'保存',saved:'已保存的；保存了（save 的过去式或过去分词）',saves:'保存（save 的第三人称单数）',schedules:'日程（schedule 的复数）；也可表示安排',screen:'屏幕',secure:'安全的',
  select:'选择',selected:'选中的；已选择的',send:'发送',sender:'发送者',sends:'发送（send 的第三人称单数）',separate:'单独的；分开的；也可表示分开',session:'会话；一次登录或连接的使用时段',
  share:'分享；共享',shared:'共享的；已分享的',shows:'显示（show 的第三人称单数）',sidebar:'侧栏',sign:'签署；标记；sign out 连起来表示退出登录',signature:'签名',signed:'签过名的；signed in 连起来表示已登录',
  simple:'简单的',software:'软件（通常不可数）',space:'空间',status:'状态',stay:'保持；停留',stops:'停止；使……中止（stop 的第三人称单数）',storage:'存储；存储空间',subject:'主题；也可指语法中的主语',
  summary:'摘要；汇总',support:'支持；帮助',sync:'同步',system:'系统',team:'团队',temporary:'临时的',ten:'十',text:'文字；正文',that:'那个；也可连接后面的说明',
  the:'指已知或特定的人或物，常相当于“这／那”',their:'他们的；她们的；它们的',theirs:'他们的东西；她们的东西；它们的东西',them:'他们；她们；它们（动作对象）',then:'然后；那时',
  there:'那里；there is/are 连起来也可表示“有”',this:'这个',three:'三',to:'到；给；在动作前也可表示目的等',today:'今天',total:'总数；总额',travel:'差旅；旅行',trip:'一次出行',try:'尝试',two:'二',
  unavailable:'不可用的；无法获得的',unsaved:'尚未保存的',unsigned:'尚未签名的',until:'直到；持续到某个边界',updated:'已更新的；更新了',upload:'上传',us:'我们（动作对象）',useful:'有用的',
  user:'用户',valid:'有效的；符合要求的',verify:'核实；验证',version:'版本',visible:'可见的',warning:'警告',we:'我们',when:'当……时；什么时候',where:'在哪里；在……的地方',
  window:'窗口；也可指窗户',with:'和……一起；带有；通过',work:'工作；工作成果',workspace:'工作区',you:'你；你们',your:'你的；你们的',yours:'你的东西；你们的东西'
};
