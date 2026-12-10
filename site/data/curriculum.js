// Original bilingual reading course. Slashes in source text mark natural reading chunks.
export const stages = [
  { title: '先看懂人和事物', subtitle: '第 1–10 课 · 少量词组成完整意思', description: '认识人称、单复数和 be 动词，从短句读到约 40 词的小故事。' },
  { title: '看懂每天的动作', subtitle: '第 11–20 课 · 谁在做什么', description: '读懂常见动词、频率、位置和顺序，建立句子的动作主线。' },
  { title: '辨认否定与问题', subtitle: '第 21–30 课 · 信息也有边界', description: '分清没有、不必、不能和疑问，练习根据证据判断。' },
  { title: '追踪时间与变化', subtitle: '第 31–40 课 · 过去、现在与将来', description: '沿时间读故事，比较人和事物，理解经历、计划与变化。' },
  { title: '连接句子里的线索', subtitle: '第 41–50 课 · 原因、条件和修饰', description: '识别 because、if、although 和定语从句，找出指代对象与逻辑关系。' },
  { title: '独立读完整文章', subtitle: '第 51–60 课 · 主旨、证据与推断', description: '阅读约 150–220 词的原创文章，区分事实和观点，并用文中证据做有限推断。' }
];

function makeLesson(id, title, goal, tip, words, pairs, q) {
  const clean = s => s.replaceAll(' / ', ' ');
  const first = s => (s.match(/^.*?[.!?](?:\s|$)/) || [s])[0].trim();
  return {
    id, stage: Math.floor((id - 1) / 10), title: title.split('｜')[0], goal, tip,
    vocab: words.split(';').map(w => w.split('=')),
    sentences: pairs.slice(0, 3).map(([en, zh]) => {
      const marked = first(en);
      return { en: clean(marked), zh: (zh.match(/^.*?[。！？]/) || [zh])[0], chunks: marked.split(' / ') };
    }),
    passage: { title: title.split('｜')[1] || title, paragraphs: pairs.map(p => clean(p[0])), zh: pairs.map(p => p[1]) },
    questions: q.map(([prompt, options, answer, explanation]) => ({ prompt, options, answer, explanation }))
  };
}

const course = [
  ['我的新朋友｜A New Friend', '读出 I、you、she 指的是谁。', 'I 是“我”，you 是“你”。后面的 am、are、is 可以先连着主语读，表示“是”或某种状态。', 'I=我;you=你;she=她;friend=朋友;name=名字;new=新的;happy=开心的', [
    ['I am Lin, / and you are my new friend.', '我是林，你是我的新朋友。'],
    ['She is May, / and her name is on this card.', '她是梅，她的名字在这张卡片上。'],
    ['We are here in my room, / and we are happy to meet you.', '我们在我的房间里，我们很高兴见到你。']
  ], [['谁是新朋友？', ['读这段话的“你”', '一张卡片', '名字'], 0, '第一句说 you are my new friend，“你”是新朋友。'], ['May 的名字在哪里？', ['门上', '卡片上', '书里'], 1, '第二句的 on this card 表示在这张卡片上。']]],
  ['桌上的东西｜On My Desk', '用 a 和 this 找到一个具体物品。', 'a 表示一个，this 表示这个。先找到物品名，再看前后补充了什么。', 'desk=书桌;book=书;pen=钢笔;cup=杯子;red=红色的;blue=蓝色的;this=这个', [
    ['This is my desk, / and a red book is here today.', '这是我的书桌，今天一本红色的书放在这里。'],
    ['This blue pen / is in a cup on my desk.', '这支蓝色钢笔在我书桌上的一个杯子里。'],
    ['The cup is small, / but the book is big.', '杯子很小，但书很大。']
  ], [['钢笔是什么颜色？', ['红色', '白色', '蓝色'], 2, '第二句的 blue pen 是蓝色钢笔。'], ['什么在杯子里？', ['钢笔', '书', '桌子'], 0, 'is in a cup 前面的主语是 This blue pen。']]],
  ['两只猫｜Two Cats', '区分一个和多个，认出 they。', 'cat 后加 s 变成 cats，表示不止一只。they 常用来接着说前面出现的多个对象。', 'cat=猫;two=二;black=黑色的;white=白色的;small=小的;big=大的;they=他们／它们', [
    ['Two cats are here: / a black cat and a white cat.', '这里有两只猫：一只黑猫和一只白猫。'],
    ['The black cat is big, / and the white cat is small.', '黑猫很大，白猫很小。'],
    ['They are my cats, / and they are good friends.', '它们是我的猫，它们也是好朋友。']
  ], [['哪只猫更小？', ['黑猫', '白猫', '没有说明'], 1, '第二句明确说 the white cat is small。'], ['They 在文中指什么？', ['两个杯子', '两个朋友的名字', '两只猫'], 2, '前文介绍两只猫，所以 they 接着指它们。']]],
  ['这是我家｜My Home', '用 my、our、her 读懂所属关系。', 'my 是我的，our 是我们的，her 放在名词前常表示她的。它们帮助你判断东西属于谁。', 'home=家;room=房间;door=门;window=窗户;my=我的;our=我们的;sister=姐妹', [
    ['This is our home, / and my room is small with two windows.', '这是我们的家，我的房间很小，有两扇窗户。'],
    ['My sister is here, / and her room is big.', '我的姐姐在这里，她的房间很大。'],
    ['Her door is blue, / and my window is by it.', '她的门是蓝色的，我的窗户在那扇门旁边。']
  ], [['谁的房间很大？', ['我的姐姐的', '我的', '没有人的'], 0, '第二句 her room 中 her 指前面的 sister。'], ['最后一句的 it 指什么？', ['房间', '蓝色的门', '姐姐'], 1, 'by it 接着说前面提到的 her door，意思是在门旁边。']]],
  ['篮子里的水果｜The Fruit Basket', '读懂 there is 和 there are。', 'There is 后面通常放一个东西，There are 后面放多个东西。整组可以读成“有”。', 'apple=苹果;banana=香蕉;orange=橙子;basket=篮子;three=三;yellow=黄色的;fruit=水果', [
    ['There is an apple / in the basket by the door.', '门边的篮子里有一个苹果。'],
    ['There are three bananas, / and they are all yellow.', '有三根香蕉，它们都是黄色的。'],
    ['There is an orange, / and this fruit is for May at lunch.', '有一个橙子，这个水果是给梅午餐时吃的。']
  ], [['有几根香蕉？', ['一根', '两根', '三根'], 2, 'three bananas 表示三根香蕉。'], ['哪个水果是给 May 的？', ['橙子', '苹果', '香蕉'], 0, '最后一句先说 an orange，随后 this fruit 接着指这个橙子。']]],
  ['公园里的人｜People in the Park', '用 he、she 和 they 跟住人物。', 'he 指男性，she 指女性，they 指多人。代词通常延续附近的人物，不能只按距离机械猜。', 'park=公园;man=男人;woman=女人;child=孩子;he=他;here=这里;bench=长椅', [
    ['A man is in the park, / and he is on a bench.', '一个男人在公园里，他坐在长椅上。'],
    ['A woman is by him, / and she is with a child.', '一个女人在他旁边，她带着一个孩子。'],
    ['They are here together, / and the child is happy.', '他们一起在这里，孩子很开心。']
  ], [['谁坐在长椅上？', ['孩子', '男人', '女人'], 1, '第一句 he 接着指 A man。'], ['哪个说法有原文依据？', ['他们都是老师', '孩子独自在公园', '女人带着一个孩子'], 2, 'she is with a child 直接说明女人带着孩子；文中没说职业。']]],
  ['盒子在哪里｜Where Is the Box', '认识 in、on 和 under 的位置意思。', '位置词要和它后面的物品一起读：under the chair 是“在椅子下面”。别只看见 chair 就停下。', 'box=盒子;chair=椅子;table=桌子;under=在……下面;on=在……上面;in=在……里面;key=钥匙', [
    ['A small box / is under the chair by the table.', '一个小盒子在桌子旁的椅子下面。'],
    ['My key is in the box, / and my book is on the table.', '我的钥匙在盒子里，我的书在桌子上。'],
    ['The chair is white, / and the box under it is red.', '椅子是白色的，它下面的盒子是红色的。']
  ], [['钥匙在哪里？', ['盒子里', '桌子上', '椅子上'], 0, '第二句直接说 My key is in the box。'], ['最后一句 it 指什么？', ['钥匙', '椅子', '书'], 1, 'the box under it 说的是椅子下面的盒子，it 指 chair。']]],
  ['今天的午餐｜Lunch Today', '把形容词和名词连起来读。', 'hot soup 是热汤，cold water 是凉水。描述词常在名词前，也可以跟在 is 后面。', 'lunch=午餐;rice=米饭;soup=汤;water=水;hot=热的;cold=冷的;ready=准备好的', [
    ['Lunch is ready, / and the rice is on the table.', '午餐准备好了，米饭在桌子上。'],
    ['There is hot soup / in a big white cup.', '一个白色的大杯子里有热汤。'],
    ['My water is cold, / and this small cup is for you.', '我的水是凉的，这个小杯子是给你的。']
  ], [['什么是热的？', ['水', '米饭', '汤'], 2, 'hot soup 明确表示热汤。'], ['小杯子是给谁的？', ['你', '姐姐', '没有说明'], 0, '最后一句 for you 表示给你。']]],
  ['我们不一样｜Different Bags', '读懂 not，避免把否定读成肯定。', 'is not 可以缩写成 isn’t。看见 not，先标出它否定的是后面的哪一种状态。', 'bag=包;green=绿色的;heavy=重的;light=轻的;not=不;old=旧的;same=相同的', [
    ['My bag is green, / but your bag is not green.', '我的包是绿色的，但你的包不是绿色的。'],
    ['Your bag is old and light, / and my bag is heavy.', '你的包又旧又轻，我的包很重。'],
    ['Our bags are not the same, / but they are both here.', '我们的包不一样，但它们都在这里。']
  ], [['哪个包很重？', ['你的', '我的', '两个都是'], 1, '第二句说 my bag is heavy。'], ['能确定你的包是什么颜色吗？', ['绿色', '红色', '只能确定不是绿色'], 2, 'not green 排除了绿色，但没有给出具体颜色。']]],
  ['阶段检查：小店｜A Little Shop', '综合找人物、数量、位置和否定。', '先问“谁或什么”，再找“在哪里、怎样”。遇到 but 后面的信息，要检查前后有什么变化。', 'shop=商店;owner=店主;four=四;flower=花;pink=粉色的;today=今天;open=营业的', [
    ['This little shop is open today, / and May is the owner.', '这家小店今天营业，梅是店主。'],
    ['Four pink flowers are in a box, / and it is on a table.', '四朵粉色的花在一个盒子里，盒子放在一张桌子上。'],
    ['The flowers are for my sister, / but the box is not hers.', '花是给我姐姐的，但盒子不是她的。']
  ], [['第二句的 it 指什么？', ['花', '桌子', '盒子'], 2, 'Four flowers 是复数，不能用 it；it 指单数的 a box。'], ['哪个说法正确？', ['盒子属于姐姐', '店主是 May', '小店今天关门'], 1, 'May is the owner 直接给出店主；另外两项分别被 not hers 和 open 否定。']]],

  ['从早晨开始｜A Quiet Morning', '抓住动词，读懂一天的动作。', '一般现在时可以讲习惯。先把 I 后面的动作找出来，再读时间或地点。', 'wake=醒来;wash=洗;face=脸;breakfast=早餐;eat=吃;morning=早晨;then=然后', [
    ['I wake up / at seven every morning.', '我每天早晨七点醒来。'],
    ['I wash my face / and eat breakfast by the window. My breakfast is rice and an egg.', '我洗脸，然后在窗边吃早餐。我的早餐是米饭和一个鸡蛋。'],
    ['Then I open a book / and read for ten minutes. The street is quiet, and this small reading time is mine.', '然后我打开一本书，读十分钟。街上很安静，这段短短的阅读时间属于我。']
  ], [['“我”几点醒来？', ['七点', '八点', '十点'], 0, 'at seven every morning 表示每天早晨七点。'], ['早餐之后做什么？', ['去商店', '读十分钟书', '马上睡觉'], 1, 'Then 引出接下来的动作：open a book and read for ten minutes。']]],
  ['他每天走路｜The Walk to Work', '发现第三人称动词后面的 s。', 'he、she 或一个人名作主语时，习惯动作的动词常加 s：walk 变 walks。这个 s 不表示多人。', 'walk=走路;work=工作;street=街道;cross=穿过;stop=停下;school=学校;every=每一个', [
    ['Ben walks to work / every morning. His shop is near a school, so the walk is short.', '本每天早晨走路去上班。他的店在一所学校附近，所以路程很短。'],
    ['He crosses one street / and stops by a fruit shop. He buys an apple for lunch.', '他穿过一条街，在一家水果店旁停下。他买一个苹果作为午餐的一部分。'],
    ['The owner knows Ben / and says hello. Ben smiles and walks on with the apple in his bag.', '店主认识本，向他问好。本笑了笑，带着包里的苹果继续走。']
  ], [['Ben 的工作地点在哪里？', ['学校里', '水果店里', '学校附近的一家店'], 2, 'His shop is near a school；near 只表示附近，不是在学校里。'], ['He crosses 中的 He 指谁？', ['Ben', '店主', '学生'], 0, '文章一直以 Ben 的上班路为主线，He 延续这个人物。']]],
  ['一起做晚饭｜Making Dinner', '读懂 and 连接的几个动作。', 'and 可以把同一个人的多个动作串起来。主语没有重复时，后面的动作通常仍由前面的人完成。', 'cook=做饭;cut=切;carrot=胡萝卜;pot=锅;put=放;help=帮助;dinner=晚餐', [
    ['My brother cooks dinner / on Friday. I help him in our small kitchen after work.', '我哥哥星期五做晚饭。我下班后在我们的小厨房里帮他。'],
    ['He cuts the carrots / and puts them in a pot. I wash two bowls and place them on the table.', '他切胡萝卜，把它们放进锅里。我洗两个碗，把它们摆到桌子上。'],
    ['We eat together / when the food is ready. He tells a funny story, and our quiet kitchen is full of laughter.', '饭做好时我们一起吃。他讲了一个有趣的故事，我们安静的厨房充满笑声。']
  ], [['谁切胡萝卜？', ['“我”', '哥哥', '没有说明'], 1, '第二段 He 指前段的 My brother。'], ['puts them 中 them 指什么？', ['碗', '故事', '胡萝卜'], 2, 'cuts the carrots and puts them，两个动作共同处理胡萝卜。']]],
  ['周末去图书馆｜At the Library', '用时间词判断动作的先后。', 'first 是先，next 是接着，finally 是最后。它们像路标，帮你把事件排成顺序。', 'library=图书馆;choose=选择;page=页;borrow=借入;first=首先;next=接着;finally=最后', [
    ['First, I choose a book / at the library. I look at its title and read the first page.', '首先，我在图书馆选一本书。我看书名，读第一页。'],
    ['Next, I sit near a window / and read more. If the words are easy, I read two pages before choosing.', '接着，我坐在窗边多读一点。如果单词容易，我会在决定前读两页。'],
    ['Finally, I borrow one book / and take it home. I do not need a heavy bag of books for a good weekend.', '最后，我借一本书带回家。度过一个美好周末并不需要背一大包书。']
  ], [['决定借书前，“我”先看什么？', ['价格', '最后一章', '书名和第一页'], 2, '第一段写 look at its title and read the first page。'], ['最后借了几本书？', ['一本', '两本', '一大包'], 0, 'Finally 后面明确写 borrow one book。']]],
  ['公交车上的位置｜A Seat on the Bus', '把位置短语连到正确的人或物。', 'next to 是紧挨着，behind 是在后面。先确认位置词两边分别是谁，再想象画面。', 'bus=公交车;seat=座位;behind=在……后面;front=前面;driver=司机;near=在……附近;stand=站立', [
    ['I sit behind the driver / on the morning bus. My bag is on my knees, not on another seat.', '早班公交车上，我坐在司机后面。我的包在膝盖上，没有占另一个座位。'],
    ['An old man stands / near the front door. The bus is full, and he holds a small blue bag.', '一个老人站在前门附近。车里满了，他提着一个小蓝包。'],
    ['I give him my seat / and stand next to the window. He thanks me, and we both watch the shops outside.', '我把座位让给他，站到窗边。他向我道谢，我们都看着窗外的商店。']
  ], [['“我”的包最初放在哪里？', ['膝盖上', '另一个座位上', '司机旁边'], 0, '第一段明确用 not 排除“另一个座位”。'], ['后来谁坐了“我”的座位？', ['司机', '老人', '一个孩子'], 1, 'give him my seat 中 him 指上段的 old man。']]],
  ['她有时骑车｜Ways to Get There', '认识 always、often、sometimes 的强弱。', 'always 是总是，often 是经常，sometimes 是有时。不要把“经常”读成“每次”。', 'always=总是;often=经常;sometimes=有时;usually=通常;bike=自行车;rain=雨;weather=天气', [
    ['Ana usually rides a bike / to the market. The road is flat, and the trip takes ten minutes.', '安娜通常骑自行车去市场。道路平坦，路程要十分钟。'],
    ['She sometimes takes the bus / when there is heavy rain. She always checks the weather before she leaves home.', '有大雨时，她有时坐公交车。离家前她总会查看天气。'],
    ['Her brother often walks / to the same market. They sometimes meet there and carry the vegetables home together.', '她弟弟经常走路去同一个市场。他们有时在那里碰面，一起把蔬菜带回家。']
  ], [['Ana 每次都骑车吗？', ['是，每次都骑', '文中没有交通信息', '不是，下大雨时有时坐公交'], 2, 'usually 不是 always；第二段给出了坐公交的情况。'], ['她离家前总会做什么？', ['查看天气', '给弟弟打电话', '买菜'], 0, 'always checks the weather 是唯一带“总是”的动作。']]],
  ['想要与需要｜A Small Shopping List', '分清 want 和 need。', 'want 说想要，need 说需要。文章会同时写愿望和实际选择，做题时要看最后做了什么。', 'want=想要;need=需要;list=清单;buy=买;money=钱;bread=面包;milk=牛奶', [
    ['I want a large cake, / but I need bread and milk. I write the two things on a small shopping list.', '我想要一个大蛋糕，但我需要面包和牛奶。我把这两样东西写在一张小购物单上。'],
    ['At the shop, I count my money / before I buy anything. The cake looks good, but it costs too much today.', '在商店，我在买任何东西前先数钱。蛋糕看起来很好，但今天它对我来说太贵了。'],
    ['I buy the bread and milk / and walk home. I still want cake, so I plan to make a small one on Sunday.', '我买了面包和牛奶，走回家。我仍然想吃蛋糕，所以计划星期天做一个小的。']
  ], [['实际买了什么？', ['一个大蛋糕', '面包和牛奶', '三样都买了'], 1, '最后一段用 buy 明确实际购买结果。'], ['为什么没有买蛋糕？', ['不喜欢了', '店里没有', '今天觉得价格太高'], 2, 'costs too much today 解释了放弃购买的原因，想要蛋糕的愿望仍在。']]],
  ['正在发生的事｜Right Now', '把 be + 动词 ing 读成正在做。', 'is reading 和 reads 不一样：前者强调眼下正在读，后者常说习惯。先找时间线索 right now。', 'read=阅读;write=写;listen=听;music=音乐;draw=画;picture=图画;now=现在', [
    ['I am reading a letter / right now. It is from my friend, and her writing is small but clear.', '我现在正在读一封信。信来自我的朋友，她的字小但清楚。'],
    ['My brother is listening to music / near the window. He is drawing a picture of the street at the same time.', '我哥哥正在窗边听音乐。他同时在画一张街景图。'],
    ['Our mother is writing / at the kitchen table. We are all at home, but each person is doing a different thing.', '妈妈正在厨房的桌子旁写字。我们都在家，但每个人正在做不同的事。']
  ], [['哥哥现在在做哪两件事？', ['听音乐和画画', '写信和做饭', '看书和洗碗'], 0, '第二段的 is listening 和 is drawing 都描述哥哥此刻的动作。'], ['文章主要描写什么？', ['全家每天的固定习惯', '全家眼下正在做的事', '过去的一次旅行'], 1, 'right now 和多处 be + ing 把情境放在此刻。']]],
  ['照顾阳台植物｜A Plant on the Balcony', '理解动作的对象以及 it 的指代。', 'water 可以是名词“水”，也可以是动词“浇水”。看它在句中的位置，不必给每个词只记一个意思。', 'plant=植物;leaf=叶子;soil=土壤;dry=干燥的;grow=生长;sun=太阳;balcony=阳台', [
    ['A small plant grows / on my balcony. I look at its leaves every morning before breakfast.', '一株小植物长在我的阳台上。我每天早餐前看它的叶子。'],
    ['I touch the soil / before I water it. If the soil is dry, I give the plant a little water.', '我浇水前会摸一摸土。如果土干了，我就给植物浇一点水。'],
    ['The plant needs light, / so I keep it near the sun. I turn the pot each week to help both sides get light.', '植物需要光，所以我把它放在有阳光的地方。我每周转动花盆，让两边都能见到光。']
  ], [['为什么先摸土？', ['确认土是否需要水', '寻找钥匙', '把土弄干'], 0, '接下来的 if the soil is dry 说明触摸是为了判断干湿。'], ['转动花盆是为了什么？', ['让盆更漂亮', '让植物少喝水', '让两侧都得到光'], 2, '最后一句直接给出目的：help both sides get light。']]],
  ['阶段检查：周日小摊｜The Sunday Stall', '综合动作、频率和时间顺序。', '先用 first、then、finally 排顺序，再看 often 等词说的是习惯还是当天。不要让一处新词挡住整段意思。', 'sell=卖;customer=顾客;market=市场;price=价格;carry=搬／提;early=早的;close=关闭', [
    ['On Sundays, Mei sells vegetables / at a small market. She gets there early and first puts clear price cards beside the baskets.', '每到星期天，梅就在一个小市场卖菜。她早早到场，先在篮子旁摆上清楚的价格卡。'],
    ['Customers often ask her / how to cook the vegetables. She tells them one easy way while her brother carries full baskets to the stall.', '顾客经常问她这些菜怎么做。她会告诉他们一种简单做法，同时她弟弟把装满菜的篮子搬到摊位上。'],
    ['Finally, they close the stall / at noon. Today they take a few carrots home, and Mei is already thinking about dinner.', '最后，他们中午收摊。今天他们带了几根胡萝卜回家，梅已经在想晚饭了。']
  ], [['梅先做什么？', ['做晚饭', '摆价格卡', '中午收摊'], 1, 'first 标出的第一件准备工作是 puts clear price cards。'], ['哪个说法最准确？', ['每个顾客都问做法', '弟弟负责写价格卡', '顾客经常询问做法'], 2, 'often 是经常，既不是每个人，也没有说明弟弟写卡片。']]],

  ['她不喝咖啡｜Tea at Work', '识别 don’t、doesn’t 后面的否定动作。', 'doesn’t 后面用动词原形：doesn’t drink。不要因为看见 drink 就漏掉前面的“不”。', 'coffee=咖啡;tea=茶;drink=喝;sugar=糖;office=办公室;offer=提供;prefer=更喜欢', [
    ['Nora does not drink coffee / at the office. She likes its smell, but the drink makes it hard for her to sleep at night.', '诺拉在办公室不喝咖啡。她喜欢咖啡的气味，但喝了会让她晚上难以入睡。'],
    ['Her colleague offers her tea / without sugar. Nora accepts it and puts the warm cup beside her computer, where she can reach it easily.', '同事给她递来不加糖的茶。诺拉接过茶，把温热的杯子放在电脑旁边方便够到的地方。'],
    ['They do not need the same drink / to enjoy a break together. Her colleague prefers coffee, and they talk for a few minutes before returning to work.', '他们不需要喝相同的饮料，也能一起享受休息。同事更喜欢咖啡，他们聊了几分钟后继续工作。']
  ], [['诺拉为什么不喝咖啡？', ['会影响晚上的睡眠', '不喜欢它的气味', '办公室禁止喝'], 0, '她喜欢气味，但 coffee makes it hard for her to sleep，这才是原因。'], ['茶里加糖了吗？', ['加了很多', '没有', '没有说'], 1, 'without sugar 表示不加糖。']]],
  ['没有票的晚上｜No Ticket Tonight', '区分 no、not any 和 nothing。', 'no tickets 就是没有票。没有买到票不等于什么都没做，后文往往会给出新的行动。', 'ticket=票;concert=音乐会;available=可获得的;tonight=今晚;instead=代替／转而;screen=屏幕;none=一个也没有', [
    ['There are no tickets / for tonight’s concert. I check the ticket page twice, but none are available at a price I can pay.', '今晚的音乐会没有票了。我查了两次售票页面，但在我能负担的价格范围内一张也没有。'],
    ['My friend does not have a ticket / either. We feel disappointed for a moment, then find a free music film to watch at her home instead.', '我的朋友也没有票。我们失望了一会儿，然后找到一部免费的音乐电影，转而去她家看。'],
    ['We watch on a small screen / and make our own snacks. It is not a live concert, but we still have a pleasant evening together.', '我们用小屏幕观看，自己做零食。这不是现场音乐会，但我们仍然一起度过了愉快的夜晚。']
  ], [['最后他们做了什么？', ['买高价票', '去了现场', '在朋友家看音乐电影'], 2, '第二、三段描述了替代安排：a free music film at her home。'], ['none 指什么一个也没有？', ['能负担的票', '朋友', '电影'], 0, 'none 接上 tickets，并受到 at a price I can pay 的范围限制。']]],
  ['你会做什么｜A Repair Afternoon', '区分 can 的能力和许可意思。', 'can fix 通常是有能力修，can use 也可能是获准使用。结合情境看：讲技能还是讲规则。', 'repair=修理;fix=修好;tool=工具;broken=坏的;lamp=台灯;safe=安全的;skill=技能', [
    ['My uncle can fix small lamps, / but he cannot repair every machine. On Saturday, I bring him a broken reading lamp and ask him to look at it.', '叔叔会修小台灯，但他并不是每种机器都会修。星期六，我带去一盏坏了的阅读灯，请他看看。'],
    ['I can use his simple tools / when he is beside me. He first removes the plug and shows me how to check the lamp safely.', '他在我旁边时，我可以用他的简单工具。他先拔下插头，教我怎样安全地检查台灯。'],
    ['We find a loose part / and fix it together. I learn one small skill, but I still ask for help before trying an unfamiliar electrical repair.', '我们发现一个松动的部件，一起把它修好了。我学会了一项小技能，但在尝试不熟悉的电器维修前仍会求助。']
  ], [['叔叔能修所有机器吗？', ['能，文章说了', '不能据此说他都会修', '他什么都不会修'], 1, 'cannot repair every machine 否定的是“每一种都会”，不是“全都不会”。'], ['什么情况下“我”可以用工具？', ['独自在家时', '随时都可以', '叔叔在旁边时'], 2, 'when he is beside me 给出了许可条件。']]],
  ['不必赶时间｜An Earlier Train', '区分 mustn’t 和 don’t have to。', 'mustn’t 是不允许做，don’t have to 是没有必要做。后者保留了选择，并不禁止。', 'train=火车;station=车站;platform=站台;hurry=赶快;must=必须;rule=规则;wait=等待', [
    ['We do not have to hurry / to the station today. Our train leaves at eleven, and it is only nine when we finish breakfast.', '今天我们不必急着赶去车站。火车十一点开，而我们吃完早餐才九点。'],
    ['At the station, we must not cross / the yellow safety line. A clear sign explains the rule, and we wait behind it while another train passes.', '在车站，我们不能越过黄色安全线。一个清晰的标志说明了规则，另一列火车经过时，我们在线后等待。'],
    ['We can read quietly / until our train arrives. Leaving home early gives us time, but it does not change the safety rules on the platform.', '我们可以安静读书，直到自己的火车到站。提前出门给了我们时间，但不会改变站台的安全规则。']
  ], [['不必赶快是什么意思？', ['没有必要赶时间', '禁止走快', '火车取消了'], 0, 'do not have to 表示没有必要，原因是离发车还有两小时。'], ['黄线的规则是什么？', ['想跨就跨', '不允许跨过', '只在十一点有效'], 1, 'must not cross 是明确禁止，和不必赶时间不同。']]],
  ['问清楚路线｜Finding the Museum', '从问句中找要补的那一类信息。', 'where 问地点，when 问时间，how 问方式。先看问题词，就知道回答应提供哪种信息。', 'where=在哪里;when=什么时候;how=如何;museum=博物馆;corner=拐角;straight=直地;turn=转弯', [
    ['Where is the town museum? / A visitor asks me this near the bus stop. She has a map, but the small street names are hard to read.', '镇上的博物馆在哪里？一位游客在公交站附近这样问我。她有地图，但小小的街道名字很难看清。'],
    ['I tell her to walk straight / and turn left at the second corner. The museum is beside a bakery with a large green door.', '我告诉她直走，在第二个拐角左转。博物馆在一家有绿色大门的面包店旁边。'],
    ['She then asks when it opens, / and I check the sign online. It opens at ten today, so she has time to buy breakfast before her visit.', '随后她问几点开门，我上网查看告示。今天十点开门，所以她参观前还有时间买早餐。']
  ], [['游客应在哪里左转？', ['第一个拐角', '面包店里面', '第二个拐角'], 2, 'turn left at the second corner 直接给出路线。'], ['第二个问题要的是哪类信息？', ['开门时间', '门的颜色', '票价'], 0, 'when it opens 中 when 问时间，回答是十点。']]],
  ['是谁的外套｜The Coat on the Chair', '区分 whose 和 who，并追踪所有者。', 'who 问是谁，whose 问是谁的。mine 是我的东西，后面可以省略已经知道的物品名。', 'whose=谁的;coat=外套;pocket=口袋;label=标签;mine=我的东西;yours=你的东西;belong=属于', [
    ['Whose coat is this? / There is a grey coat on a chair after our class. It looks like mine, but the sleeves are too long for me.', '这是谁的外套？课后，一张椅子上有件灰色外套。它看起来像我的，但袖子对我来说太长了。'],
    ['I check the label / without opening the pockets. The name inside is David, so I ask the teacher whether he is still in the building.', '我没有翻口袋，只查看了标签。里面的名字是戴维，所以我问老师他是否还在楼里。'],
    ['David returns for the coat / a few minutes later. He thanks me and shows me my own grey coat, which is hanging beside the door.', '几分钟后，戴维回来取外套。他向我道谢，指给我看挂在门边的我自己的灰色外套。']
  ], [['椅子上的外套是谁的？', ['“我”的', 'David 的', '老师的'], 1, '标签上写 David，他随后也回来取了外套。'], ['什么线索让“我”先怀疑不是自己的？', ['口袋里有钱', '它是红色的', '袖子太长'], 2, '第一段的 but the sleeves are too long 给出了最初的疑点。']]],
  ['还有多少面粉｜Enough for Pancakes', '用 how much、how many 看数量。', 'how many 后面常跟可数的复数名词，how much 常问无法逐个数的东西。enough 表示够用，必须看够做什么。', 'flour=面粉;enough=足够的;pancake=薄煎饼;egg=鸡蛋;bottle=瓶子;measure=测量;amount=数量', [
    ['How many eggs do we have? / My brother opens the fridge and counts three. The pancake recipe needs two eggs, so we have enough of those.', '我们有几个鸡蛋？哥哥打开冰箱，数出三个。煎饼食谱需要两个鸡蛋，所以鸡蛋是够的。'],
    ['How much flour is left? / I measure it and find only half the amount in the recipe. There is plenty of milk in an unopened bottle.', '还剩多少面粉？我量了一下，发现只有食谱用量的一半。一瓶还没打开的牛奶里有充足的奶。'],
    ['We make half the recipe / instead of going shopping. One egg is enough for that, and our smaller breakfast leaves no pancakes to throw away.', '我们按食谱的一半来做，没有出去购物。这样一个鸡蛋就够了，这份较小的早餐也没留下要扔掉的煎饼。']
  ], [['哪种材料不够做原食谱的完整份量？', ['面粉', '鸡蛋', '牛奶'], 0, '面粉只有原配方用量的一半，其他两样有足够数量。'], ['最后怎么解决？', ['不吃早餐', '只做半份', '马上购物'], 1, 'make half the recipe 是实际采用的办法。']]],
  ['并非每个人都同意｜Different Lunch Choices', '读准 not everyone 的否定范围。', 'not everyone 表示“并非每个人都……”，至少有一个例外。要说“没有人……”，可以用 nobody 或 no one。', 'everyone=每个人;agree=同意;choice=选择;spicy=辣的;noodle=面条;menu=菜单;share=分享', [
    ['Not everyone wants spicy noodles / for our team lunch. Two people love them, but another person cannot eat very hot food, and I prefer rice today.', '团队午餐不是每个人都想吃辣面。两个人很喜欢，但另一个人不能吃太辣的食物，而我今天更想吃米饭。'],
    ['We look for a place / with more than one choice. A small restaurant nearby has noodles, rice dishes, and a vegetable soup on its menu.', '我们找一个有多种选择的地方。附近的一家小餐馆的菜单上有面条、米饭套餐和蔬菜汤。'],
    ['Everyone agrees to go there, / though we order different meals. We share the soup and talk together, so no one has to eat food they dislike.', '大家都同意去那里，虽然我们点了不同的餐。我们一起喝汤聊天，因此没人非得吃自己不喜欢的食物。']
  ], [['“Not everyone wants spicy noodles”意味着什么？', ['所有人都不想吃', '有些人想吃，有些人不想吃', '只有一个人想吃'], 1, '原文随后举出喜欢和不喜欢的不同人，否定的是“每个人都想”。'], ['为什么选择那家餐馆？', ['只卖辣面', '所有人必须点一样的餐', '有多种餐食选择'], 2, 'more than one choice 满足了团队不同口味的需要。']]],
  ['寻找丢失的包｜The Missing Sports Bag', '从是非问句和回答中排除可能。', 'Did you…? 可以问过去有没有做某事。No 的信息很有用：它能排除一个猜测，但不会自动证明另一个猜测。', 'missing=不见的;sports=运动的;locker=储物柜;search=寻找;remember=记得;empty=空的;check=检查', [
    ['Did you leave your bag / in the changing room? My friend asks me after our swim. I remember putting it beside a bench, but now that space is empty.', '你把包留在更衣室了吗？游完泳后朋友这样问我。我记得把它放在一条长椅旁，但现在那个位置空了。'],
    ['We search the lockers / and ask the person at the desk. She has not received a lost bag, but she suggests checking the room next door.', '我们找了储物柜，又问了前台的人。她没有收到失物包，但建议去隔壁房间看看。'],
    ['My bag is on a bench / in the next room. Both rooms look similar, and I entered the wrong one after swimming. Nothing is missing from the bag.', '我的包在隔壁房间的一条长椅上。两个房间看起来相似，我游完泳进错了房间。包里没有少任何东西。']
  ], [['包为什么看起来不见了？', ['“我”进错了房间', '前台把它拿走了', '朋友把它藏了'], 0, '最后一段明确解释 entered the wrong one。'], ['前台没收到包能证明包被偷了吗？', ['能', '不能，这只排除了一个地点', '说明包一定在家'], 1, '没有收到只排除前台这个位置；随后包在隔壁找到，不能跳到被偷的结论。']]],
  ['阶段检查：露营通知｜Before the Camp', '综合区别禁止、可选与信息缺口。', '把通知里的信息分成必须、禁止、可选和未知。没写的事情，不能凭生活常识当成原文结论。', 'camp=营地／露营;notice=通知;bring=带来;blanket=毯子;allowed=被允许的;optional=可选的;contact=联系', [
    ['Our camp notice says / everyone must bring a water bottle. Meals are included, so we do not have to bring food, though a small snack is allowed.', '我们的露营通知说每个人都必须带水瓶。餐食已包含在内，所以我们不必带食物，不过允许带一小份零食。'],
    ['We must not light fires / outside the cooking area. The nights can be cold, and an extra blanket is optional because basic bedding is already provided.', '我们不得在烹饪区以外生火。夜间可能很冷，额外的毯子可自行选择携带，因为已有基本寝具。'],
    ['The notice gives a contact number / but says nothing about phone signal. I ask the organiser before telling my family that I can call them from the camp.', '通知给了联系电话，但没提手机信号。在告诉家人我能从营地给他们打电话前，我先问了组织者。']
  ], [['哪件事是必须的？', ['带一条额外毯子', '带所有餐食', '带水瓶'], 2, 'everyone must bring a water bottle 是明确要求；其他两项不是必须。'], ['能根据通知确定营地手机信号好吗？', ['能，有联系电话就行', '不能，通知没说明信号', '能，因为有餐食'], 1, '联系电话不证明营地的信号，文章明确 says nothing about phone signal。']]],

  ['昨天的意外｜Yesterday’s Detour', '用过去式追踪已发生的动作。', 'walked、missed 这样的 ed 常提示过去。went 是 go 的过去式，形式不同，作用一样：把动作放到过去。', 'yesterday=昨天;miss=错过;detour=绕路;bridge=桥;river=河;arrive=到达;late=迟的', [
    ['Yesterday, I missed the bus / and walked to work instead. I left home at the usual time, but a long line at the bus stop made me change my plan.', '昨天我错过公交车，改成走路上班。我按平时的时间出门，但公交站的长队让我改了计划。'],
    ['I went over a small bridge / beside the river. The path was new to me, and I stopped once to check a map before turning towards the main street.', '我走过了河边的一座小桥。我不熟悉这条路，在转向主街前停下来查了一次地图。'],
    ['I arrived ten minutes late, / but I discovered a pleasant route. Today I am taking the bus again; on a free morning, I may choose the river walk without needing to hurry.', '我晚到了十分钟，却发现了一条令人愉快的路线。今天我又坐公交了；有空的早晨，我也许会选择沿河步行，不用赶时间。']
  ], [['昨天为什么改为步行？', ['公交站排了长队并错过了车', '桥关了', '想买地图'], 0, '第一段给出 missed the bus 和 a long line，促使“我”改计划。'], ['今天采用什么方式？', ['仍沿河步行', '坐公交车', '骑车'], 1, '最后一段 Today I am taking the bus again 将今天与昨天区别开。']]],
  ['过去的这里｜The Old Cinema', '区分 was、were 和 used to 表示的过去。', 'used to 加动词，说过去常常如此，往往暗示现在变了。was 是 is/am 的过去式，were 对应 are。', 'cinema=电影院;used to=过去常常;building=建筑;change=变化;entrance=入口;memory=回忆;empty=空着的', [
    ['This building used to be a cinema / when my father was young. On Saturdays, he and his friends waited outside its narrow entrance with paper tickets in their hands.', '爸爸年轻时，这栋楼曾是电影院。每逢星期六，他和朋友手拿纸票在狭窄的入口外等待。'],
    ['The cinema closed five years ago, / and the building was empty for a while. Last spring, local workers repaired the roof and made the large room into a public reading space.', '电影院五年前关门，楼曾空了一阵。去年春天，本地工人修了屋顶，把大厅改成公共阅读空间。'],
    ['There are books where the screen was, / but the old red doors remain. My father visits with me and shares his memories. The building has a new use without losing every sign of its past.', '原先银幕的位置放着书，但旧红门还保留着。爸爸和我来这里，讲起他的回忆。这栋楼有了新用途，也没有失去所有过去的痕迹。']
  ], [['这栋楼现在有什么用途？', ['电影院', '私人住宅', '公共阅读空间'], 2, '第二段结尾给出 made…into a public reading space。'], ['什么旧物仍然保留？', ['红色的门', '银幕', '所有纸票'], 0, '第三段说 the old red doors remain；银幕位置已放书。']]],
  ['那时正在下雨｜When the Rain Started', '识别过去进行时与插入事件。', 'was doing 表示过去某时正在做，when 后面可能出现打断它的新事件。把背景和新动作分开看。', 'suddenly=突然;storm=暴风雨;shelter=避雨处;umbrella=雨伞;wet=湿的;while=当……时;continue=继续', [
    ['I was walking home / when the rain suddenly started. The sky had looked grey, but I had left my umbrella at work because the journey usually took only fifteen minutes.', '我正走路回家，雨突然下了起来。天原本看着阴沉，但我把雨伞留在了单位，因为路程通常只要十五分钟。'],
    ['A shop owner was closing her door / as I ran towards the nearest shelter. She saw me, opened it again, and invited me to wait inside until the storm became weaker.', '我跑向最近的避雨处时，一位店主正准备关门。她看见我，又打开门，请我进屋等到雨势弱一点。'],
    ['While we were waiting, / we talked about the street outside. Twenty minutes later, I continued home with a dry bag and wet shoes. The short delay gave me a chance to meet a kind neighbour.', '等待时，我们聊起外面的街道。二十分钟后，我带着干燥的包、穿着湿鞋继续回家。这次短暂耽搁让我有机会认识一位友善的邻居。']
  ], [['雨开始时，“我”正在做什么？', ['关商店门', '步行回家', '拿雨伞'], 1, '第一句 was walking 是背景动作，rain started 是后来发生的事件。'], ['为什么店主又开了门？', ['要卖伞', '雨已经停了', '看到“我”来避雨'], 2, '她看见“我”后开门并邀请进屋等雨小，文中没说卖伞。']]],
  ['下周的新安排｜A Different Week', '区分计划和已经发生的事实。', 'be going to 常讲已打算做的事，will 也可以讲未来。未来安排还没发生，别在题目里把计划当结果。', 'tomorrow=明天;plan=计划;schedule=日程;visit=参观／拜访;prepare=准备;appointment=预约;future=未来', [
    ['Next week, I am going to visit / a training centre across town. I have an appointment on Tuesday morning and have already written the address in my notebook.', '下周我打算去城另一边的一家培训中心。我约了星期二上午，已经把地址记在笔记本上。'],
    ['I will take an earlier bus / because I do not know the area well. On Monday evening, I plan to prepare my questions and check how long the journey usually takes.', '我会坐早一点的公交，因为我不熟悉那一带。星期一晚上，我计划准备问题，并查一查路程通常要多久。'],
    ['My friend may come with me, / but she has not decided yet. I can make my own arrangements now and update them if she joins. The visit is planned; its result is still unknown.', '朋友也许和我一起去，但她还没决定。我现在可以先做自己的安排，如果她加入再更新。参观有了计划，结果仍然未知。']
  ], [['哪件事已经完成？', ['去过培训中心', '准备好了所有问题', '把地址写进笔记本'], 2, 'have already written 表示已做完，其他两项仍属于未来。'], ['朋友一定会去吗？', ['不一定，她还没决定', '一定，她已预约', '一定，因为有公交'], 0, 'may 和 has not decided yet 都表明她是否同行尚不确定。']]],
  ['做过但没做完｜The Half-Painted Wall', '区分已经做过和仍未完成。', 'have/has 加过去分词，常把过去动作和现在联系起来。already 是已经，yet 在否定句里常是还没。', 'already=已经;yet=还／尚;paint=给……刷漆;wall=墙;finish=完成;project=项目;progress=进展', [
    ['We have painted half the wall, / but we have not finished the room yet. The white paint makes one side much brighter, while the other side is still pale yellow.', '我们已经刷完一半墙，但房间还没弄完。白漆让一侧亮了很多，另一侧仍是浅黄色。'],
    ['My sister has already cleaned the brushes / for tonight. We need to let the first coat dry before adding another, so working later would not help us finish well.', '姐姐已经洗好了今晚用过的刷子。加涂一层前，需要先让第一层漆干透，所以今晚继续赶工也无助于做好。'],
    ['We will continue tomorrow / after checking the surface. When a friend asks about our progress, I send a photo and explain what remains. A bright photo of one corner would not show the whole project.', '明天检查表面后，我们会继续。朋友问进展时，我发张照片并说明剩下的工作。只拍一个明亮角落不能展示整个项目。']
  ], [['房间已经全部刷完了吗？', ['没有，只刷了一半墙', '已经全部完成', '完全没有开始'], 0, 'half 和 not…yet 明确表示部分完成。'], ['为什么今晚暂停？', ['刷子丢了', '要等第一层漆干', '朋友要求停工'], 1, 'need to let the first coat dry 说明等待是工序需要。']]],
  ['经历与具体日期｜My First Night Walk', '区别“曾经做过”与“某天做了”。', 'Have you ever…? 问有没有经历。回答具体哪一天发生时，常转成一般过去时。', 'ever=曾经;experience=经历;night=夜晚;guide=向导;path=小路;torch=手电筒;insect=昆虫', [
    ['Have you ever walked / through a park at night? I have done it once with a guide, and the experience changed how I think about a familiar place.', '你曾在夜晚穿过公园吗？我跟向导走过一次，那段经历改变了我对一个熟悉地方的看法。'],
    ['We met at the east gate / last Saturday evening. Our guide asked us to keep our torches low and listen carefully. We heard insects near the path and water moving under a bridge.', '上周六晚上我们在东门集合。向导让我们把手电筒照低，认真听。我们听到小路旁的虫鸣，还有桥下流动的水声。'],
    ['I have visited that park many times / during the day. At night, I noticed sounds that traffic usually covers. I would like to go again with the organised group rather than explore unfamiliar paths alone.', '我白天去过那个公园很多次。到了夜晚，我注意到平时被车声盖住的声音。我想再次跟组织好的团队去，而不是独自探索不熟悉的小路。']
  ], [['上周六具体做了什么？', ['独自探索陌生小路', '白天去市场', '跟向导夜游公园'], 2, '第二段给出具体时间和带队活动，最后还明确不打算独自探索。'], ['夜游让“我”特别注意到什么？', ['平时被交通声盖住的声音', '更多汽车', '公园门票的价格'], 0, 'noticed sounds that traffic usually covers 是体验带来的变化。']]],
  ['比较两条路线｜Two Routes Home', '看懂比较级和比较对象。', 'shorter than 是比……更短。比较哪个方面就盯住哪个形容词，短不等于快，也不等于安静。', 'shorter=更短的;faster=更快的;quiet=安静的;traffic=交通;route=路线;distance=距离;than=比', [
    ['The main road is shorter / than the route beside the river. On a map, it looks like the obvious choice because it cuts directly through the town centre.', '主路比河边的路线短。在地图上，它看起来是显而易见的选择，因为它直接穿过镇中心。'],
    ['The river route is quieter, / but walking it takes five minutes longer. I usually choose it after work because there are fewer cars and more places to stop without blocking anyone.', '河边路线更安静，但走起来要多五分钟。我下班后通常选它，因为车更少，也有更多不挡住别人的地方可以停步。'],
    ['During heavy evening traffic, / the shorter road is not always faster. Yesterday I waited at three crossings there. Today I have time, so I am taking the river route for a calmer journey.', '在晚间交通拥堵时，较短的路不一定更快。昨天我在那里的三个路口等候。今天我有时间，所以走河边路线，让回家路更平静。']
  ], [['哪条路线距离更短？', ['河边路线', '主路', '两条一样长'], 1, '第一句直接比较 main road 和 river route 的长度。'], ['能推断短路每次都更快吗？', ['能，距离决定一切', '能，文中这样说', '不能，拥堵时未必更快'], 2, 'not always faster 加上路口等待的例子反对这种绝对推断。']]],
  ['选最合适的而非最大的｜Choosing a Backpack', '辨认最高级与实际选择标准。', 'the biggest 是一组里最大。best 是最好，但“最好”要有标准；文章可能更看重重量而非容量。', 'largest=最大的;lightest=最轻的;comfortable=舒适的;weight=重量;size=尺寸;compare=比较;fit=合身／适合', [
    ['The largest backpack / in the shop has six pockets. It can hold everything on my list, but it feels heavy even before I put anything inside it.', '店里最大的背包有六个口袋。它能装下清单上所有东西，但还没放东西就已经感觉很重。'],
    ['The lightest one / is too small for my lunch box. I compare three bags and try each with a book inside, instead of judging them only by their empty weight.', '最轻的那个又装不下我的饭盒。我比较了三个包，每个都装一本书试背，而不是只看空包重量。'],
    ['I choose the middle-sized bag / because it fits my shoulders comfortably. It is neither the biggest nor the cheapest, but it holds what I need without making my daily walk unpleasant.', '我选了中等尺寸的包，因为它背在肩上很舒服。它既不是最大也不是最便宜，但能装下我需要的东西，又不会让每天步行难受。']
  ], [['为什么没选最轻的包？', ['太贵', '没有口袋', '装不下饭盒'], 2, '第二段说明 too small for my lunch box。'], ['最终选择主要考虑什么？', ['够装且背着舒服', '一定要最大', '一定要最便宜'], 0, '最后一段把 fits comfortably 和 holds what I need 作为选择依据。']]],
  ['从那时起的习惯｜Ten Minutes a Day', '读懂 for 和 since 交代的持续时间。', 'for 后面接一段时间，since 后面接起点。has done…for/since 常表示这件事从过去持续到现在。', 'since=自从;habit=习惯;daily=每天的;practice=练习;improve=改善;notice=注意到;regular=规律的', [
    ['I have kept a reading notebook / for two months. Since October, I have written down one useful sentence after each short reading session, along with a note about its meaning.', '我坚持记阅读笔记已经两个月。自十月起，每次短时间阅读后，我都会记一个有用的句子和它的意思。'],
    ['At first, ten minutes felt long / because I stopped at nearly every word. Now I can follow a simple story more easily, though unfamiliar topics still require patient work.', '一开始，十分钟也感觉很长，因为几乎每个词都让我停下。现在我能更容易跟上简单故事，但不熟悉的主题仍需要耐心。'],
    ['My notebook does not prove / that every part of my English has improved. It shows regular practice and gives me examples to review. I check my progress with a new text, not only with sentences I remember.', '笔记本不能证明英语每个方面都进步了。它呈现规律的练习，也提供可复习的例子。我用新文章检查进展，而不只看自己记住的句子。']
  ], [['for two months 表示什么？', ['已经持续两个月', '两个月以后才开始', '每月两次'], 0, 'have kept…for two months 说明从过去到现在的持续时长。'], ['为什么用新文章检查？', ['旧文章都没用', '避免只靠熟悉句子的记忆判断进步', '新文章一定简单'], 1, '最后一句把新文本与记住的句子区别开，目的是更可靠地看能力。']]],
  ['阶段检查：社区花园｜The Garden Has Changed', '把过去、现在、计划和比较分开。', '画一条简单时间线：以前怎样、已经变了什么、接下来打算怎样。will 或 plan 后面的内容还不能算完成。', 'garden=花园;community=社区;volunteer=志愿者;seed=种子;season=季节;harvest=收获;area=区域', [
    ['This area used to be / an empty corner behind the library. Last spring, volunteers cleared the rubbish and planted seeds in six wooden boxes, leaving a wide path between them.', '这片地方过去是图书馆后面的空角落。去年春天，志愿者清走垃圾，在六个木箱里播种，箱子之间留了宽宽的小路。'],
    ['The garden has grown / through two seasons now. It is greener than the street outside, and neighbours have already shared the first vegetables. Not every plant survived, so the group recorded which places received less light.', '如今，花园已经长过两个季节。它比外面的街道更绿，邻居们也已经分享了第一批蔬菜。并非每株植物都活下来了，所以大家记下了哪些位置光照较少。'],
    ['Next year, they plan to add / two smaller boxes for children. Before buying materials, they will ask for permission and check the path width again. More growing space will be useful only if people can still move around comfortably.', '明年，他们打算再加两个给孩子用的小箱子。买材料前，他们会先申请许可，再检查通道宽度。只有人们仍能舒适走动，增加种植空间才有用。']
  ], [['哪件事已经实现？', ['给孩子加了两个箱子', '申请到了明年许可', '分享了第一批蔬菜'], 2, 'have already shared 是已完成；两个小箱子仍在明年计划里。'], ['为什么记录光照？', ['所有植物都长得一样好', '部分植物没活下来，要找条件线索', '要把花园搬走'], 1, 'Not every plant survived 引出记录光照这一行动，但文章没声称光照是唯一原因。']]],

  ['因为与所以｜The Quiet Hour', '找出 because 和 so 两侧的因果。', 'because 后面讲原因，so 后面常讲结果。有先后顺序未必有因果，文中明确的连接词是重要线索。', 'because=因为;reason=原因;result=结果;noise=噪声;concentrate=专注;request=请求;agreeable=令人愉快的', [
    ['Our reading room introduced a quiet hour / because several visitors struggled to concentrate. Conversations near the entrance travelled across the small space, especially when people came in groups after lunch. Simply adding more chairs would not solve that problem.', '我们的阅览室设立了安静时段，因为几位访客难以集中注意力。入口附近的交谈声会传遍小空间，午餐后成群结队来人时尤其如此。单纯加椅子解决不了这个问题。'],
    ['From two until three, / visitors move their conversations to the hall. The request appears on a friendly sign rather than a list of punishments. Staff explain the reason when someone misses it, so new visitors can understand what is expected.', '两点到三点，访客把交谈移到大厅。这个请求写在友善的标牌上，而不是一张惩罚清单。有人没看到时，工作人员会解释原因，让新访客明白应怎么做。'],
    ['The room has become calmer / during that hour. This does not mean it must remain silent all day; book groups still meet in the evening. Different activities need different conditions, and the timetable gives each one a suitable place.', '那个时段阅览室变得更安静了。这不意味着全天都必须无声；读书小组晚上仍会聚会。不同活动需要不同条件，时间安排给每种活动留了合适的位置。']
  ], [['设立安静时段的直接原因是什么？', ['有人难以专注', '椅子太多', '想取消所有聚会'], 0, 'because 后面明确写 several visitors struggled to concentrate。'], ['能据此说全天都禁止交流吗？', ['能', '不能，晚间仍有读书小组', '只有工作人员能说话'], 1, '最后一段明确限制结论：并非 all day，晚上仍有小组活动。']]],
  ['虽然也要读下去｜The Rainy Picnic', '理解 although 后面的让步。', 'although 表示虽然：承认一个情况，但后面仍可能有不同方向的结果。看到坏天气，不要提前断定活动取消。', 'although=虽然;picnic=野餐;forecast=天气预报;cancel=取消;indoor=室内的;alternative=替代选择;disappointed=失望的', [
    ['Although the forecast promised rain, / our picnic group still wanted to meet. We had planned the gathering weeks earlier, and one friend was visiting from another town for only a single afternoon. Cancelling immediately would have meant missing our chance.', '虽然预报有雨，我们的野餐小组仍想见面。聚会几周前就计划好了，一位朋友从外地来，也只待一个下午。立刻取消就会错过机会。'],
    ['We moved the meal / into a covered community room. It had tables but no cooking equipment, so everyone brought food that was ready to eat. A walk in the park remained an option if the rain stopped, rather than a promise.', '我们把聚餐移到有遮蔽的社区活动室。那里有桌子却没有做饭设备，所以每个人都带即食食物。如果雨停，去公园散步仍是一个选项，并非保证。'],
    ['Some people were disappointed / about losing the outdoor setting. However, we spent longer talking because nobody was watching dark clouds. The meeting was different from our plan, but its main purpose, spending time together, was still achieved.', '有些人对不能在户外感到失望。不过，因为没人再盯着乌云，我们反而聊得更久。聚会和原计划不同，但一起相处的主要目的仍实现了。']
  ], [['聚会最后怎样进行？', ['完全取消', '在雨中照常野餐', '转到社区活动室'], 2, '第二段第一句给出实际安排 moved the meal into…room。'], ['although 在这里表达什么关系？', ['虽然预报有雨，但大家仍想见面', '因为有雨所以不见面', '先见面后预报有雨'], 0, '让步承认下雨这一不利条件，而仍想见面的结果与通常预期相反。']]],
  ['如果公交晚点｜A Backup Plan', '读懂 if 条件和相应结果。', 'if 是如果。主句用 will，并不说明事情一定发生；只有条件满足，才采用那条分支。', 'condition=条件;backup=备用的;delay=延误;unless=除非;confirm=确认;message=消息;branch=分支', [
    ['If the morning bus is delayed, / I will walk to the next station and take the train. My interview begins at ten, so I have checked two ways to reach the office rather than relying on one.', '如果早班公交延误，我就步行到下一站坐火车。面试十点开始，所以我查了两种去办公室的方式，而不是只靠一种。'],
    ['I will not use the train / unless I need the backup route. It costs more, and the bus normally stops closer to the building. Before leaving, I will check the service message and decide which route makes sense that morning.', '除非需要备用路线，否则我不坐火车。火车更贵，而公交通常停得离大楼更近。出门前，我会查看运行消息，再决定那天早晨走哪条路线合适。'],
    ['Having a backup plan / does not predict a delay. It reduces the number of decisions I must make in a hurry. If both routes fail, I will contact the office early instead of promising an arrival time I cannot confirm.', '有备用计划不代表预测一定会延误。它减少了临时慌忙时必须做的决定。如果两条路线都出问题，我会尽早联系办公室，而不保证自己无法确认的到达时间。']
  ], [['什么情况下会改坐火车？', ['公交延误、需要备用路线时', '每天都坐', '面试结束后'], 0, 'if delayed 和 unless I need 都限定了改坐火车的条件。'], ['准备备用计划是否表示作者认为一定延误？', ['是', '否，只是提前减少临时决策', '表示火车一定更便宜'], 1, '第三段直接说 does not predict a delay，并解释计划的作用。']]],
  ['哪一个戴帽子的人｜The Person Who Helps', '把 who 引出的修饰连到前面的名词。', 'the person who… 是“那个……的人”。先认出 person，再把 who 后面的描述当成帮助辨认他的信息。', 'relative=关系的;identify=辨认;apron=围裙;badge=胸牌;queue=队伍;visitor=访客;assist=协助', [
    ['The volunteer who wears a yellow badge / helps new visitors at our weekend market. There are several volunteers in yellow aprons, so the badge is a more useful detail than the colour of the clothing when you need directions.', '周末市场里，戴黄色胸牌的志愿者负责帮助新访客。有好几位志愿者穿黄色围裙，所以需要问路时，胸牌比衣服颜色更有辨识作用。'],
    ['A visitor who arrives before noon / can join a short guided walk. The walk starts beside the bakery, where a small sign shows the time. People do not need to buy anything to take part, but they should leave room for customers in the queue.', '中午前到达的访客可以参加简短导览。导览从面包店旁开始，那里有小牌子标明时间。参加不必买东西，但要给排队的顾客留位置。'],
    ['Last week, I followed a group / that included two first-time visitors. The volunteer explained where the food came from and introduced a grower who worked nearby. A simple question about a badge led us to learn much more about the market.', '上周我跟了一个含有两位初次到访者的小组。志愿者解释食物的来源，还介绍了一位在附近种植的农户。关于胸牌的简单提问，让我们了解了市场更多的事。']
  ], [['问路应找谁？', ['任何穿黄衣的人', '所有顾客', '戴黄色胸牌的志愿者'], 2, 'who wears a yellow badge 限定负责帮助的人，不是所有穿黄围裙的人。'], ['参加导览必须购物吗？', ['不必', '必须买面包', '必须买菜'], 0, 'do not need to buy anything 明确排除购物要求。']]],
  ['修饰的是哪一本书｜The Book That Stayed', '读懂 that、which 描述的事物。', '名词后面的 that/which 常引出一段描述。“the book that…”先理解为“那本……的书”，再回到主句动作。', 'recommend=推荐;cover=封面;chapter=章;describe=描述;detail=细节;object=物品;mention=提到', [
    ['The book that my neighbour recommended / stayed on my shelf for a month. Its plain brown cover did not attract me, and I thought a story about a bicycle workshop would be too ordinary to hold my attention.', '邻居推荐的那本书在我架上放了一个月。朴素的棕色封面没吸引我，我觉得自行车修理铺的故事太平常，不足以让我读下去。'],
    ['One evening, I opened a chapter / that described a damaged wheel. The repair itself was simple, but the writer used it to show how two people learned to trust each other. I began to care about the people rather than the tools.', '一天晚上，我翻开描写坏车轮的一章。修理本身很简单，但作者借此写出两个人怎样学会互相信任。我开始关心人物，而不是工具。'],
    ['I finished the book / and returned it with a note. In it, I mentioned a small conversation which reminded me of my own street. The detail I had nearly dismissed turned out to be the reason I remembered the story.', '我读完书，归还时附了一张便条。便条中，我提到一段让我想起自己街道的小对话。那个差点被我忽略的细节，反而成了我记住故事的原因。']
  ], [['作者最初为什么没有读这本书？', ['书丢了', '封面和题材没吸引他', '邻居要求暂缓'], 1, '第一段同时给出封面普通、觉得修理铺题材平常两个原因。'], ['最后留下印象的是什么？', ['工具的价格', '棕色封面', '使他联想到自己街道的小对话'], 2, '最后一段提到 conversation 和 detail，并说它成为记住故事的原因。']]],
  ['把它连回前文｜What Does This Mean', '找到 this、it、they 的指代对象。', 'this 有时指前面整件事，而不是最近的一个名词。试着把候选意思放回句子，检查逻辑是否通顺。', 'refer=指代;previous=之前的;whole=整个的;response=回应;survey=调查;access=使用机会;extend=延长', [
    ['The library asked residents / whether its opening hours suited them. Many people said they finished work after it closed, while others could visit only on Sunday. The answers showed that owning more books was not their only concern.', '图书馆询问居民开放时间是否合适。许多人说下班时图书馆已关门，还有人只在星期天能来。回答显示，增加藏书并不是他们唯一关心的事。'],
    ['Staff extended the evening hours / on two weekdays for a month. This gave some workers a chance to visit after dinner. In this sentence, the benefit came from the change in hours, not from the survey paper itself.', '工作人员试着在两个工作日延长晚间开放时间，为期一个月。这让一些上班族有机会晚饭后来。这里的好处来自开放时间的改变，而非调查纸张本身。'],
    ['They will review the visitor numbers / before making the change permanent. The staff also plan to ask people who still cannot come. A higher total is useful, but it does not show whether every group has gained better access.', '他们会在把改变固定下来前检查访客数量。工作人员还计划询问仍然无法到场的人。总量增加是有用信息，但不能说明每一类人是否都获得了更好的使用机会。']
  ], [['第二段的 This 指什么？', ['在两个工作日延长晚间开放时间', '调查纸张', '更多藏书'], 0, 'This 接着指前一句的调整行为，正是它让下班后到访成为可能。'], ['为什么还要问无法来的人？', ['证明总人数一定下降', '总量不能说明每一类人的使用机会', '他们已看过所有书'], 1, '最后一句指出 total 的限制，因此还需要听到未被覆盖者的反馈。']]],
  ['为了与以免｜A Better Reminder', '区分行动目的和已经得到的结果。', 'to 加动作可以说“为了做什么”；so that 后面常说希望达到的目的。目的不等于已验证的效果。', 'purpose=目的;reminder=提醒;avoid=避免;appointment=预约;include=包含;clear=清楚的;effect=效果', [
    ['Our clinic changed its reminder message / to make appointment details easier to find. The old text began with a long greeting and placed the time near the end. Some patients called because they could not quickly locate the information they needed.', '诊所修改了提醒消息，为了让预约信息更容易找到。旧消息以长问候开头，把时间放在末尾附近。一些病人来电，因为无法快速找到所需信息。'],
    ['The new version puts the date and time first / so that readers can check them immediately. It also includes the address and a number to call if plans change. The wording is shorter, but no required preparation information has been removed.', '新版把日期时间放在最前面，让读者能立刻核对。它也包含地址和计划变化时可拨打的号码。文字变短了，但没有删除必需的准备信息。'],
    ['The team hopes to reduce confusion / rather than simply reduce the word count. They will compare calls about unclear details over several weeks. Until they review those records, they can describe the aim of the change but cannot claim that it has worked.', '团队希望减少困惑，而不只是减少字数。他们会比较数周内因信息不清而打来的电话。在检查记录前，他们可以说明修改目的，却不能声称已见效。']
  ], [['消息为什么把日期时间放到最前？', ['让读者立即核对', '取消预约', '增加问候长度'], 0, 'so that readers can check them immediately 明确说明目的。'], ['目前能断言修改已减少困惑吗？', ['能，因为文字更短', '能，因为团队希望如此', '不能，还要比较数周记录'], 2, '最后一段把希望和可验证的结果区分开，数据复核尚未发生。']]],
  ['被谁完成了｜The Repaired Bench', '理解 be + 过去分词的被动表达。', 'was repaired 是“被修好了”。先看什么受到了动作，再找 by 后面的执行者；没有 by 时，执行者可能没说。', 'passive=被动的;repairer=修理者;replace=替换;wood=木材;surface=表面;report=报告;damage=损坏', [
    ['The bench beside our bus stop / was repaired last week. For months, one wooden board had been broken, so people sat at either end or stood in the rain. Several residents had reported the damage through the town website.', '公交站旁的长椅上周修好了。几个月来，其中一块木板一直坏着，人们只好坐在两头或站在雨里。几位居民通过镇上的网站报告过损坏。'],
    ['The broken board was replaced / by a local maintenance team. They checked the other boards, smoothed the surface, and attached a small note asking people to wait until the coating dried before sitting down. The note did not name an individual worker.', '本地维护团队换掉了坏木板。他们检查其他木板、磨平表面，并贴小纸条请人们等涂层干透再坐。纸条没有写具体工人的姓名。'],
    ['By Monday morning, the bench was ready / to be used again. We can tell who carried out the repair from the report, but not which resident’s message caused the visit. Several reports may have contributed to the decision.', '到星期一早晨，长椅可以重新使用了。我们能从报告知道是哪个团队维修，却不知道哪位居民的留言促成了这次上门。多份报告可能都影响了决定。']
  ], [['谁换了坏木板？', ['某位已被指名的居民', '本地维护团队', '公交司机'], 1, 'was replaced by a local maintenance team 中 by 后面给出执行者。'], ['能确定是哪一条报告促成维修吗？', ['能，是第一条', '能，是最后一条', '不能，原文未提供这种因果细节'], 2, '末段明确说 not which resident’s message caused the visit。']]],
  ['事实和个人判断｜A Review with Reasons', '把可核对的描述与评价分开。', '有数字不一定就是可靠结论，但通常能说明具体事实；“最好”“无聊”等评价需要看理由和适用人群。', 'opinion=观点;evidence=证据;review=评论;fact=事实;claim=主张;support=支持;audience=受众', [
    ['A new café has twelve seats / and closes at five in the afternoon. Those details can be checked against the room and its posted hours. My neighbour calls it the best place in town, which is a personal judgement rather than the same kind of fact.', '一家新咖啡馆有十二个座位，下午五点关门。这些细节可以对照房间和张贴时间核查。邻居称它是镇上最好的地方，那是个人判断，与前面的事实不是一回事。'],
    ['Her review explains / why she likes it. She can talk without loud music, and the owner remembers her usual drink. These reasons are useful to someone who wants a quiet afternoon, but less useful to someone looking for late-night food.', '她的评论解释了为什么喜欢它。她能不受大声音乐干扰地聊天，店主也记得她常点的饮料。这些理由对想安静度过下午的人有用，对想吃夜宵的人则没那么有用。'],
    ['I read the reasons / before accepting the conclusion. I may enjoy the café too, but I would check the opening hours if meeting after work. A helpful review connects a judgement to evidence and makes clear whose needs it might suit.', '在接受结论前，我先看理由。我也可能喜欢这家店，但如果下班后约人，就要查开放时间。有用的评论把判断与证据连接起来，并说明可能适合谁的需求。']
  ], [['哪项是可直接核对的描述？', ['全镇最好', '人人都会喜欢', '有十二个座位'], 2, '座位数可以观察核对，“最好”和“人人喜欢”不属于同类具体描述。'], ['想晚上聚餐的人最该核查什么？', ['五点关门是否适合自己的时间', '邻居的饮料口味', '座位颜色'], 0, '原文指出下午五点关门，晚间用餐需求可能与此不匹配。']]],
  ['阶段检查：共享书架｜The Shared Shelf', '综合条件、指代、被动和证据边界。', '每个结论都要能指回一句或几句原文。推断可以跨句连接，但不能越过原文留下的不确定性。', 'shelf=架子;exchange=交换;donate=捐赠;record=记录;missing=缺失的;maintain=维护;success=成功', [
    ['A shared bookshelf was installed / in our apartment entrance three months ago. Residents can leave books they no longer need and take a different one without paying. A volunteer who lives downstairs checks the shelf each Sunday and removes damaged copies.', '三个月前，我们公寓入口装了一个共享书架。居民可以放下不再需要的书，免费取走另一本。住楼下的一位志愿者每周日检查书架，移走破损书。'],
    ['Although the shelf is often full, / that alone does not prove people are reading more. Some books may remain untouched, while popular ones come and go quickly. The volunteer has begun recording the titles rather than counting only how many books are present.', '虽然书架经常是满的，单凭这一点不能证明大家读得更多。有些书可能一直没人动，热门书却来去很快。志愿者开始记书名，而不只数架上有几本。'],
    ['If the records show repeated exchanges, / the group will ask for another shelf. This would create more space, but it would also require more care. Before expanding, the residents want to know whether someone can maintain it and whether the entrance will remain easy to use.', '如果记录显示持续有交换，大家会申请再加一个书架。这会增加空间，也需要更多维护。扩展前，居民想知道是否有人能维护，以及入口是否仍方便通行。']
  ], [['第二段为什么说“满”不等于读得更多？', ['书架禁止借书', '书可能一直没被取走', '所有书都破了'], 1, 'remain untouched 与热门书快进快出说明单次存量不能说明交换量。'], ['This would create more space 中 This 指什么？', ['只记数量', '周日检查', '增加另一个书架'], 2, 'This 指上一句的 another shelf 方案，其好处与维护成本在后文展开。']]],

  ['一座桥的两种价值｜More Than a Shortcut', '概括文章主旨，区分不同人群的利益。', '主旨通常覆盖全文，而不只重复第一段的一个事实。看结尾如何把前面的不同细节连成同一个判断。', 'shortcut=近路;pedestrian=行人;proposal=提案;benefit=益处;resident=居民;consult=征询;priority=优先事项', [
    ['A town proposed a new pedestrian bridge / across a narrow river. The planning notice focused on time: the bridge would reduce the walk from the housing area to the station by eight minutes. For people catching an early train, that difference sounded valuable. The notice asked residents to comment before the design was finalised.', '一座小镇提议在窄河上建行人桥。规划通知重点讲时间：桥会让住宅区到车站的步行时间缩短八分钟。对赶早班火车的人，这个差别很有价值。通知请居民在设计定稿前提意见。'],
    ['At the public meeting, / people raised a wider set of needs. A parent wanted a route wide enough for a pushchair. An older resident asked for places to rest and a surface that would not become slippery in rain. Neither request would make the journey shorter, but both could make the bridge usable for more people.', '在公众会议上，人们提出了更广泛的需求。一位家长希望道路宽到能推婴儿车。一位年长居民希望有休息处，以及下雨时不会变滑的地面。这两个要求都不会缩短路程，却能让更多人用得上桥。'],
    ['The planners revised the proposal / to include a rest area and a wider entrance. The bridge had not been built when the new drawings appeared, so no one could yet measure its actual benefit. Still, the discussion changed the project’s priority: a good connection should help people make a journey, not merely help the fastest walkers save time.', '规划人员修改提案，加上休息区和更宽的入口。新图纸公布时桥还没建，所以没人能衡量实际效益。不过，讨论改变了项目重点：好的连接应该帮助人们完成出行，而不只是让走得最快的人省时间。']
  ], [['全文主要说明什么？', ['规划应兼顾不同人的使用需要', '桥越窄越节省时间', '所有居民反对造桥'], 0, '从省八分钟到宽度、休息处，全文扩展了“有用”的衡量标准。'], ['设计修改后能说桥已产生实际效益吗？', ['能，因为图纸很清楚', '不能，桥尚未建成', '能，所有人都试过'], 1, '第三段明确 had not been built，因此实际效果尚未测量。']]],
  ['一张图没有讲完的事｜Reading a Sales Chart', '识别总量、比例和缺失的比较基准。', '先问图表的数字到底数什么，再问比较的是同样长的时间吗。标题中的评价不能代替单位和范围。', 'chart=图表;percentage=百分比;total=总数;period=时段;baseline=比较基准;increase=增加;interpret=解读', [
    ['A small shop posted a chart / with the title “A Great Month”. The bars showed that online orders had risen from forty in April to sixty in May. A note below described this as a fifty percent increase. The calculation was correct, but the chart gave only one part of the business story.', '一家小店发了一张题为“精彩的一个月”的图表。柱状图显示，线上订单从四月的四十单增到五月的六十单。下方说明称这是增长百分之五十。计算是对的，但图表只讲了生意的一部分。'],
    ['The shop had also opened / an extra online sales channel in May. Meanwhile, orders collected at the physical counter had fallen, and the post did not show those numbers. Without them, readers could not tell whether total orders had grown or whether more customers had simply moved from the counter to the website.', '小店五月还多开了一个线上销售渠道。同时，到实体柜台取货的订单减少了，而帖子没有展示那些数字。没有它们，读者就无法判断总订单增长了，还是更多顾客只是从柜台转到网站。'],
    ['This does not make the chart false, / and it does not prove the month was unsuccessful. It means the conclusion needs a clear boundary. The chart supports a claim about online orders during two named months. To judge the whole business, a reader would also need total orders, costs, and information about any unusual events during the comparison.', '这不意味着图表是假的，也不能证明这个月不成功。它意味着结论需要清楚的边界。图表支持对指定两个月线上订单的判断。要评价整体生意，读者还需要总订单、成本，以及比较期间是否有异常事件的信息。']
  ], [['图表直接支持哪项结论？', ['利润增加一半', '全部订单增加一半', '线上订单从四十增到六十'], 2, '图表只报告线上订单，不能把它扩大成全部订单或利润。'], ['哪项补充最能判断订单是否只是转移渠道？', ['同期柜台订单数量', '图表颜色', '店主的年龄'], 0, '柜台数量结合线上数量，才能判断总量变化还是渠道转移。']]],
  ['城市里留一角野地｜A Patch Left Wild', '区分观察结果、解释和未经证实的推断。', 'may、might 常提示可能解释。作者提出一种解释时，不等于已经用实验排除了所有其他原因。', 'wild=野生的;insect=昆虫;habitat=栖息地;observe=观察;species=物种;mow=修剪草坪;ecology=生态', [
    ['The park team stopped mowing / a small patch beside the fence. They put up a sign explaining that the area would be left alone for one season, while the paths and play areas would still be kept clear. Some visitors thought the patch looked untidy; others were curious about what would happen.', '公园团队停止修剪围栏边的一小片草地。他们立起牌子，说明这一区域将在一个季节里不受干预，而步道和游乐区仍保持整洁。有些访客觉得杂乱，也有人好奇接下来会怎样。'],
    ['During weekly observations, / volunteers counted more kinds of insects there than before. Tall stems and flowers might have provided food and shelter. However, the weather was also warmer, and the volunteers had become better at noticing small differences. Their records suggested a change, but they did not isolate a single cause.', '每周观察时，志愿者在那里数到的昆虫种类比以前多。高茎和花朵也许提供了食物和庇护。不过，天气也更暖了，志愿者也更擅长辨认小差异。记录显示了变化，却没分离出单一原因。'],
    ['The team decided to continue / with clearer observation rules next season. They would compare the patch with a similar mown area and record the weather each time. Leaving some space wild seemed promising, yet a careful explanation would be more useful than claiming that one small patch had solved every problem in the park.', '团队决定下个季节按更清楚的观察规则继续。他们会拿这片草地与相似的修剪区比较，每次记录天气。保留一点野地似乎有前景，但谨慎解释比声称一小片地解决了公园所有问题更有用。']
  ], [['为什么不能断言昆虫变化只由停剪导致？', ['根本没有记录', '天气和观察能力也有变化', '所有区域都相同'], 1, '第二段给出其他可能解释，记录还没有隔离单一原因。'], ['下季的改进是什么？', ['不再观察', '只挑好看的昆虫', '增加相似修剪区作比较并记录天气'], 2, '最后一段提出比较区域和天气记录，使解释更有依据。']]],
  ['维修还是换新｜The Chair’s Second Life', '理解权衡：多个标准如何影响选择。', '讨论有多个标准时，别只盯住最显眼的价格。找出每个选项的优点、代价和适用条件。', 'replaceable=可替换的;durable=耐用的;material=材料;waste=废弃物;estimate=估价;trade-off=权衡;budget=预算', [
    ['When a leg on my kitchen chair / began to move, I first looked for a new chair online. A low price made replacement seem easier than repair. Then I noticed the delivery charge and realised that I would also need to carry the old chair downstairs and find out how to dispose of it.', '厨房椅子的一条腿开始松动时，我先上网找新椅子。便宜的标价让我觉得换新比修理容易。随后我注意到运费，也意识到还得把旧椅子搬下楼，弄清怎样处置它。'],
    ['A nearby workshop offered / to inspect it before giving an estimate. The worker found that the wooden frame was sound and only one joint needed attention. Repair would cost less than the new chair including delivery, though I would have to wait a week. I borrowed a spare chair during that time.', '附近作坊愿意先检查再报价。师傅发现木框完好，只有一个接头需要处理。维修费低于新椅子加运费，但得等一周。那段时间我借了一把备用椅。'],
    ['In this case, repair suited / both my budget and my wish to avoid waste. That does not mean every damaged chair should be repaired at any cost. A weak frame or unavailable part might change the decision. The useful habit was to compare the full options before treating the cheapest visible price as the whole answer.', '这一次，修理既适合预算，也符合我减少废弃物的愿望。这不意味着每把坏椅子都该不计代价修复。脆弱的框架或找不到的零件都可能改变决定。有用的习惯是比较完整选项，而不是把眼前最低标价当全部答案。']
  ], [['这次为什么适合修理？', ['框架完好且总费用较低', '任何椅子都能修', '作者完全不需要椅子'], 0, '第二、三段说明了本次决定的具体条件，没有推广成绝对规则。'], ['网购标价遗漏了哪项成本？', ['咖啡钱', '运费和处理旧椅子的负担', '图书馆费用'], 1, '第一段依次提到 delivery charge 和旧椅搬运、处置。']]],
  ['通知为什么没被看见｜The Unread Notice', '从具体例子推断设计问题，限制对人的判断。', '没有回应可能有很多原因。根据文中线索推断信息如何传递，比直接猜别人态度更可靠。', 'communicate=沟通;format=格式;headline=标题;contrast=对比;instruction=指示;ignore=忽视;assumption=假设', [
    ['The swimming pool changed its opening time / for one Saturday and posted a notice by the entrance. Several regular swimmers still arrived at the old time. The manager was frustrated and wondered why people ignored a message that had been on the wall for a week. A staff member suggested checking how the notice was presented.', '游泳池调整某个星期六的开放时间，在入口张贴通知。几位常客仍按旧时间到达。经理有些挫败，不明白为什么人们忽视贴了一周的消息。一名员工建议检查通知的呈现方式。'],
    ['The headline said “Service Information” / in small pale letters. The changed date appeared in the middle of a long paragraph, beside several older notices. From a few steps away, nothing suggested that a regular swimmer needed to stop and read. The information existed, but finding its relevance required effort.', '标题“服务信息”用了浅色小字。变更日期埋在长段落中间，旁边还贴着几张旧告示。隔几步看去，没有什么提示常客应该停下来读。信息确实存在，但要发现它和自己有关，需要费力寻找。'],
    ['For the next change, / staff used a specific headline, a clear date, and a short explanation. They also placed a reminder where swimmers collected their locker keys. The team would still need to check the result, but it had found a problem it could address without assuming that visitors simply did not care.', '下次调整时，员工改用具体标题、清晰日期和简短说明，还在领取储物柜钥匙处加了提醒。团队仍需检查效果，但已找到可改的问题，而不必直接假设访客根本不在乎。']
  ], [['文章最有证据支持哪种解释？', ['所有泳客态度恶劣', '经理没有贴过通知', '通知不容易让常客发现其相关性'], 2, '小而浅的标题、长段落和旧通知给出可观察的呈现问题。'], ['新版通知已经证明有效了吗？', ['没有，仍需检查结果', '已证明对所有人有效', '已证明完全无效'], 0, '末段 still need to check the result 限定了当前结论。']]],
  ['快读与慢读的分工｜Choosing How to Read', '根据阅读目的选择读法。', '找具体时间和理解作者理由是两类任务。先确定要解决什么问题，才能判断哪些段落值得慢读。', 'skim=略读;scan=查找式阅读;argument=论证;summary=摘要;heading=小标题;relevant=相关的;strategy=策略', [
    ['A community newsletter reaches my inbox / every Friday. I used to read every line from the top, then forget the one detail I actually needed. Now I begin by asking what I am looking for. If I only need the closing date for a class, I scan the headings and look for that specific information.', '每周五，一份社区简报会送到邮箱。我过去从头逐行读，却忘了真正需要的那一条细节。现在我先问自己要找什么。如果只需课程截止日期，我就看小标题，查找那个具体信息。'],
    ['A proposal about the local park / needs a different approach. To understand why the writer supports it, I read the reasons and examples carefully. I check whether a number refers to all residents or only survey respondents. A short summary helps me remember the argument, but it cannot replace examining the evidence behind it.', '关于本地公园的提案需要另一种读法。要理解作者为什么支持它，我会认真读理由和例子，检查数字指所有居民还是仅调查回应者。简短摘要有助记住论证，但不能代替检查背后证据。'],
    ['Neither fast nor slow reading / is the right choice for every text. The useful skill is changing speed when the task changes. I may move quickly through familiar details, pause at a condition that limits a claim, and return to a previous paragraph when a pronoun is unclear. Reading is active decision-making, not a race to the final line.', '快读和慢读都不是所有文本的唯一正确选择。有用的能力是在任务变化时调整速度。我可以快速经过熟悉细节，在限制结论的条件处停下，代词不明时回看上一段。阅读是主动决策，并非冲向最后一行的比赛。']
  ], [['只查课程截止日期时最合适怎样读？', ['逐词分析全文', '查看标题并寻找具体信息', '只猜日期'], 1, '第一段明确为这一任务采用 scan headings 和找特定信息。'], ['作者对阅读速度的总体看法是什么？', ['越快越好', '任何内容都要一样慢', '随任务和文本难点调整'], 2, '第三段总结 changing speed when the task changes，覆盖全文的对比。']]],
  ['免费并不代表没有代价｜A Free App', '理解转折后的条件与隐藏成本。', 'free 可能只说钱。检查文章是否还讨论时间、隐私或注意力，再判断“免费”这个词覆盖了什么。', 'privacy=隐私;permission=权限;subscription=订阅;notification=通知;attention=注意力;feature=功能;cost=代价', [
    ['A free note-taking app / looked perfect for my small project. It allowed unlimited short notes and worked on my phone. Before moving all my writing into it, however, I read the description more closely. Exporting notes as a single file required a paid subscription, and several optional features asked for additional permissions.', '一款免费笔记应用看起来很适合我的小项目。它允许无限条短笔记，还能在手机上使用。不过，在把所有文字搬进去前，我仔细读了说明。把笔记导出为一个文件需要付费订阅，几个可选功能还索要额外权限。'],
    ['I did not reject it / simply because some features cost money. Developers need ways to support their work, and the basic version might suit many people. My main requirement was keeping a readable copy outside the app. Without that, a later price change or lost account could make my own writing difficult to reach.', '我没有仅仅因为部分功能收费就否定它。开发者需要支持工作的方式，基础版也可能适合许多人。我的主要要求是在应用之外保留可读副本。如果没有，日后价格变化或账号丢失都可能让自己的文字难以取用。'],
    ['I tested the app / with three unimportant notes before deciding. I also turned off unnecessary notifications so that the tool would not interrupt the work it was meant to support. The lesson was not that free tools are bad. It was that the advertised price is only one part of deciding whether a tool fits your needs.', '决定前，我用三条不重要的笔记测试应用，也关掉不必要的通知，免得工具打断它本来应支持的工作。得到的启示不是免费工具都不好，而是广告标价只是判断工具是否适合需求的一部分。']
  ], [['作者最主要的要求是什么？', ['能在应用外保留可读副本', '功能一定最多', '任何功能都不能收费'], 0, '第二段 My main requirement 明确给出标准，其他两项都不是作者观点。'], ['作者为什么先用不重要的笔记测试？', ['准备删掉所有写作', '在投入重要内容前了解实际限制', '证明免费工具全不好'], 1, '测试发生在决定前，与导出限制和资料可取用性相呼应，是低成本核实适配性。']]],
  ['同一条街，不同的地图｜Whose Map Is It', '识别材料视角和未覆盖的人群。', '一份材料会有设计目的和目标读者。没标某项不等于现实里没有，也可能是制作者选择忽略了。', 'perspective=视角;map=地图;accessible=便于使用的;obstacle=障碍;slope=斜坡;symbol=符号;represent=表示', [
    ['The tourist map of our town / made the centre look simple. It marked the museum, cafés, and a short route from the station. A visitor following it with a large suitcase, however, reached a flight of steps that the map did not show. The distance was short, but the journey was not easy for everyone.', '小镇旅游地图让中心区看起来很简单。它标了博物馆、咖啡馆和从车站出发的近路。不过，一位拖大行李箱按图走的访客遇到了一段没标出的台阶。距离很短，但并非人人都好走。'],
    ['A local walking group / began collecting different kinds of route information. Members noted steep slopes, uneven surfaces, benches, and entrances without steps. They checked the details at different times because a parked delivery van could block a path that appeared clear in the morning. They invited feedback from people whose needs differed from their own.', '一个本地步行小组开始搜集不同类型的路线信息。成员记下陡坡、不平地面、长椅和无台阶入口。他们在不同时段核对，因为停放的送货车可能挡住早晨看似畅通的路。他们邀请需求与自己不同的人反馈。'],
    ['Their updated map / used simple symbols and explained what each one meant. It did not claim that every route was suitable for every person. Instead, it gave users more information to make their own choices. A map always selects details; a more useful selection begins by asking whose journey those details are meant to support.', '新版地图用简单符号并解释含义。它没有声称每条路都适合每个人，而是给使用者更多信息，帮助自行选择。地图总要选择细节；更有用的选择，始于问清这些细节要支持谁的出行。']
  ], [['旧地图的问题主要是什么？', ['完全没有地标', '不包含所有城市', '近路没标台阶等障碍信息'], 2, '第一段以行李箱和未标台阶说明“短”与“容易走”并不相同。'], ['为什么在不同时段核对？', ['临时停放的车辆会改变通行情况', '符号每天换意思', '地标位置每天移动'], 0, '第二段用送货车堵路解释静态地图还需考虑时段变化。']]],
  ['看到结果之前｜The Trial That Needed Time', '区分短期表现、长期目标和解释限制。', '试点开始后出现改善，不自动说明改善全由试点造成。看比较时段、其他变化，以及真正想衡量的目标。', 'trial=试点;temporary=临时的;evaluate=评估;outcome=结果;factor=因素;sustain=维持;uncertain=不确定的', [
    ['A company tested / a meeting-free morning each Wednesday. The aim was to give staff a long period for tasks that needed concentration. After the first week, several people said they had finished important work earlier. The manager was pleased, but decided not to announce a permanent policy on the basis of those comments alone.', '一家公司试行每周三上午不开会，目的是给员工一段长时间处理需要专注的任务。第一周后，几个人说更早完成了重要工作。经理很高兴，但决定不只凭这些评论就宣布永久政策。'],
    ['The first week / had also been unusually quiet for customer requests. Some meetings had moved to Thursday rather than disappeared, which might simply shift the pressure. Over the following month, the team recorded completed tasks, overtime, and staff experiences. They also asked colleagues whose work depended on quick discussions whether the arrangement created new delays.', '第一周顾客请求也异常少。有些会议只是移到了星期四，并没有消失，可能只是转移压力。随后一个月，团队记录完成任务、加班和员工感受，也询问工作依赖快速讨论的同事，安排是否带来新延误。'],
    ['The final review / found benefits for some roles and difficulties for others. Instead of keeping or rejecting the rule for everyone, the company allowed teams to adapt it while protecting a shared time for urgent questions. The trial was valuable because it improved the decision, not because it produced a simple success story in its first week.', '最终复盘发现，一些岗位受益，另一些遇到困难。公司没有对所有人统一保留或否决，而是允许团队调整，同时保留共同处理急事的时段。试点有价值，是因为改善了决策，而非第一周就产生一个简单的成功故事。']
  ], [['为什么第一周的好评还不够？', ['所有员工都说无效', '顾客请求少、会议可能仅转移时间', '没有任何任务完成'], 1, '第二段给出其他因素和潜在成本，第一周评论不足以回答长期效果。'], ['公司最后采用什么做法？', ['所有人完全取消沟通', '立刻否决所有安排', '让团队调整并保留急事沟通时间'], 2, '最后一段清楚描述了适应不同岗位的决定。']]],
  ['结业阅读：提出更好的问题｜A Useful Question', '独立连接主旨、证据、条件和推断。', '读完先用一句中文说主旨，再找两条证据。对推断补一句“根据什么”，对未知补一句“还缺什么”。', 'inference=推断;boundary=边界;source=来源;verify=核实;curiosity=好奇心;conclusion=结论;independent=独立的', [
    ['At a community meeting, / a speaker said that a new activity programme had brought neighbours closer together. The room applauded, and the claim sounded reasonable. More than a hundred people had attended the opening day. Yet one listener asked a quiet question: did the attendance number show new relationships, or only a successful invitation?', '社区会议上，一位发言人说新活动计划让邻里更亲近。全场鼓掌，这个说法听起来合理。开幕日有一百多人参加。但一位听众轻声问：到场人数显示了新的关系，还是只说明邀请很成功？'],
    ['The question did not deny / that people had enjoyed the event. It separated the evidence from a broader conclusion. To learn more, organisers could ask whether visitors had met someone new and whether they stayed in touch later. They would also need to hear from people who did not attend, rather than treating the opening-day crowd as the whole neighbourhood.', '这个问题没有否定人们享受活动。它把证据与更宽泛的结论分开。要了解更多，组织者可以问访客是否认识新人，之后是否保持联系；还要听听没来的人，而不能把开幕日人群当作整个社区。'],
    ['This is also a useful habit / when reading. A confident sentence may be supported, partly supported, or still uncertain. Look for who is included, what was measured, and which conditions limit the claim. You do not need to reject everything or understand every unfamiliar word. You need enough patience to follow the meaning, enough curiosity to ask what is missing, and enough evidence to explain your own conclusion.', '阅读时这也是有用习惯。自信的句子可能有充分支持、部分支持，或仍不确定。看看包含了谁、衡量了什么、哪些条件限制结论。你不必否定一切，也不必懂每个生词。需要的是跟住意思的耐心、追问缺失信息的好奇心，以及解释自己结论所需的证据。']
  ], [['开幕日人数直接证明什么？', ['有一百多人到场', '所有人都成为好友', '整个社区关系已改善'], 0, 'attendance 直接反映到场，而新关系和长期联系需要其他证据。'], ['全文鼓励的阅读习惯是什么？', ['只信语气自信的句子', '跟随意思并检查证据与结论的边界', '遇到生词就停止阅读'], 1, '末段将活动例子推广为阅读方法：检查范围、测量内容和条件。']]]
];

export const lessons = course.map((entry, i) => makeLesson(i + 1, ...entry));

// Short first steps before the connected passage. Each is an independently complete sentence.
lessons[0].sentences = [
  { en: 'I am Lin.', zh: '我是林。', chunks: ['I', 'am Lin.'] },
  { en: 'You are my friend.', zh: '你是我的朋友。', chunks: ['You', 'are my friend.'] },
  { en: 'She is May.', zh: '她是梅。', chunks: ['She', 'is May.'] }
];
lessons[1].sentences = [
  { en: 'This is my desk.', zh: '这是我的书桌。', chunks: ['This', 'is my desk.'] },
  { en: 'The book is red.', zh: '这本书是红色的。', chunks: ['The book', 'is red.'] },
  { en: 'The pen is blue.', zh: '这支钢笔是蓝色的。', chunks: ['The pen', 'is blue.'] }
];
lessons[2].sentences = [
  { en: 'Two cats are here.', zh: '两只猫在这里。', chunks: ['Two cats', 'are here.'] },
  { en: 'The black cat is big.', zh: '黑猫很大。', chunks: ['The black cat', 'is big.'] },
  { en: 'They are good friends.', zh: '它们是好朋友。', chunks: ['They', 'are good friends.'] }
];

// Supplemental lookup entries cover function words and every word form in lessons 1–10.
// They are not extra required vocabulary cards; context may give a word another meaning later.
export const earlyGlossary = {
  a: '一个；一位（泛指）', an: '一个；一位（元音开头的读音前）', the: '这／那（指已知的人或物）',
  am: '是（和 I 搭配）', is: '是；处于某种状态（单数）', are: '是；处于某种状态（you 或复数）',
  and: '和；并且', but: '但是', all: '全部；都', both: '两个都',
  by: '在……旁边；通过', for: '给；为了', to: '到；用于动词前', with: '和……一起；带有',
  we: '我们', it: '它；这件事', her: '她的；她（动作对象）', hers: '她的东西', him: '他（动作对象）',
  your: '你的；你们的', there: '那里；there is/are 连起来表示“有”',
  card: '卡片', good: '好的；友好的', little: '小的', meet: '见到；认识', together: '一起',
  bags: '包（bag 的复数）', bananas: '香蕉（banana 的复数）', cats: '猫（cat 的复数）',
  flowers: '花（flower 的复数）', friends: '朋友（friend 的复数）', windows: '窗户（window 的复数）',
  lin: '林（人名）', may: '梅（此处为人名；也可表示五月或“也许”）',
  jo: '乔（人名）', pip: '皮普（此处为小狗的名字）', its: '它的',
  can: '能；可以', do: '做；也用于构成疑问和否定', does: 'do 的第三人称单数形式',
  has: '有（have 的第三人称单数）', have: '有；也用于表示完成',
  at: '在某处；在某个时间', of: '……的', from: '从；来自', as: '作为；当……时',
  his: '他的', their: '他们的；她们的；它们的', me: '我（动作对象）', us: '我们（动作对象）',
  them: '他们；它们（动作对象）', these: '这些', those: '那些', that: '那个；引出后面的说明',
  yes: '是的', no: '不；没有', or: '或者', if: '如果；是否', so: '所以；那么',
  some: '一些', any: '任何；一些（疑问或否定时）', into: '到……里面',
  was: '过去是／处于（单数）', were: '过去是／处于（复数）', be: '是；成为',
  been: 'be 的过去分词，用于说已经发生或持续的状态', had: '过去有；也可帮助表示更早完成',
  will: '将会', would: '会；愿意；也可表达假设', should: '应该', could: '能够；可以（过去或较委婉）',
  cannot: '不能；不可以', about: '关于；大约', before: '在……之前', after: '在……之后',
  up: '向上；也和其他词搭配', out: '向外；在外面', only: '只有；仅仅', more: '更多',
  one: '一；一个；也可替代前面出现过的同类东西', other: '其他的', another: '另一个',
  each: '每一个', also: '也', still: '仍然', again: '再一次', even: '甚至',
  many: '许多（常修饰可数名词）', much: '许多；程度很大', few: '不多的几个',
  very: '很；非常', too: '也；太', just: '只是；刚刚', well: '好；顺利地',
  people: '人们', things: '东西；事情（thing 的复数）', something: '某个东西；某件事',
  nothing: '没有什么', everything: '所有东西；一切', anything: '任何东西；任何事',
  'don’t': '不（do not）', "don't": '不（do not）', 'doesn’t': '不（does not）', "doesn't": '不（does not）',
  'isn’t': '不是（is not）', "isn't": '不是（is not）', 'can’t': '不能（cannot）', "can't": '不能（cannot）'
};
