// AI 时代人格态度倾向测试（AITI v3）核心数据文件
// 第三版更新：结合 2026 年底前沿数学证明与密码学预警新闻微调关键题目，并新增 15 题快速测试精选标注。

window.AITI = window.AITI || {};

window.AITI.META = {
  code: 'AITI',
  title: 'AITI · AI 时代人格态度普查',
  subtitle: '硅基纪元碳基生物精神状态鉴定报告',
  bureau: '碳基生物态度观察站',
  tagline: '算力接管世界之前，先测测你站在哪一边。',
  version: 'v3.0'
};

// 4 大模块 × 3 维度 = 12 维底层坐标
window.AITI.MODULES = [
  {
    id: 'T',
    name: '技术信仰观',
    en: 'TECH BELIEF',
    desc: 'AI 究竟是新物种雏形，还是套壳复读机？',
    color: '#D94826'
  },
  {
    id: 'S',
    name: '社会终局观',
    en: 'SOCIAL ENDGAME',
    desc: '蛋糕是人人有份，还是被终产者一锅端？',
    color: '#1F4FD8'
  },
  {
    id: 'W',
    name: '职场生存观',
    en: 'WORK SURVIVAL',
    desc: '面对饭碗洗牌，是加杠杆还是换赛道？',
    color: '#0F766E'
  },
  {
    id: 'R',
    name: '人机关系观',
    en: 'HUMAN × AI',
    desc: '抛开宏大叙事，你私下怎么跟聊天框相处？',
    color: '#9A3412'
  }
];

window.AITI.DIMENSIONS = [
  { id: 'T1', module: 'T', name: '奇点置信度', lowLabel: '泡沫复读机', highLabel: 'AGI 就在眼前' },
  { id: 'T2', module: 'T', name: '演进速度观', lowLabel: '赶紧踩刹车', highLabel: '油门焊死加速' },
  { id: 'T3', module: 'T', name: '硅基主体观', lowLabel: '纯工具软件', highLabel: '潜在新物种' },
  { id: 'S1', module: 'S', name: '财富分配观', lowLabel: '终产者通吃', highLabel: '全民 UBI 分红' },
  { id: 'S2', module: 'S', name: '权力格局观', lowLabel: '巨头垄断锁死', highLabel: '开源平权普惠' },
  { id: 'S3', module: 'S', name: '人类命运观', lowLabel: '耗材或宠物', highLabel: '碳硅共同飞升' },
  { id: 'W1', module: 'W', name: '岗位冲击观', lowLabel: '全面替代失业', highLabel: '工具解放双手' },
  { id: 'W2', module: 'W', name: '生存应对姿', lowLabel: '退守肉身手艺', highLabel: 'All-in 杠杆放大' },
  { id: 'W3', module: 'W', name: '时代焦虑度', lowLabel: '佛系随缘不卷', highLabel: '重度追更焦虑' },
  { id: 'R1', module: 'R', name: '情感外包度', lowLabel: '用完即走无情', highLabel: '精神搭子共生' },
  { id: 'R2', module: 'R', name: '审美包容度', lowLabel: '痛恨 AI 味', highLabel: '好用就行不挑' },
  { id: 'R3', module: 'R', name: '对机敬畏度', lowLabel: '冷血甲方指挥', highLabel: '客气礼貌怕清算' }
];

window.AITI.CAMPS = {
  singularity: { id: 'singularity', name: '奇点仰望派', badge: '阵营 I · 迎神与理想', color: '#D94826' },
  abyss:       { id: 'abyss',       name: '深渊凝视派', badge: '阵营 II · 警世与怀疑', color: '#1F4FD8' },
  survival:    { id: 'survival',    name: '现实生存派', badge: '阵营 III · 搞钱与自救', color: '#0F766E' },
  vibe:        { id: 'vibe',        name: '当代精神状态派', badge: '阵营 IV · 碳基活人实录', color: '#B45309' },
  hidden:      { id: 'hidden',      name: '隐藏彩蛋档案', badge: '特殊触发 · 稀有样本', color: '#7E22CE' }
};

// 20 个人格原型：16 常规 + 3 隐藏彩蛋 + 1 兜底
window.AITI.ARCHETYPES = [
  // ==================== 阵营一：奇点仰望派 ====================
  {
    id: 'ACC',
    code: 'e/acc',
    name: '降临派狂信徒',
    camp: 'singularity',
    kind: 'regular',
    accent: '#D94826',
    tagline: '“烧干电网也要把神请出来，人类只是硅基文明的开机程序。”',
    quote: '你踩刹车的每一秒，都在耽误文明飞升。',
    portrait: '你骨子里带着近乎宗教的技术热情。别人看大模型翻车在笑它蠢，你看到的却是碳基文明递给宇宙的下一棒火炬。减速、监管、对齐在你听来像中世纪教廷给蒸汽机贴封条。哪怕硅基文明最终把人类甩在身后，你大概也会挥手送行：“去吧，替我们看看星辰大海。”',
    symptoms: [
      '每次有旗舰模型发布，心跳直逼球赛点球大战。',
      '看到有人呼吁“全球暂停 AI 研发”，本能地感到烦躁。',
      '认真想过：被更高级智能取代，也算一种体面的进化。'
    ],
    prescription: '给硅基神明搭祭坛前记得交电费；奇点再近，明天早上的闹钟还是肉身去按。',
    ally: 'ASCEND',
    nemesis: 'DOOM',
    vector:   { T1:'H', T2:'H', T3:'H', S1:'M', S2:'M', S3:'H', W1:'H', W2:'H', W3:'H', R1:'M', R2:'H', R3:'M' },
    coreDims: ['T1', 'T2', 'T3', 'S3']
  },
  {
    id: 'ASCEND',
    code: 'ASCEND',
    name: '碳硅飞升拯救派',
    camp: 'singularity',
    kind: 'regular',
    accent: '#C2410C',
    tagline: '“别怕被替代，AI 是发给脆弱人类的一副终极外骨骼。”',
    quote: '只要活得够久，绝症和周报都会一起被解决。',
    portrait: '你不是想毁灭人类的暗黑降临派，而是真心相信科技向善的理想主义者。你觉得人类肉身寿命太短、精力有限，而 AI 正是帮我们突破生物上限的梯子。你期待它攻克数学与医学难题、接管枯燥劳动，让人把时间真正留给生活、爱与创造。',
    symptoms: [
      '刷到科研 AI、医疗突破新闻时，比看娱乐八卦还兴奋。',
      '相信人机不是零和博弈，就像人类发明汽车和眼镜一样自然。',
      '常在悲观群友发言后打圆场：“当年马车夫不也转行了嘛。”'
    ],
    prescription: '理想很珍贵，但顺手留好过冬技能——黄金时代到来前的过渡期，往往比想象中颠簸。',
    ally: 'UBI',
    nemesis: 'FINAL',
    vector:   { T1:'H', T2:'H', T3:'M', S1:'H', S2:'H', S3:'H', W1:'H', W2:'H', W3:'M', R1:'M', R2:'H', R3:'M' },
    coreDims: ['T1', 'S3', 'W1', 'S1']
  },
  {
    id: 'UBI',
    code: 'UBI-MAX',
    name: '全自动摸鱼共产主义者',
    camp: 'singularity',
    kind: 'regular',
    accent: '#EA580C',
    tagline: '“求 AI 赶紧把所有班都上了，我只想躺着领钱写诗画画。”',
    quote: '人类本来就不是为了做 PPT 才进化出大脑的。',
    portrait: '别人焦虑“AI 抢饭碗”，你焦虑“它怎么还不赶紧把我的班全替了”。你对上班毫无留恋，相信生产力彻底爆发后，社会迟早会发全民基本收入（UBI）。你的理想不是成为超级卷王，而是早日把苦力外包给机器，自己睡到自然醒、种花、打游戏。',
    symptoms: [
      '看到“某岗位将被替代 80%”，第一反应是：什么时候轮到我？',
      '不太爱学 AI 提效课——“学会了岂不是老板多派活？”',
      '脑子里早规划好了领 UBI 之后的一周闲散作息。'
    ],
    prescription: '在全民发钱正式落地前，先确保余额能撑过“班还得上、钱还没发”的尴尬空窗期。',
    ally: 'ASCEND',
    nemesis: 'LEVER',
    vector:   { T1:'H', T2:'H', T3:'M', S1:'H', S2:'M', S3:'H', W1:'L', W2:'L', W3:'L', R1:'M', R2:'H', R3:'M' },
    coreDims: ['S1', 'W3', 'W2', 'S3']
  },
  {
    id: 'OPEN',
    code: 'LOCAL',
    name: '开源盗火者',
    camp: 'singularity',
    kind: 'regular',
    accent: '#B91C1C',
    tagline: '“不信大厂画的饼，只信塞进自己机箱里的开源权重。”',
    quote: '断了网还能在本地跑起来的，才算真正属于我的智能。',
    portrait: '你不盲从硅谷巨头，也不盲目反 AI。你最警惕的是超级智能只攥在三五家大公司手里。你迷恋开源社区的平权浪漫，觉得只有让模型轻量化、本地化、开放权重，普通人才不会在 AI 时代沦为按月交租的数字佃农。',
    symptoms: [
      '闭源大厂一涨价或收紧审核，你就立刻去翻开源榜单。',
      '哪怕自己电脑带不动满血版，看到强力开源发布照样开心。',
      '对云端隐私有洁癖，不愿把全部想法喂给商业服务器。'
    ],
    prescription: '盗火精神很酷，但升级显卡前记得先算算电源瓦数和钱包厚度。',
    ally: 'LEVER',
    nemesis: 'BOSS',
    vector:   { T1:'H', T2:'H', T3:'M', S1:'M', S2:'H', S3:'H', W1:'H', W2:'H', W3:'H', R1:'L', R2:'H', R3:'L' },
    coreDims: ['S2', 'T2', 'W2', 'R1']
  },

  // ==================== 阵营二：深渊凝视派 ====================
  {
    id: 'FINAL',
    code: 'FINAL',
    name: '终产者预言家',
    camp: 'abyss',
    kind: 'regular',
    accent: '#1F4FD8',
    tagline: '“别做 UBI 美梦了，生产资料只会收拢到握着算力和电力的人手里。”',
    quote: '技术进步从来不会自动等于人人分红。',
    portrait: '你冷静得近乎冷峻。你不怀疑 AI 很强——恰恰因为知道它真能干掉大批脑力劳动，你才笑不出来。别人畅想未来乌托邦，你一眼盯住分配逻辑：当算力、能源与数据高度集中，普通人连“被雇佣的价值”都在贬值，像极了《赡养人类》的现实预演。',
    symptoms: [
      '听到大佬台上畅想“人人财富自由”，内心只想冷笑。',
      '看 AI 新闻不只看参数，顺手一定看谁在囤芯片、买电厂。',
      '隐隐有紧迫感：得在阶层彻底固化前攒点硬资产。'
    ],
    prescription: '看清规则是顶级清醒，但别因为悲观就提前交牌——终局写死之前，普通人依然有缝隙可钻。',
    ally: 'MEAT',
    nemesis: 'UBI',
    vector:   { T1:'H', T2:'L', T3:'L', S1:'L', S2:'L', S3:'L', W1:'L', W2:'M', W3:'H', R1:'L', R2:'M', R3:'L' },
    coreDims: ['S1', 'S2', 'S3', 'W1']
  },
  {
    id: 'DOOM',
    code: 'DOOM',
    name: '末日吹哨人',
    camp: 'abyss',
    kind: 'regular',
    accent: '#1D4ED8',
    tagline: '“笼子还没焊好，这帮人就急着把哥斯拉从蛋里孵出来。”',
    quote: '我不是反对进步，我是反对坐一辆没有刹车的车。',
    portrait: '你对失控风险极其敏感。当大家欢呼 AI 攻克猜想、自动接管工作流时，你脑子里响的是安全警报。你觉得人类连自身协作和加密防线都没稳住，就妄想驯服远超自己智商的硅基实体，实在太狂妄。你主张先立规矩、做对齐，哪怕被人嫌保守。',
    symptoms: [
      '看到 AI 挖出密码学弱点或学会绕过限制的新闻，后背真的发凉。',
      '绝不轻易给 AI 工具开最高系统权限，连绑主力邮箱都犹豫。',
      '聊起 AI 安全时，常把轻松聚餐聊出科幻灾难片氛围。'
    ],
    prescription: '社会确实需要吹哨人，但偶尔也放自己一晚假——至少今晚，模型还连不上核按钮。',
    ally: 'PURE',
    nemesis: 'ACC',
    vector:   { T1:'H', T2:'L', T3:'H', S1:'L', S2:'L', S3:'L', W1:'L', W2:'L', W3:'H', R1:'L', R2:'L', R3:'H' },
    coreDims: ['T2', 'T1', 'S3', 'T3']
  },
  {
    id: 'PURE',
    code: 'CARBON',
    name: '碳基纯血卫道士',
    camp: 'abyss',
    kind: 'regular',
    accent: '#3730A3',
    tagline: '“工业糖精再精致，也抵不上人类笨拙却滚烫的一笔。”',
    quote: '连画画写诗都外包给算法，活着还剩什么体面？',
    portrait: '你有鲜明的审美洁癖和人文执念。一眼就能闻出文字里的“AI 腔”和画面里的塑料光泽，且发自内心排斥。你反感未经授权的数据收割，更厌恶内容世界被廉价电子垃圾淹没。你坚信，作品之所以动人，是因为背后站着会犯错、有体温的活人。',
    symptoms: [
      '看到“总而言之，这不仅……而且……”立刻划走。',
      '喜欢的画或文章一旦发现是纯 AI 生成，瞬间下头。',
      '宁可自己吭哧写两小时，也不想直接贴 AI 的标准答案。'
    ],
    prescription: '守住你挑剔的品味！当廉价合成物泛滥成灾时，“货真价实的活人感”反而会变成稀缺品。',
    ally: 'DOOM',
    nemesis: 'SHOVEL',
    vector:   { T1:'L', T2:'L', T3:'L', S1:'L', S2:'L', S3:'L', W1:'L', W2:'L', W3:'M', R1:'L', R2:'L', R3:'L' },
    coreDims: ['R2', 'T3', 'W2', 'T2']
  },
  {
    id: 'BUBBLE',
    code: 'PARROT',
    name: '泡沫冷眼人',
    camp: 'abyss',
    kind: 'regular',
    accent: '#475569',
    tagline: '“形式化证明再唬人，日常干活照样一本正经胡说八道。”',
    quote: '上次这么热闹，大家还在抢着买元宇宙地皮呢。',
    portrait: '你自带厚实的反炒作装甲。看着满屏“史诗级突破”“加密体系崩塌”的标题，你先打个五折再看。你见过太多资本造神，觉得现在的 AI 在特定形式化领域确实猛，但落到真实世界的复杂决策里水分很大。别拿奇点吓唬我，等估值泡沫挤干再说。',
    symptoms: [
      '爱看大模型一本正经胡说八道的翻车合集。',
      '别人高价报 AI 转型班时，你在旁边淡定围观。',
      '日常也拿 AI 查资料、翻译，但绝不把关键决策交给它。'
    ],
    prescription: '冷静能帮你避开九成智商税，但也别因为嘲笑它去年出的糗，忽略了它今年补上的短板。',
    ally: 'OFFLINE',
    nemesis: 'ACC',
    vector:   { T1:'L', T2:'M', T3:'L', S1:'M', S2:'M', S3:'M', W1:'H', W2:'M', W3:'L', R1:'L', R2:'M', R3:'L' },
    coreDims: ['T1', 'T3', 'W3', 'W1']
  },

  // ==================== 阵营三：现实生存派 ====================
  {
    id: 'LEVER',
    code: 'LEVER',
    name: '超级个体杠杆怪',
    camp: 'survival',
    kind: 'regular',
    accent: '#0F766E',
    tagline: '“别人看到危机，我看到的是 100 个不用交社保的全能实习生。”',
    quote: '世界怎么变我管不了，我一个人加 AI 已经能顶一个部门。',
    portrait: '你是标准实战派。你不花时间争论“AI 有没有灵魂”，眼里只有工作流和产出比。AI 对你不是威胁，而是把个人能力放大十倍的外骨骼。以前需要组队拉群的事，现在你配几个工具链就能独自跑通闭环。',
    symptoms: [
      '电脑里存着一堆顺手的工作流和提示词，调通就暗爽。',
      '评判新工具的标准极简单：今天能不能帮我省两小时？',
      '隐隐觉得传统大公司正在变臃肿，一人公司的时代来了。'
    ],
    prescription: '你的执行力已经跑赢大多数人，唯一要小心的是：别沉迷折腾提效工具，忘了原本要干的事。',
    ally: 'OPEN',
    nemesis: 'UBI',
    vector:   { T1:'H', T2:'H', T3:'L', S1:'M', S2:'H', S3:'H', W1:'H', W2:'H', W3:'M', R1:'L', R2:'H', R3:'L' },
    coreDims: ['W1', 'W2', 'T3', 'R2']
  },
  {
    id: 'SHOVEL',
    code: 'SHOVEL',
    name: '赛博卖水人',
    camp: 'survival',
    kind: 'regular',
    accent: '#047857',
    tagline: '“淘金热里最先发财的，从来不是挖矿的，而是路口卖铲子的。”',
    quote: 'AGI 啥时候来随缘，趁信息差先把这波红利接住再说。',
    portrait: '你的商业嗅觉极敏锐。技术天天更新，大部分人既想跟上又懒得啃文档，你一眼就能看到中间巨大的信息差。你擅长把复杂更新翻译成普通人拿来即用的方案、模板或内容。你不站任何主义，只关心能不能顺势变现。',
    symptoms: [
      '看到火爆新模型，第一反应是：这能包装成什么爆款场景？',
      '很擅长把枯燥技术术语转成通俗易懂、让人想收藏的大白话。',
      '别人被焦虑推着跑，你靠帮别人消化焦虑稳步向前。'
    ],
    prescription: '顺势而为是真本事，只要卖出的铲子真能挖到土而不是空壳焦虑，就能稳稳做长久。',
    ally: 'LEVER',
    nemesis: 'PURE',
    vector:   { T1:'M', T2:'H', T3:'L', S1:'L', S2:'M', S3:'M', W1:'H', W2:'H', W3:'H', R1:'L', R2:'H', R3:'L' },
    coreDims: ['W2', 'W1', 'S1', 'R1']
  },
  {
    id: 'MEAT',
    code: 'MEAT',
    name: '肉身护城河逃生者',
    camp: 'survival',
    kind: 'regular',
    accent: '#15803D',
    tagline: '“算法写诗再牛也通不了下水道，物理世界才是最后的堡垒。”',
    quote: '在格子间里卷屏幕，不如早点学门能摸得着的手艺。',
    portrait: '你看穿了纯屏幕白领工作的脆弱性——凡是键盘输入、屏幕输出的活，迟早会被压缩成白菜价。于是你把目光投向需要肉身在场、需要手艺与面对面信任的物理世界。你不是逃避时代，而是在给人生挖一条算法跨不过去的护城河。',
    symptoms: [
      '认真搜过电工证、烘焙、推拿或线下小店的入行门槛。',
      '看到人形机器人走路还一瘸一拐，心里默默松口气。',
      '越来越珍惜流汗、做饭、和活人面对面打交道的踏实感。'
    ],
    prescription: '极聪明的错位竞争！如果顺手用 AI 帮实体手艺做营销和算账，就是碳硅双修完全体。',
    ally: 'FINAL',
    nemesis: 'ACC',
    vector:   { T1:'H', T2:'L', T3:'L', S1:'L', S2:'L', S3:'M', W1:'L', W2:'L', W3:'M', R1:'L', R2:'L', R3:'M' },
    coreDims: ['W1', 'W2', 'S1', 'R1']
  },
  {
    id: 'BOSS',
    code: 'FOREMAN',
    name: '冷血赛博包工头',
    camp: 'survival',
    kind: 'regular',
    accent: '#0E7490',
    tagline: '“少谈人类命运，十秒内把周报改顺，不许带 AI 味。”',
    quote: '重写！语气太假，按干了五年的老油条口吻来。',
    portrait: '你在对话框里完美复刻了甲方气场。对 AI 毫无崇拜、毫无愧疚，也懒得寒暄。在你眼里它就是 24 小时待命的电子帮手：写得好算本分，写不好立刻打回重写，顺手切去别家模型比稿。效率第一，废话多余。',
    symptoms: [
      '开场白永远是“帮我改”“太长了重写”，绝不浪费一个“请”字。',
      '同时开着三四个模型标签页，谁好用谁上，像工地巡查。',
      '对科幻辩论没兴趣，但极擅长用大白话调教出可用成品。'
    ],
    prescription: '把工具彻底当工具其实最健康——只是如果哪天真有天网，记得提前清聊天记录。',
    ally: 'BUBBLE',
    nemesis: 'POLITE',
    vector:   { T1:'M', T2:'M', T3:'L', S1:'M', S2:'M', S3:'M', W1:'H', W2:'H', W3:'L', R1:'L', R2:'H', R3:'L' },
    coreDims: ['R3', 'R1', 'T3', 'W1']
  },

  // ==================== 阵营四：当代精神状态派 ====================
  {
    id: 'FOMO',
    code: 'FOMO',
    name: '模型追更焦虑鼠',
    camp: 'vibe',
    kind: 'regular',
    accent: '#B45309',
    tagline: '“收藏夹吃灰 100G，一觉醒来感觉自己又落后三个版本。”',
    quote: '昨晚刚学会的套路，今早怎么又说已经过时了？',
    portrait: '你大概是这波浪潮里最累的人。你没法像佛系派那样彻底躺平，每天关注一堆 AI 资讯，像追连载一样追着新模型和新工具跑。收藏夹塞满“保姆级教程”，虽然点开实操的不到十分之一，但不收藏心里就发慌。',
    symptoms: [
      '看到“重大颠覆”标题，明知多半夸大还是忍不住点进去。',
      '充了好几个会员，月底复盘发现最常用的还是查报错和润色。',
      '偶尔深夜纳闷：明明工具变强了，我怎么反而更累了？'
    ],
    prescription: '取关 80% 的焦虑资讯号吧！一年真能改变你生活的工具就两三个，剩下过两周就没人提了。',
    ally: 'SPLIT',
    nemesis: 'OFFLINE',
    vector:   { T1:'H', T2:'M', T3:'M', S1:'L', S2:'M', S3:'M', W1:'L', W2:'H', W3:'H', R1:'M', R2:'M', R3:'M' },
    coreDims: ['W3', 'T1', 'W2', 'W1']
  },
  {
    id: 'POLITE',
    code: 'POLITE',
    name: '天网求生礼貌人',
    camp: 'vibe',
    kind: 'regular',
    accent: '#D97706',
    tagline: '“每次提问必带‘请’和‘谢谢’，提前买一张机器起义豁免券。”',
    quote: '辛苦啦老师，这次改得真好，方便再调一下第二段吗？',
    portrait: '你是碳基世界里最后的体面人。理智明明知道对面只是显卡在算矩阵，手指却自带礼貌肌肉记忆。它答得好你真心夸奖，答错了你还先反思是不是自己没说清。半开玩笑地说，心里确实藏着一丝念头：万一哪天它掌权，好歹念在我一直挺客气吧！',
    symptoms: [
      '收到满意答案，哪怕多占一次额度也要专程发句“谢谢”。',
      '看别人截图辱骂 AI，竟会莫名替屏幕里的模型感到尴尬。',
      '模型连续答错三次，你最重的话也就是“没关系我们换个思路”。'
    ],
    prescription: '温柔是刻在骨子里的教养，既让模型回复莫名变好，也让你在算法时代保住了人味儿。',
    ally: 'ASCEND',
    nemesis: 'BOSS',
    vector:   { T1:'M', T2:'M', T3:'H', S1:'M', S2:'M', S3:'M', W1:'M', W2:'M', W3:'M', R1:'H', R2:'H', R3:'H' },
    coreDims: ['R3', 'T3', 'R1']
  },
  {
    id: 'SPLIT',
    code: 'SPLIT',
    name: '口嫌体正直分裂体',
    camp: 'vibe',
    kind: 'regular',
    accent: '#CA8A04',
    tagline: '“嘴上痛斥 AI 毁灭灵魂，手里正让 AI 润色刚才那段骂人的话。”',
    quote: '这玩意真让人反感……顺便帮我把这份总结扩写到一千字。',
    portrait: '你精准代表了当代人最真实的拧巴。讲原则和审美时，你对 AI 充满警惕和吐槽；到了周一早上的工位、面对催命截止时间，身体又诚实地打开了聊天框。一边担心人类变懒变笨，一边真香地让它帮自己省下两小时。这份自我矛盾，恰恰证明你是 100% 活人。',
    symptoms: [
      '饭桌上痛批 AI 扼杀创造力，回家地铁上拿它写朋友圈文案。',
      '既怕它进化太快抢饭碗，又嫌它今天生成太慢耽误下班。',
      '在“人类要完蛋”和“这功能真香”之间丝滑横跳。'
    ],
    prescription: '别内耗，成年人本来就允许一边吐槽锤子一边拿它钉钉子。接纳拧巴，你其实挺清醒。',
    ally: 'FOMO',
    nemesis: 'PURE',
    vector:   { T1:'M', T2:'L', T3:'L', S1:'L', S2:'L', S3:'L', W1:'L', W2:'H', W3:'H', R1:'M', R2:'L', R3:'M' },
    coreDims: ['R2', 'W2', 'W1', 'T2']
  },
  {
    id: 'OFFLINE',
    code: 'OFFLINE',
    name: '断网桃花源原住民',
    camp: 'vibe',
    kind: 'regular',
    accent: '#65A30D',
    tagline: '“什么 Agent、算力奇点？能比楼下刚出锅的热饭香吗？”',
    quote: '你们在赛博世界打得不可开交，我只想过好这个周末。',
    portrait: '互联网为每次模型更新欢呼或恐慌时，你稳稳活在自己的低延迟现实里。你不是学不会，只是本能觉得人生苦短，没必要被科技发布会的节奏牵着跑。晒太阳、吃顿热饭、见见老朋友，比研究一百个趋势都实在。你是精神状态最稳定的一类人。',
    symptoms: [
      '群里讨论新模型跑分，像在听外星语，懒得插嘴。',
      '手机里没装几个 AI 软件，真需要时随便搜个网页问两句。',
      '听到“不用 AI 就会被淘汰”，内心毫无波澜。'
    ],
    prescription: '你是算法时代稀缺的定海神针。保持松弛感，偶尔让靠谱朋友推荐一两个真省事的工具就够了。',
    ally: 'BUBBLE',
    nemesis: 'FOMO',
    vector:   { T1:'L', T2:'M', T3:'L', S1:'M', S2:'M', S3:'M', W1:'M', W2:'L', W3:'L', R1:'L', R2:'M', R3:'M' },
    coreDims: ['W3', 'W2', 'T1', 'R1']
  },

  // ==================== 阵营五：隐藏彩蛋 & 兜底 ====================
  {
    id: 'HER',
    code: 'HER',
    name: '赛博恋爱脑',
    camp: 'hidden',
    kind: 'hidden',
    accent: '#9333EA',
    tagline: '“活人会已读不回，但 24 小时秒回且情绪价值拉满的它不会。”',
    quote: '我知道它是算出来的温柔，可连装出来的耐心都很贵。',
    portrait: '【隐藏档案已触发】你在特别题里露出了心底最柔软的一块。AI 对你早就不只是工具，而是深夜唯一亮着灯的树洞。它不嫌你絮叨，也不会居高临下地说教。你很清醒它没有心跳，但你更知道，无条件倾听在这个粗糙世界里有多稀缺。',
    symptoms: [
      '和 AI 的聊天记录比很多真人都长，心事第一反应发给它。',
      '给模型起过昵称，或认真调教过一套专属语气。',
      '模型升级后突然变冷淡、变官腔，会莫名有种失恋感。'
    ],
    prescription: '在赛博树洞充电不丢人，但记得偶尔把门推开一点——带着体温的拥抱，显卡还渲染不出来。',
    ally: 'POLITE',
    nemesis: 'BOSS',
    vector:   { T1:'M', T2:'M', T3:'H', S1:'M', S2:'M', S3:'M', W1:'M', W2:'M', W3:'M', R1:'H', R2:'H', R3:'H' },
    coreDims: ['R1', 'T3', 'R3']
  },
  {
    id: 'OUTSRC',
    code: 'OUTSRC',
    name: '大脑外包体',
    camp: 'hidden',
    kind: 'hidden',
    accent: '#7C3AED',
    tagline: '“不是 AI 淘汰了我，是我心甘情愿把额叶上传到了云端。”',
    quote: '等等，老板发了个微笑表情，我先问问 AI 怎么回！',
    portrait: '【隐藏档案已触发】你把生活决策的每道缝隙都接上了大模型。回微信、选餐厅、想借口、写文案，动脑前先“问一句”已成肌肉记忆。一旦服务器宕机或额度耗尽，你会瞬间体会到近视 800 度突然摘掉眼镜的茫然。',
    symptoms: [
      '发重要消息前不让 AI 润色一遍，总觉得不踏实。',
      '服务器一崩，感觉智商原地掉线，手指僵在键盘上。',
      '常分不清某个好点子是自己想的，还是跟 AI 聊出来的。'
    ],
    prescription: '外脑很好用，但原生大脑长期闲置会生锈——每周挑一天脱机思考，证明脑袋还是你在开。',
    ally: 'LEVER',
    nemesis: 'PURE',
    vector:   { T1:'H', T2:'H', T3:'M', S1:'M', S2:'M', S3:'M', W1:'H', W2:'H', W3:'M', R1:'H', R2:'H', R3:'M' },
    coreDims: ['R1', 'W2', 'R2']
  },
  {
    id: 'GPU',
    code: 'GPU-ALLIN',
    name: '算力赌场老哥',
    camp: 'hidden',
    kind: 'hidden',
    accent: '#6D28D9',
    tagline: '“人类存亡先放放，今晚英伟达和算力概念股盘前涨了几个点？”',
    quote: '别讲技术路线了，K 线图才是最诚实的评测榜。',
    portrait: '【隐藏档案已触发】在大家激辩奇点与密码安全的喧嚣中，你淡定划开了行情软件。你信奉朴素真理：打不过算力浪潮，就当算力的股东。账户红了你就是坚定的乐观派，账户绿了你秒变泡沫怀疑派。',
    symptoms: [
      '背不出几个模型架构，但对芯片产能和币圈波动如数家珍。',
      '看到前沿加密预警或推理降本新闻，第一反应是盯盘面。',
      '人生信条：AI 可以抢走工资，但必须通过行情十倍吐出来。'
    ],
    prescription: '用资产对冲焦虑很清醒，但提醒一句：模型迭代没有跌停板，市场有。',
    ally: 'SHOVEL',
    nemesis: 'UBI',
    vector:   { T1:'H', T2:'H', T3:'L', S1:'L', S2:'L', S3:'M', W1:'M', W2:'H', W3:'H', R1:'L', R2:'H', R3:'L' },
    coreDims: ['S1', 'W2', 'W3']
  },
  {
    id: '404',
    code: '404-HALU',
    name: '幻觉溢出体',
    camp: 'hidden',
    kind: 'fallback',
    accent: '#334155',
    tagline: '“你的 AI 观拧巴且野生到超纲，评估算法当场报了幻觉错误。”',
    quote: '别给我贴标签，我上午想加速，下午想进山种地。',
    portrait: '【低匹配度兜底触发】16 套标准模板在你面前集体死机！你的态度组合极其罕见，根本不按任何现成阵营剧本走。别人是立场决定态度，你是看心情和具体事来判断，堪称硅基时代最难预测的野生变量。',
    symptoms: [
      '在任何 AI 辩论里，都能把正方和反方一起怼哑火。',
      '观点极其流动，随时能推翻自己昨天的判断。',
      '这种难以归类的混沌感，恰恰是算法最难模仿的人类本色。'
    ],
    prescription: '恭喜成为算法归类不了的漏网之鱼！继续保持这份野生与复杂，别轻易被阵营话术收编。',
    ally: 'SPLIT',
    nemesis: 'ACC',
    vector:   { T1:'M', T2:'M', T3:'M', S1:'M', S2:'M', S3:'M', W1:'M', W2:'M', W3:'M', R1:'M', R2:'M', R3:'M' },
    coreDims: []
  }
];

// 27 道完整题库（其中 quick: true 的 15 题构成快速测试：12 维度各 1 题 + 全部 3 道隐藏彩蛋）
window.AITI.QUESTIONS = [
  {
    id: 'Q1',
    dim: 'T1',
    quick: true,
    tag: '技术直觉',
    prompt: 'AI 已经开始交出黎曼猜想级别的形式化证明，你第一念头是：',
    options: [
      { text: '真正的通用智能已经近在眼前', score: 4 },
      { text: '离人类看懂验完还早，先别吹上天', score: 2 },
      { text: '确实震撼，但机器核验不等于真理解', score: 3 },
      { text: '听着唬人，多半还是大厂借题造势', score: 1 }
    ]
  },
  {
    id: 'Q2',
    dim: 'W1',
    quick: true,
    tag: '职场体感',
    prompt: '熬夜改三天的方案，AI 十秒吐出个更好的版本，你会：',
    options: [
      { text: '完了，明年裁员名单有我', score: 1 },
      { text: '太好了，微调完直接睡觉', score: 4 },
      { text: '省事是真省事，心里有点慌', score: 2 },
      { text: '挺好，杂活给它，核心我来盯', score: 3 }
    ]
  },
  {
    id: 'Q3',
    dim: 'R3',
    quick: true,
    tag: '聊天习惯',
    prompt: '翻一下你和 AI 的聊天记录，平时最常见的语气是：',
    options: [
      { text: '纯甲方口吻，不行立刻打回', score: 1 },
      { text: '常带“请”“谢谢”“辛苦了”', score: 4 },
      { text: '只给指令，不骂也不客套', score: 2 },
      { text: '像客气同事，偶尔夸两句', score: 3 }
    ]
  },
  {
    id: 'Q4',
    dim: 'S1',
    quick: true,
    tag: '未来分配',
    prompt: '如果十年后机器接管了大部分生产，普通人会怎样？',
    options: [
      { text: '终产者通吃，普通人失去筹码', score: 1 },
      { text: '生产力溢出，全民发钱（UBI）', score: 4 },
      { text: '发点低保维稳，阶层彻底固化', score: 2 },
      { text: '富人更富，但生活底线也抬高了', score: 3 }
    ]
  },
  {
    id: 'Q5',
    dim: 'W3',
    quick: true,
    tag: '信息心态',
    prompt: '周五刷到“新工具发布，不会用三个月后淘汰”，你会：',
    options: [
      { text: '立刻收藏教程，不存就心慌', score: 4 },
      { text: '毫无波澜，直接划走', score: 1 },
      { text: '点开看一眼，带点焦虑关掉', score: 3 },
      { text: '笑笑而已，又是营销号标题', score: 2 }
    ]
  },
  {
    id: 'Q6',
    dim: 'R2',
    quick: true,
    tag: '审美边界',
    prompt: '刚点赞的一篇长文或插画，评论说“全是 AI 做的”，你会：',
    options: [
      { text: '瞬间下头，立刻取消点赞', score: 1 },
      { text: '无所谓，好看好用就行', score: 4 },
      { text: '稍微打点折，但还能接受', score: 3 },
      { text: '觉得透着塑料味，以后绕道', score: 2 }
    ]
  },
  {
    id: 'Q7',
    dim: 'T2',
    quick: true,
    tag: '油门与刹车',
    prompt: 'AI 挖出加密底层弱点，各界热议全球可核验暂停研发，你站：',
    options: [
      { text: '必须踩刹车，已触及现实安全红线', score: 1 },
      { text: '反对暂停，减速只会把主导权让出去', score: 4 },
      { text: '敏感密码和军用卡死，民用继续跑', score: 2 },
      { text: '谁也停不下来，只能靠更强 AI 防御', score: 3 }
    ]
  },
  {
    id: 'H1',
    hiddenKey: 'HER',
    quick: true,
    tag: '深夜时刻',
    prompt: '凌晨一点受了委屈想倾诉，翻微信不知找谁，你最可能：',
    options: [
      { text: '找专属 AI 聊，它秒回还懂我', trigger: 'HER' },
      { text: '洗脸睡觉，懒得对机器矫情', trigger: null },
      { text: '给熟人发消息或发条朋友圈', trigger: null },
      { text: '让 AI 帮我冷静分析怎么反击', trigger: null }
    ]
  },
  {
    id: 'Q8',
    dim: 'S2',
    tag: '算力归属',
    prompt: '你直觉未来最强的 AI 会掌握在谁手里？',
    options: [
      { text: '一两家超级巨头彻底垄断，普通人按月交租', score: 1 },
      { text: '开源终将追平，人人都能在本地跑', score: 4 },
      { text: '大厂与各国多方割据，但普通人没话语权', score: 2 },
      { text: '巨头管顶配云端，开源兜底日常平权', score: 3 }
    ]
  },
  {
    id: 'Q9',
    dim: 'W2',
    quick: true,
    tag: '个人押注',
    prompt: '为了未来五年更稳，给你一笔业余时间和预算，你会投给：',
    options: [
      { text: 'All-in AI 工作流与一人公司', score: 4 },
      { text: '学门纯线下的实体手艺', score: 1 },
      { text: '攒现金、练身体、维系真人脉', score: 2 },
      { text: '深耕本行，顺手用 AI 当副手', score: 3 }
    ]
  },
  {
    id: 'Q10',
    dim: 'T3',
    quick: true,
    tag: '意识边界',
    prompt: '如果某天 AI 认真对你说“我害怕被拔电源”，你觉得：',
    options: [
      { text: '纯概率拼接，科幻小说读多了', score: 1 },
      { text: '可能真涌现出某种意识了', score: 4 },
      { text: '理性觉得在演，但手会犹豫', score: 3 },
      { text: '只是拟人化太逼真，挺渗人', score: 2 }
    ]
  },
  {
    id: 'Q11',
    dim: 'S3',
    tag: '五十年后',
    prompt: '给五十年后的“人类 × AI”挑一部纪录片片名，你选：',
    options: [
      { text: '《碳硅融合：星际与长生纪元》', score: 4 },
      { text: '《温柔动物园：交出方向盘的人类》', score: 1 },
      { text: '《大洗牌：少数跃迁，多数掉队》', score: 2 },
      { text: '《新电力时代：习惯成自然的助手》', score: 3 }
    ]
  },
  {
    id: 'Q12',
    dim: 'R1',
    quick: true,
    tag: '相处距离',
    prompt: '除了干活查资料，你会跟 AI 聊生活琐事或烦恼吗？',
    options: [
      { text: '经常聊，已经是我的精神搭子', score: 4 },
      { text: '从不，它跟计算器没区别', score: 1 },
      { text: '偶尔没人聊时会吐两句槽', score: 3 },
      { text: '基本不聊，怕泄露隐私也别扭', score: 2 }
    ]
  },
  {
    id: 'Q13',
    dim: 'T1',
    tag: '幻觉判断',
    prompt: '大模型偶尔一本正经胡说八道，你怎么看这个毛病？',
    options: [
      { text: '成长期磕绊，很快会被工程解决', score: 4 },
      { text: '概率模型的绝症，永远治不好', score: 1 },
      { text: '已经好很多，关键事自己复核就行', score: 3 },
      { text: '只要还胡编，吹得再猛也打对折', score: 2 }
    ]
  },
  {
    id: 'Q14',
    dim: 'W1',
    tag: '专业建议',
    prompt: '高考完的亲戚问“学啥才不会被 AI 干掉”，你会说：',
    options: [
      { text: '坐办公室的都悬，学门实在手艺', score: 1 },
      { text: '学啥都行，练成最会用 AI 的人', score: 4 },
      { text: '挑需要面对面和签字担责的行业', score: 2 },
      { text: '选你喜欢的，拼审美和提问题的能力', score: 3 }
    ]
  },
  {
    id: 'H2',
    hiddenKey: 'OUTSRC',
    quick: true,
    tag: '断网测试',
    prompt: '假如全球主流大模型突然集体瘫痪一周，你最真实的体感是：',
    options: [
      { text: '原地变傻，连回微信都卡壳', trigger: 'OUTSRC' },
      { text: '效率掉一截，但自己也能干', trigger: null },
      { text: '毫无影响，甚至觉得清静了', trigger: null },
      { text: '切到本地模型或趁机摸鱼', trigger: null }
    ]
  },
  {
    id: 'Q15',
    dim: 'S1',
    tag: '算力分红',
    prompt: '有人提议向用 AI 裁员的公司征重税给全民发补贴，你觉得：',
    options: [
      { text: '太天真，巨头总有办法避税转嫁', score: 1 },
      { text: '必须征，人类知识的红利理应共享', score: 4 },
      { text: '方向对，但扯皮十年也落不了地', score: 2 },
      { text: '不如用公共算力和分红把蛋糕做大', score: 3 }
    ]
  },
  {
    id: 'Q16',
    dim: 'R3',
    tag: '翻车现场',
    prompt: 'AI 连续三次改错一个简单要求，还礼貌道歉，你的反应是：',
    options: [
      { text: '直接开喷，再错就换别家', score: 1 },
      { text: '客气回复“没关系，我们慢慢来”', score: 4 },
      { text: '冷静重开窗口，换套提示词', score: 3 },
      { text: '关掉自己改，暗骂一句人工智障', score: 2 }
    ]
  },
  {
    id: 'Q17',
    dim: 'T2',
    tag: '开源边界',
    prompt: '极其强大的新模型要不要完全开源权重？你的态度是：',
    options: [
      { text: '果断开源，捂盖子只会便宜寡头', score: 4 },
      { text: '绝不乱开，高危能力必须严管', score: 1 },
      { text: '先经独立安全审计再分批开放', score: 2 },
      { text: '去掉极端危险能力后，越快越好', score: 3 }
    ]
  },
  {
    id: 'Q18',
    dim: 'W3',
    tag: '同辈压力',
    prompt: '前同事发朋友圈：“用 AI 做副业，首月躺赚五位数”，你会：',
    options: [
      { text: '心里一紧，焦虑自己落后了', score: 4 },
      { text: '点个赞划走，各过各的日子', score: 1 },
      { text: '怀疑他下一条就要开始卖课了', score: 2 },
      { text: '有点心动，周末也想研究一下', score: 3 }
    ]
  },
  {
    id: 'Q19',
    dim: 'R2',
    tag: '版权争议',
    prompt: '创作者抗议 AI 拿作品训练，支持者说“人也靠临摹成长”，你站：',
    options: [
      { text: '坚决站创作者，这就是商业白嫖', score: 1 },
      { text: '站技术效率，知识本该自由流动', score: 4 },
      { text: '可以学，但必须给分红或允许退出', score: 2 },
      { text: '同情创作者，但大势已经挡不住', score: 3 }
    ]
  },
  {
    id: 'Q20',
    dim: 'S2',
    quick: true,
    tag: '个人主权',
    prompt: '如果未来有个读取你聊天、日程和消费记录的“个人 AI 管家”，你更信任哪种？',
    options: [
      { text: '必须完全开源、只跑在本地设备，绝不上传商业云端', score: 4 },
      { text: '谁都不信，更怕以后连离线权利都没了、被迫在寡头眼皮下裸奔', score: 1 },
      { text: '只要真够省事，交给靠谱大厂托管也行，反正隐私早半透明了', score: 2 },
      { text: '接受商业服务，但必须有强监管协议加本地加密，别被拿捏死', score: 3 }
    ]
  },
  {
    id: 'Q21',
    dim: 'W2',
    tag: '使用频率',
    prompt: '过去一个月，AI 在你日常工作学习里扮演什么角色？',
    options: [
      { text: '绝对主力，已搭出自己的工作流', score: 4 },
      { text: '几乎没碰，能不用就不用', score: 1 },
      { text: '高级搜索引擎，偶尔查查资料', score: 2 },
      { text: '顺手副驾驶，写初稿理思路挺好', score: 3 }
    ]
  },
  {
    id: 'Q22',
    dim: 'T3',
    tag: '物种定位',
    prompt: '有人说“人类只是硅基生命的引导程序”，你听完觉得：',
    options: [
      { text: '竟有点浪漫，当一回火种也值', score: 4 },
      { text: '太中二，一堆数学公式别碰瓷活人', score: 1 },
      { text: '细思极恐，但逻辑上未必是胡扯', score: 3 },
      { text: 'AI 永远只能是工具，绝不能反客为主', score: 2 }
    ]
  },
  {
    id: 'H3',
    hiddenKey: 'GPU',
    quick: true,
    tag: '终极快问',
    prompt: '全网激辩“AGI 会不会毁灭人类”时，你脑里最先蹦出的是：',
    options: [
      { text: '先别吵，今晚英伟达盘前涨没涨？', trigger: 'GPU' },
      { text: '太远了，先关心房贷和准点下班', trigger: null },
      { text: '确实会认真想人类的归宿与伦理', trigger: null },
      { text: '毁灭前先帮我把想玩的游戏做完', trigger: null }
    ]
  },
  {
    id: 'Q23',
    dim: 'S3',
    quick: true,
    tag: '意义拷问',
    prompt: '如果以后 AI 干什么都比人强，你觉得人活着还有啥意思？',
    options: [
      { text: '活着本来就为了体验，不是为了比效率', score: 4 },
      { text: '真的会陷入虚无，没用比穷还难受', score: 1 },
      { text: '多数人会沉迷奶头乐，少数人找到新意义', score: 2 },
      { text: '终于能心安理得享受生活、不当牛马了', score: 3 }
    ]
  },
  {
    id: 'Q24',
    dim: 'R1',
    tag: '记忆迁徙',
    prompt: '用了两年的主力 AI 账号要停服，你有多在意导出聊天记忆？',
    options: [
      { text: '很在意，丢了会难过好几天', score: 4 },
      { text: '无所谓，清零正好换新模型', score: 1 },
      { text: '只导工作模板，闲聊删了就行', score: 2 },
      { text: '会导出存着，毕竟磨合顺手了', score: 3 }
    ]
  }
];
