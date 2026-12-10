// Original extension readings. These stories are separate from the sixty lessons.
function article(id, level, title, englishTitle, topic, minutes, pairs, qs) {
  return { id, level, title, englishTitle, topic, minutes,
    paragraphs: pairs.map(p => p[0]), zh: pairs.map(p => p[1]),
    questions: qs.map(([prompt, options, answer, explanation]) => ({ prompt, options, answer, explanation })) };
}

export const articles = [
  article('r1', 0, '一张黄色卡片', 'The Yellow Card', '日常物品', 2, [
    ['A yellow card is on my desk. It is from my friend Jo.', '一张黄色卡片在我的桌上。它来自我的朋友乔。'],
    ['There is a red flower on it. The flower is small, but the card is big.', '卡片上有一朵红花。花很小，但卡片很大。'],
    ['My name is on the card. I am happy.', '卡片上有我的名字。我很开心。']
  ], [['卡片是什么颜色？', ['红色', '黄色', '蓝色'], 1, '第一句 A yellow card 说明是黄色卡片，红色描述的是花。'], ['卡片来自谁？', ['Jo', '老师', '姐姐'], 0, 'It is from my friend Jo 说明来源。']]),
  article('r2', 0, '门边的小狗', 'A Dog by the Door', '动物与位置', 2, [
    ['A small dog is by our door. Its name is Pip, and it is white.', '一只小狗在我们门边。它叫皮普，是白色的。'],
    ['My sister is with Pip. Her blue bag is on a chair.', '我的姐姐和皮普在一起。她的蓝色包在椅子上。'],
    ['The dog is not in the bag. It is under the chair now.', '狗不在包里。它现在在椅子下面。']
  ], [['小狗现在在哪里？', ['包里', '桌上', '椅子下面'], 2, '最后一句用 now 标出现在的位置 under the chair。'], ['谁的包是蓝色的？', ['小狗的', '姐姐的', '没有说明'], 1, 'Her 接着指 My sister，所以是姐姐的包。']]),
  article('r3', 1, '给邻居留的汤', 'Soup for a Neighbour', '邻里与动作', 3, [
    ['On Monday, Wei cooks a large pot of soup. He washes carrots, cuts them, and puts them into hot water.', '星期一，伟做了一大锅汤。他洗胡萝卜，切好，放进热水。'],
    ['His neighbour works late on Mondays. Wei puts some soup in a clean box and leaves a short message on her phone.', '他的邻居星期一工作到很晚。伟把一些汤装进干净的盒子，给她手机留了一条短消息。'],
    ['When she gets home, she comes to his door. They talk for a few minutes. The next day, she returns the box with two apples inside.', '她到家后，来到伟门前。他们聊了几分钟。第二天，她还回盒子，里面放着两个苹果。']
  ], [['伟为什么给邻居留汤？', ['她星期一工作到很晚', '她卖苹果', '她不喜欢做饭'], 0, '第二段提供工作很晚这一情境；没有说她不喜欢做饭。'], ['盒子还回来时里面有什么？', ['胡萝卜', '两张卡片', '两个苹果'], 2, '最后一句 two apples inside 说明回赠的东西。']]),
  article('r4', 1, '骑车前的检查', 'Before the Bike Ride', '习惯与顺序', 3, [
    ['Every Saturday, Sara rides her bike to a nearby park. First, she checks the wheels and looks at the sky.', '每周六，萨拉骑车去附近公园。首先，她检查车轮，看看天空。'],
    ['Next, she puts water and a small snack in her bag. She always carries a light jacket because the morning air can be cold.', '接着，她把水和一小份零食放进包。她总会带件薄外套，因为早晨空气可能冷。'],
    ['Her friend often joins her at the park gate. They ride slowly and stop by the river. They enjoy the ride; it is not a race.', '朋友经常在公园门口加入她。他们慢慢骑，在河边停下。他们享受骑行，这不是比赛。']
  ], [['萨拉最先做什么？', ['买零食', '检查车轮并看天空', '到河边停下'], 1, 'First 标明的是 checks the wheels and looks at the sky。'], ['能说朋友每次都同行吗？', ['不能，often 是经常', '能，always 指朋友', '能，因为在公园门口'], 0, 'always 说萨拉带外套，often 才描述朋友同行的频率。']]),
  article('r5', 2, '并不是失物', 'Not a Lost Umbrella', '疑问与否定', 4, [
    ['A red umbrella stands beside the café door all week. Is it a lost umbrella? Several customers ask the owner, but she says it is there for a different reason.', '一把红伞整周放在咖啡馆门边。它是失物吗？几个顾客问店主，她说它在那里有别的原因。'],
    ['Customers can borrow it when rain starts suddenly. They do not have to buy a drink first. A card on its handle asks them to bring it back when they can.', '突然下雨时，顾客可以借用。借前不必买饮料。伞柄上的卡片请他们方便时还回来。'],
    ['The owner cannot promise an umbrella for everyone. There is only one, and sometimes it is away for a day. Still, it helps someone get home dry now and then.', '店主不能保证每个人都有伞。只有一把，有时会被借走一天。不过，它时不时能帮人干爽地回家。']
  ], [['借伞必须先买饮料吗？', ['必须', '只能买咖啡', '不必'], 2, 'do not have to buy a drink first 明确表示没有购买前提。'], ['伞为什么在门边？', ['供下雨时借用', '等失主认领', '用来出售'], 0, '店主说明它不是失物，而是供顾客借用。']]),
  article('r6', 2, '课程前的三个问题', 'Three Questions Before Class', '信息核对', 4, [
    ['Jia wants to join an evening cooking class, but the poster does not answer all her questions. She calls the centre rather than paying immediately.', '佳想参加晚间烹饪课，但海报没回答她所有问题。她没有立刻付钱，而是致电中心。'],
    ['Does she need to bring tools? No, the centre provides them. Can beginners join? Yes, no experience is needed. Is the fee for one evening or four? It covers four Tuesday evenings.', '她需要带工具吗？不需要，中心会提供。初学者能参加吗？可以，无需经验。费用是一晚还是四晚的？它包含四个星期二晚上。'],
    ['Now Jia knows what she is buying. She still checks her work schedule before booking because she cannot attend on one of those Tuesdays. A suitable subject is not enough if the dates do not fit.', '现在佳知道买的是什么了。预订前她仍检查工作日程，因为有一个星期二她不能参加。日期不合适时，仅题目合意并不够。']
  ], [['费用覆盖多少次晚课？', ['一次', '四次', '没有说明'], 1, 'It covers four Tuesday evenings 直接回答费用范围。'], ['她为什么还没立刻预订？', ['没有任何工具', '完全不会做饭', '需要确认有一晚无法参加的问题'], 2, '工具和基础都不是障碍，最后一段指出日程冲突。']]),
  article('r7', 3, '从一块空地开始', 'The First Bench', '时间与变化', 5, [
    ['Two years ago, the corner beside our building was an empty patch of ground. People crossed it quickly on their way to the shops. Last autumn, residents placed a bench there after asking permission from the property manager.', '两年前，楼边的角落还是空地。人们去商店时都匆匆穿过。去年秋天，居民征得物业经理许可后，在那里放了长椅。'],
    ['Since then, the corner has become a place to pause. Older neighbours rest there with shopping bags, and children wait beside it after school. It is busier than before, although it still has no flowers or special decoration.', '从那时起，角落变成了可以停留的地方。年长邻居带着购物袋在那里歇脚，孩子放学后在旁边等人。它比以前热闹了，尽管还没有花和特别装饰。'],
    ['Next spring, the group plans to add plants. They have not chosen them yet because they first need someone to care for them. The bench has already changed the space; the garden is still a plan.', '明春，大家计划增加植物。他们还没选好，因为要先找到照料的人。长椅已改变空间，花园仍是计划。']
  ], [['哪项已经实现？', ['装了长椅并有人使用', '花园全部建好', '植物已经选定'], 0, '前两段写已装长椅和当前使用，植物仍属将来计划。'], ['为什么还没选植物？', ['所有植物都太贵', '先要落实照料的人', '物业已禁止'], 1, 'because 后面给出的原因是 first need someone to care for them。']]),
  article('r8', 3, '一次没有买下的相机', 'The Camera I Did Not Buy', '比较与经历', 5, [
    ['Last month, I wanted a camera for a weekend trip. I compared two models online. The newer one was lighter, but it cost almost twice as much. I had never used either model, so the lists of features did not tell me which would feel comfortable.', '上个月，我想为周末旅行买相机。我网上比较两款，新款更轻，价格却将近两倍。我两款都没用过，所以功能表不能告诉我哪款用着舒服。'],
    ['A friend offered to lend me her older camera. I carried it around for an afternoon and found that I used only a few simple controls. It was heavier than I expected, yet it took the pictures I needed.', '朋友愿意借我她的旧相机。我带着它走了一个下午，发现只用了几个简单按键。它比预想重，但能拍出我需要的照片。'],
    ['I have not bought a camera yet. Borrowing one helped me understand my needs before spending money. For my next trip, I will decide whether using my phone is enough or whether I need to borrow again.', '我还没买相机。借用让我花钱前先了解需求。下次旅行，我会判断手机是否足够，还是需要再借。']
  ], [['新款与旧款相比怎样？', ['更重更便宜', '一模一样', '更轻但贵得多'], 2, '第一段明确给出 lighter 和 almost twice as much。'], ['借用的主要收获是什么？', ['帮助弄清实际需求', '证明所有相机都没用', '得到一台免费永久相机'], 0, '结尾把借用经历与了解需求联系起来，并没有永久获赠。']]),
  article('r9', 4, '安静车厢的约定', 'A Quiet Carriage', '规则与让步', 6, [
    ['A railway company introduced a quiet carriage on one long-distance route. Passengers who choose it are asked to keep conversations low and take phone calls elsewhere. Although the rule sounds simple, it raises a practical question: how should staff respond when someone forgets or has not seen the sign?', '铁路公司在一条长途线路上设立安静车厢。选择这里的乘客需压低交谈声，到别处接电话。虽然规则听起来简单，却带来实际问题：有人忘记或没看标识时，工作人员该怎样回应？'],
    ['At first, the sign listed only things that were forbidden. Staff replaced it with a short explanation of the carriage’s purpose and a clear picture of where calls could be made. This made the request easier to understand without changing the rule itself.', '起初标识只列禁止事项。工作人员改成简短说明车厢用途，并用清晰图示表示可打电话的地方。这让要求更易理解，规则本身并未改变。'],
    ['The company still receives occasional complaints. That does not necessarily mean the new sign has failed, because even a clear message cannot prevent every mistake. To judge improvement, staff need to compare similar journeys and listen to passengers, rather than expect perfect silence on every trip.', '公司仍偶尔收到投诉。这不一定说明新标识失败，因为再清楚的消息也无法避免所有失误。判断是否改善，需要比较类似旅程并听乘客意见，而不是期待每次都绝对安静。']
  ], [['第二段 This 指什么改变？', ['取消安静规则', '用用途说明和通话地点图示替代纯禁止清单', '把所有人赶出车厢'], 1, 'This 指前句的标识修改，后文明确规则未变。'], ['偶尔有投诉是否足以说明修改失败？', ['足以', '证明所有人都讨厌', '不足，还需比较类似旅程'], 2, '最后一段解释投诉不等于失败，并提出判断方法。']]),
  article('r10', 4, '谁来使用这个网站', 'The Form with Too Many Boxes', '使用体验与因果', 6, [
    ['A local club wondered why few new members completed its online form. The form asked for names, contact details, interests, and several pieces of information that were only useful after joining. Its designer had included every possible question because he wanted staff to have a complete record.', '本地俱乐部不明白为什么很少有新成员填完网上表格。表格问姓名、联系方式、兴趣，还问了一些加入后才有用的信息。设计者把可能的问题都放进去，因为想让工作人员拥有完整记录。'],
    ['A volunteer watched three people try the form. Two stopped at a question whose purpose they could not understand. One was using a phone and found the small boxes difficult to select. These observations did not describe every visitor, but they identified problems the club could investigate.', '一位志愿者观察三个人试填。两个人在不懂用途的问题处停下。另一人用手机，觉得小方框很难选。这些观察不能代表所有访客，但指出了可调查的问题。'],
    ['The club separated essential information from details that could wait. It then tested a shorter version with larger controls. If more people completed it, staff would still need to check whether the information was accurate. Finishing a form and providing useful information are related goals, not identical ones.', '俱乐部把必要信息和可以稍后再问的细节分开，再测试更短、控件更大的版本。如果更多人填完，仍需检查信息是否准确。完成表格和提供有用信息是相关但不同的目标。']
  ], [['原设计者为什么加入很多问题？', ['想让工作人员掌握完整记录', '故意阻止加入', '因为只允许电脑填写'], 0, '第一段 because 明确给出设计动机，不应猜测恶意。'], ['完成率提高后还应查什么？', ['字体是否最流行', '信息是否准确有用', '是否能删除所有联系方式'], 1, '末段提醒：完成和提供有用信息并不是同一个指标。']]),
  article('r11', 5, '外卖评价里的沉默', 'The Reviews We Do Not See', '样本与推断', 8, [
    ['A new lunch service received twenty positive reviews in its first week. The owner shared them online and wrote that customers loved the service. The comments were genuine, and several described specific dishes. Even so, a reader could reasonably ask who had written them and whose experiences were absent. Positive comments were evidence of satisfaction among some people, not a complete picture of everyone who ordered.', '一家午餐配送服务首周收到二十条好评。店主分享到网上，说顾客喜欢这项服务。评论是真的，有几条还描写具体菜品。不过，读者仍可以问：谁写了评论，哪些人的经历没有出现？好评说明部分人满意，却不是所有订餐者的全貌。'],
    ['Only customers who clicked a link after delivery were invited to review. People who had problems with the link, forgot the message, or preferred not to comment were not represented. The post also did not state how many meals had been delivered. Twenty reviews would mean something different after thirty orders than after three thousand. Without that number, the response rate remained unknown.', '只有配送后点击链接的顾客才进入评论流程。打不开链接、忘了消息或不愿评论的人没有被呈现。帖子也没说总共送了多少餐。三十单后的二十条评论与三千单后的二十条评论意义不同。缺少这个数字，回应比例仍未知。'],
    ['None of this proves that the service was poor or that the owner meant to mislead. It shows why a narrow claim is stronger: twenty reviewers reported positive experiences. To learn about reliability, a reader might also look for delivery records, complaint handling, and feedback collected in more than one way. The missing information should guide further questions rather than become an excuse to invent a negative story.', '这些都不能证明服务差，也不能证明店主有意误导。它说明窄一些的主张更稳妥：二十位评论者报告了积极体验。了解可靠性，还可以看配送记录、投诉处理及多种方式收集的反馈。缺失信息应引导后续提问，而不是成为编造负面故事的借口。']
  ], [['二十条好评最直接支持什么？', ['每位顾客都满意', '没有任何配送问题', '二十位评论者体验积极'], 2, '末段明确给出 narrow claim，不能扩展到所有人。'], ['缺少总订单数会影响什么判断？', ['回应比例', '菜品是否有名字', '评论里有几个字'], 0, '需要用回应数量除以相应总体，文章用三十与三千订单作对比。']]),
  article('r12', 5, '慢一点的柜台', 'The Counter That Took Longer', '服务与多重目标', 8, [
    ['A small service centre introduced a new booking system to shorten queues. Most visitors selected a time online and arrived close to it. After a month, the average wait in the building fell. The first report described the change as a success. Then a receptionist noticed that a few regular visitors had stopped coming, including people who previously needed help filling in paper forms.', '一家小服务中心推出预约系统来缩短队伍。多数访客网上选时段，接近时间再到。一个月后，楼内平均等待时间下降。首份报告称调整成功。随后接待员发现几位常客不再来了，其中包括以前需要协助填纸表的人。'],
    ['The team contacted some of those visitors and learned that the online steps were difficult for them. The shorter queue did not include the time they spent trying to book, nor did it include people who gave up before arriving. The system had improved one visible measure while leaving another part of the experience outside the report. That was a limitation of the measure, not proof that every part of the change was harmful.', '团队联系部分人，得知网上步骤对他们很难。较短队伍没计入他们尝试预约的时间，也没包括到场前就放弃的人。系统改善了一个看得见的指标，却把另一部分体验留在报告外。这是指标的限制，不代表改变的每个部分都有害。'],
    ['The centre kept online booking but added telephone support and a small number of walk-in places. Helping someone book by phone sometimes took longer than processing an online appointment. Yet the centre’s purpose was to help residents reach a service, not merely to make the counter look efficient. Its next review would track both waiting time and the ways people could obtain an appointment, including unsuccessful attempts.', '中心保留网上预约，增加电话帮助和少量现场名额。电话协助有时比处理网上预约耗时更长。但中心的目的在于帮助居民获得服务，而不只是让柜台看起来高效。下一次复盘会同时追踪等待时间与取得预约的方式，包括失败尝试。']
  ], [['平均楼内等待时间下降漏掉了什么？', ['所有已到场的人', '预约尝试时间及到场前放弃的人', '接待员的名字'], 1, '第二段明确指出两类未计入的体验。'], ['最终保留网上预约又加电话支持的目的是什么？', ['让所有人多排队', '取消效率要求', '兼顾效率与不同人获得服务的机会'], 2, '结尾以“获得服务”为目标，兼顾等待时间与可预约性，而非只看柜台速度。']])
];
