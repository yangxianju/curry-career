// 数据来源：NBA 官方球员页、金州勇士官方战报、维基百科
// 统计截止：2025-26 赛季结束。三分命中数会随新赛季滚动更新。
// 照片来源：Wikimedia Commons（CC 授权，详见页脚）

export const asset = (name) => `${import.meta.env.BASE_URL}images/${name}`

export const profile = [
  { label: '出生日期', value: '1988.03.14' },
  { label: '出生地', value: '美国 · 俄亥俄州阿克伦' },
  { label: '身高 / 体重', value: '1.88 m / 93 kg' },
  { label: '大学', value: '戴维森学院' },
  { label: '选秀', value: '2009 年首轮第 7 顺位' },
  { label: '效力球队', value: '金州勇士（2009 – ）' },
  { label: '位置', value: '控球后卫' },
  { label: '球衣号码', value: '30' },
]

export const heroStats = [
  { value: 4, label: '总冠军', sub: '2015 · 2017 · 2018 · 2022' },
  { value: 2, label: '常规赛 MVP', sub: '2015 · 2016（全票）' },
  { value: 4248, label: '生涯三分命中', sub: 'NBA 历史第一' },
  { value: 1, label: '总决赛 MVP', sub: '2022' },
]

export const careerFacts = [
  { label: '生涯场均得分', value: '24.8', unit: '分' },
  { label: '生涯场均助攻', value: '6.3', unit: '次' },
  { label: '生涯三分命中率', value: '42.2', unit: '%' },
  { label: '生涯罚球命中率', value: '91.2', unit: '%', note: 'NBA 历史最高' },
  { label: '常规赛总得分', value: '26,528', unit: '分', note: '历史第 19' },
  { label: '季后赛三分', value: '650', unit: '记', note: '历史第一' },
]

// 生涯场均得分走势（按赛季）
export const scoringTrend = [
  { season: '09-10', ppg: 17.5 },
  { season: '10-11', ppg: 18.6 },
  { season: '11-12', ppg: 14.7 },
  { season: '12-13', ppg: 22.9 },
  { season: '13-14', ppg: 24.0 },
  { season: '14-15', ppg: 23.8 },
  { season: '15-16', ppg: 30.1 },
  { season: '16-17', ppg: 25.3 },
  { season: '17-18', ppg: 26.4 },
  { season: '18-19', ppg: 27.3 },
  { season: '19-20', ppg: 20.8 },
  { season: '20-21', ppg: 32.0 },
  { season: '21-22', ppg: 25.5 },
  { season: '22-23', ppg: 29.4 },
  { season: '23-24', ppg: 26.4 },
  { season: '24-25', ppg: 24.5 },
  { season: '25-26', ppg: 26.6 },
]

// 单赛季三分命中数（合计与生涯 4248 一致）
export const threeTrend = [
  { season: '09-10', threes: 166 },
  { season: '10-11', threes: 151 },
  { season: '11-12', threes: 55 },
  { season: '12-13', threes: 272 },
  { season: '13-14', threes: 261 },
  { season: '14-15', threes: 286 },
  { season: '15-16', threes: 402 },
  { season: '16-17', threes: 324 },
  { season: '17-18', threes: 212 },
  { season: '18-19', threes: 354 },
  { season: '19-20', threes: 12 },
  { season: '20-21', threes: 337 },
  { season: '21-22', threes: 285 },
  { season: '22-23', threes: 273 },
  { season: '23-24', threes: 357 },
  { season: '24-25', threes: 311 },
  { season: '25-26', threes: 190 },
]

export const timeline = [
  {
    year: '2009',
    date: '6月',
    title: '首轮第 7 顺位被勇士选中',
    desc: '戴维森学院出身，被金州勇士选中，开启一段改写篮球历史的旅程。',
    tag: '选秀',
    img: asset('t-2009.jpg'),
    caption: '初入联盟的库里',
  },
  {
    year: '2013',
    date: '赛季',
    title: '单季 272 记三分破纪录',
    desc: '打破雷·阿伦保持的单季三分纪录，正式确立球队核心地位，三分革命拉开序幕。',
    tag: '纪录',
    img: asset('t-2013.jpg'),
    caption: '2013 年，勇士的主场',
  },
  {
    year: '2014-15',
    date: '赛季',
    title: '首个 MVP + 首座总冠军',
    desc: '率勇士 67 胜 15 负，总决赛 4-2 击败骑士，时隔 40 年再夺 NBA 总冠军。',
    tag: '冠军',
    highlight: true,
    img: asset('t-2015.jpg'),
    caption: '2015 年，库里招牌的出手',
    video: 'BV1eNpu6gEnW',
  },
  {
    year: '2015-16',
    date: '赛季',
    title: 'NBA 历史唯一全票 MVP',
    desc: '131 张选票全票当选，得分王 + 抢断王，单季 402 记三分、73 胜 9 负，两项历史纪录。可惜总决赛 3-4 惜败骑士。',
    tag: 'MVP',
    highlight: true,
    img: asset('t-2016.jpg'),
    caption: '2016 年，对阵奇才',
    video: 'BV15TgG6pE9D',
  },
  {
    year: '2017-18',
    date: '两季',
    title: '两连冠建立王朝',
    desc: '2017、2018 连续两年夺冠，勇士王朝成型，库里成为联盟最具统治力的球员之一。',
    tag: '冠军',
    highlight: true,
    img: asset('t-2017.jpg'),
    caption: '2017 年，赛场上的笑容',
  },
  {
    year: '2020-21',
    date: '赛季',
    title: '第二次荣膺得分王',
    desc: '场均 32.0 分生涯最高，再次入选最佳阵容一阵，个人进攻火力达到巅峰。',
    tag: '得分王',
    img: asset('t-2020.jpg'),
    caption: '全明星周末的库里',
  },
  {
    year: '2021',
    date: '12月14日',
    title: '成为 NBA 历史三分王',
    desc: '对尼克斯命中生涯第 2974 记三分，超越雷·阿伦（2973），仅用了 789 场，比对方少 511 场。',
    tag: '三分王',
    highlight: true,
    img: asset('t-2021.jpg'),
    caption: '三代三分王同框：雷·阿伦、雷吉·米勒与库里',
    video: 'BV1HU4y1K7D2',
  },
  {
    year: '2021-22',
    date: '赛季',
    title: '第四冠 + 总决赛 MVP',
    desc: '率队再夺总冠军，首次捧起总决赛 MVP 奖杯，并成为史上首位西决 MVP。全明星赛 50 分、16 记三分当选 MVP。',
    tag: '冠军',
    highlight: true,
    img: asset('t-2022.jpg'),
    caption: '2022 年全明星赛，单场 16 记三分',
    video: 'BV19a411L7aR',
  },
  {
    year: '2024',
    date: '8月',
    title: '巴黎奥运金牌 · 晚安巴黎',
    desc: '决赛对法国，末节连中 4 记三分、全场 24 分 8 记三分，率美国 98-87 夺金，入选奥运最佳阵容。',
    tag: '奥运',
    highlight: true,
    img: asset('t-2024.jpg'),
    caption: '2024 年巴黎奥运会',
    video: 'BV13MjV6AEqo',
  },
  {
    year: '2025',
    date: '3月13日',
    title: '历史首位 4000 记三分',
    desc: '对国王命中生涯第 4000 记三分，成为 NBA 历史第一人。2 月全明星赛再次当选 MVP，成为最年长全明星 MVP。',
    tag: '纪录',
    highlight: true,
    img: asset('t-2023.jpg'),
    caption: '2023-24 赛季的库里',
  },
  {
    year: '2025-26',
    date: '赛季',
    title: '第 12 次全明星，仍在书写',
    desc: '第 17 个赛季，生涯总得分升至历史第 19 位，三分 4248 记继续刷新自己保持的历史纪录。9 月与勇士续约 2 年。',
    tag: '进行时',
    highlight: true,
    img: asset('t-2025.jpg'),
    caption: '2024 年奥运会上的库里',
  },
]

// 经典时刻视频（Bilibili 嵌入，均为公开可访问的第三方视频）
export const videos = [
  {
    bvid: 'BV19a411L7aR',
    title: '天神下凡！总决赛 G4 库里狂砍 43+10',
    event: '2022 总决赛 G4',
    desc: '系列赛 1-2 落后的绝境，库里 43 分 10 篮板，把系列赛扳成 2-2，并最终捧起 FMVP。',
    duration: '01:37',
    author: '无害的一休',
    poster: asset('v-2022.jpg'),
    featured: true,
  },
  {
    bvid: 'BV15TgG6pE9D',
    title: '73 胜里程碑！库里 46 分 + 单季 402 记三分',
    event: '2016 收官战',
    desc: '对灰熊 46 分 10 记三分，勇士 73 胜 9 负刷新历史，库里单季 402 记三分前无古人。',
    duration: '06:52',
    author: '五颗西柚_',
    poster: asset('v-2016.jpg'),
  },
  {
    bvid: 'BV1HU4y1K7D2',
    title: '历史三分王诞生：第 2974 记三分',
    event: '2021.12.14',
    desc: '麦迪逊广场花园，超越雷·阿伦，加冕 NBA 历史三分王。',
    duration: '02:24',
    author: '布鲁Bruce',
    poster: asset('v-2021.jpg'),
  },
  {
    bvid: 'BV13MjV6AEqo',
    title: '晚安巴黎：2024 奥运三分全记录',
    event: '2024 巴黎奥运',
    desc: '决赛末节连中 4 记三分收下金牌，那记“晚安”庆祝成为经典。',
    duration: '04:22',
    author: '金桔柠檬患者',
    poster: asset('v-2024.jpg'),
  },
  {
    bvid: 'BV1eNpu6gEnW',
    title: '2015 总决赛 G6 全场精华：勇士登顶',
    event: '2015 首冠',
    desc: '时隔 40 年再夺总冠军，小球时代从这一刻正式降临。',
    duration: '16:48',
    author: '牛斯特洛夫斯基22',
    poster: asset('v-2015.jpg'),
  },
]

// 打法特点 / 三分革命
export const playstyle = [
  {
    no: '01',
    title: '超远射程',
    desc: '过了半场就是射程。Logo Shot 从“奇观”变成常规武器，防守被迫在 9 米外就开始贴人。',
  },
  {
    no: '02',
    title: '运球三分',
    desc: '挡拆后一步急停、后撤步出手——持球投三分，是他把三分从“接球终结”升级成“自主进攻”的方式。',
  },
  {
    no: '03',
    title: '无球跑动',
    desc: '永不停歇的绕掩护、反跑、手递手。球不在手里时，他依然在跑出整个战术的空间。',
  },
  {
    no: '04',
    title: '引力效应',
    desc: '他往三分线外一站，防守就被拉出禁区。“库里引力”为队友创造出无数空位，改变了篮球的空间逻辑。',
  },
]

// 封神之战
export const games = [
  {
    date: '2016.02.27',
    vs: '对雷霆',
    stat: '46 分 · 12 记三分',
    desc: '加时赛最后时刻，38 尺超远三分绝杀，被公认为库里生涯最传奇的一投。',
  },
  {
    date: '2016.04.13',
    vs: '对灰熊',
    stat: '46 分 · 10 记三分',
    desc: '常规赛收官战，勇士 73 胜 9 负刷新历史，库里单季三分定格在 402 记。',
    video: 'BV15TgG6pE9D',
  },
  {
    date: '2021.12.14',
    vs: '对尼克斯',
    stat: '2974 记三分',
    desc: '麦迪逊广场花园，超越雷·阿伦成为 NBA 历史三分王，仅用 789 场。',
    video: 'BV1HU4y1K7D2',
  },
  {
    date: '2022.06.10',
    vs: '总决赛 G4 · 凯尔特人',
    stat: '43 分 · 10 篮板',
    desc: '1-2 落后时客场爆发，将系列赛扳平，最终夺得个人首座 FMVP。',
    video: 'BV19a411L7aR',
  },
  {
    date: '2024.08.10',
    vs: '奥运决赛 · 法国',
    stat: '24 分 · 8 记三分',
    desc: '末节 2 分 43 秒内连中 4 记三分，98-87 锁定金牌，“晚安巴黎”载入史册。',
    video: 'BV13MjV6AEqo',
  },
  {
    date: '2025.03.13',
    vs: '对国王',
    stat: '第 4000 记三分',
    desc: '成为 NBA 历史上首位命中 4000 记三分的球员，历史第一人。',
  },
]

export const honors = [
  { category: '团队荣誉', items: ['4× NBA 总冠军（2015/2017/2018/2022）', '6× 总决赛（2015–2019、2022）', '2024 巴黎奥运金牌', '2× 世界杯金牌（2010/2014）'], video: 'BV1eNpu6gEnW' },
  { category: '个人荣誉', items: ['2× 常规赛 MVP（2015/2016）', 'NBA 历史唯一全票 MVP', '2022 总决赛 MVP', '2022 西决 MVP', 'NBA 75 大巨星'], video: 'BV15TgG6pE9D' },
  { category: '全明星', items: ['12× 全明星（11 次首发）', '2× 全明星赛 MVP（2022/2025）', '2× 三分大赛冠军（2015/2021）', '2011 技巧挑战赛冠军'] },
  { category: '纪录与领先', items: ['历史三分王（4248 记）', '季后赛三分王（650 记）', '单季 402 记三分（唯一 400+）', '生涯罚球命中率历史第一', '2× 得分王（2016/2021）'], video: 'BV1HU4y1K7D2' },
]

export const records = [
  { big: '4,248', label: '生涯三分命中', desc: 'NBA 历史第一' },
  { big: '402', label: '单季三分命中', desc: '2015-16 · 唯一破 400' },
  { big: '73-9', label: '单季常规赛战绩', desc: '2015-16 · 历史纪录' },
  { big: '91.2%', label: '生涯罚球命中率', desc: 'NBA 历史最高' },
]

// 图片署名（Wikimedia Commons，CC 授权）
export const photoCredits = [
  '2013 年：Raptors at Warriors, 2013-03-04（Wikimedia Commons, CC BY 2.0）',
  '2015 / 2016 / 2017 年：Keith Allison 等（Wikimedia Commons, CC BY-SA 2.0）',
  '2022 年全明星：Erik Drost（Wikimedia Commons, CC BY 2.0）',
  '2023 / 2024 年：Wikimedia Commons 贡献者（CC BY-SA 4.0）',
]
