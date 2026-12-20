// 数据来源：NBA 官方球员页、勇士队官方战报、维基百科
// 统计截止：2025-26 赛季结束。三分命中数会随新赛季滚动更新。

export const heroStats = [
  { value: 4, suffix: '', label: '总冠军', sub: '2015 · 2017 · 2018 · 2022' },
  { value: 2, suffix: '', label: '常规赛 MVP', sub: '2015 · 2016（全票）' },
  { value: 4248, suffix: '', label: '生涯三分命中', sub: 'NBA 历史第一' },
  { value: 1, suffix: '', label: '总决赛 MVP', sub: '2022' },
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
  { season: '11-12', ppg: 18.6 },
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

// 单赛季三分命中数
export const threeTrend = [
  { season: '09-10', threes: 166 },
  { season: '10-11', threes: 151 },
  { season: '11-12', threes: 145 },
  { season: '12-13', threes: 272 },
  { season: '13-14', threes: 261 },
  { season: '14-15', threes: 286 },
  { season: '15-16', threes: 402 },
  { season: '16-17', threes: 324 },
  { season: '17-18', threes: 292 },
  { season: '18-19', threes: 354 },
  { season: '19-20', threes: 220 },
  { season: '20-21', threes: 337 },
  { season: '21-22', threes: 243 },
  { season: '22-23', threes: 273 },
  { season: '23-24', threes: 268 },
  { season: '24-25', threes: 311 },
  { season: '25-26', threes: 190 },
]

export const timeline = [
  {
    year: '1988',
    date: '3月14日',
    title: '出生于俄亥俄州阿克伦',
    desc: 'Wardell Stephen Curry II 出生，后来在北卡罗来纳州夏洛特基督教学院和戴维森学院打球。',
    tag: '起点',
  },
  {
    year: '2009',
    date: '6月',
    title: '首轮第 7 顺位被勇士选中',
    desc: '戴维森学院出身，被金州勇士选中，开启一段 rewriting 篮球历史的旅程。',
    tag: '选秀',
  },
  {
    year: '2013',
    date: '赛季',
    title: '单季 272 记三分破纪录',
    desc: '打破雷·阿伦保持的单季三分纪录，正式确立球队核心地位，三分革命拉开序幕。',
    tag: '纪录',
  },
  {
    year: '2014-15',
    date: '赛季',
    title: '首个 MVP + 首座总冠军',
    desc: '率勇士 67 胜 15 负，总决赛 4-2 击败骑士，时隔 40 年再夺 NBA 总冠军。',
    tag: '冠军',
    highlight: true,
  },
  {
    year: '2015-16',
    date: '赛季',
    title: 'NBA 历史唯一全票 MVP',
    desc: '131 张选票全票当选，得分王 + 抢断王，单季 402 记三分、73 胜 9 负，两项历史纪录。可惜总决赛 3-4 惜败骑士。',
    tag: 'MVP',
    highlight: true,
  },
  {
    year: '2017-18',
    date: '两季',
    title: '两连冠建立王朝',
    desc: '2017、2018 连续两年夺冠，勇士王朝成型，库里成为联盟最具统治力的球员之一。',
    tag: '冠军',
    highlight: true,
  },
  {
    year: '2020-21',
    date: '赛季',
    title: '第二次荣膺得分王',
    desc: '场均 32.0 分生涯最高，再次入选最佳阵容一阵，个人进攻火力达到巅峰。',
    tag: '得分王',
  },
  {
    year: '2021',
    date: '12月14日',
    title: '成为 NBA 历史三分王',
    desc: '对尼克斯命中生涯第 2974 记三分，超越雷·阿伦（2973），仅用了 789 场，比对方少 511 场。',
    tag: '三分王',
    highlight: true,
  },
  {
    year: '2021-22',
    date: '赛季',
    title: '第四冠 + 总决赛 MVP',
    desc: '率队再夺总冠军，首次捧起总决赛 MVP 奖杯，并成为史上首位西决 MVP。全明星赛 50 分、16 记三分当选 MVP。',
    tag: '冠军',
    highlight: true,
  },
  {
    year: '2024',
    date: '8月',
    title: '巴黎奥运金牌',
    desc: '随美国男篮夺得巴黎奥运会金牌，入选奥运最佳阵容，国际赛场圆满。',
    tag: '奥运',
  },
  {
    year: '2025',
    date: '3月13日',
    title: '历史首位 4000 记三分',
    desc: '对国王命中生涯第 4000 记三分，成为 NBA 历史第一人。2 月全明星赛再次当选 MVP，成为最年长全明星 MVP。',
    tag: '纪录',
    highlight: true,
  },
  {
    year: '2025-26',
    date: '赛季',
    title: '第 12 次全明星，仍在书写',
    desc: '第 17 个赛季，生涯总得分升至历史第 19 位，三分 4248 记继续刷新自己保持的历史纪录。9 月与勇士续约 2 年。',
    tag: '进行时',
    highlight: true,
  },
]

export const honors = [
  { category: '团队荣誉', items: ['4× NBA 总冠军（2015/2017/2018/2022）', '6× 总决赛（2015–2019、2022）', '2024 巴黎奥运金牌', '2× 世界杯金牌（2010/2014）'] },
  { category: '个人荣誉', items: ['2× 常规赛 MVP（2015/2016）', 'NBA 历史唯一全票 MVP', '2022 总决赛 MVP', '2022 西决 MVP', 'NBA 75 大巨星'] },
  { category: '全明星', items: ['12× 全明星（11 次首发）', '2× 全明星赛 MVP（2022/2025）', '2× 三分大赛冠军（2015/2021）', '2011 技巧挑战赛冠军'] },
  { category: '纪录与领先', items: ['历史三分王（4248 记）', '季后赛三分王（650 记）', '单季 402 记三分（唯一 400+）', '生涯罚球命中率历史第一', '2× 得分王（2016/2021）'] },
]

export const records = [
  { big: '4,248', label: '生涯三分命中', desc: 'NBA 历史第一' },
  { big: '402', label: '单季三分命中', desc: '2015-16 · 唯一破 400' },
  { big: '73-9', label: '单季常规赛战绩', desc: '2015-16 · 历史纪录' },
  { big: '91.2%', label: '生涯罚球命中率', desc: 'NBA 历史最高' },
]
