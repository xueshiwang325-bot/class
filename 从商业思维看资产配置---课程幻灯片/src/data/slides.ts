export interface SlideData {
  id: number;
  type: 'cover' | 'stat' | 'comparison' | 'content' | 'quote';
  chapter?: string;
  title: string;
  subtitle?: string;
  content?: string | string[];
  footer?: string;
  stats?: { value: string; label: string; sublabel?: string }[];
  comparisons?: { left: { title: string; desc: string }; right: { title: string; desc: string } }[];
  highlight?: string;
  pageNumber: string;
}

export const slides: SlideData[] = [
  {
    id: 1,
    type: 'cover',
    title: '从商业思维看\n资产配置',
    subtitle: '中央财经大学·行为金融学',
    content: '指导老师：王雪诗',
    pageNumber: '01'
  },
  {
    id: 2,
    type: 'cover',
    chapter: '第一节课 · 45 分钟',
    title: '装载认知操作系统',
    subtitle: '引出行为金融学的核心病灶',
    pageNumber: '02'
  },
  {
    id: 3,
    type: 'stat',
    chapter: 'A 组 · 个人投资者',
    title: '600%',
    subtitle: '年换手率',
    content: 'A股散户平均持股周期不足 3 个月，长期跑输指数',
    pageNumber: '03',
    stats: [{ value: '600%', label: '年换手率' }]
  },
  {
    id: 4,
    type: 'stat',
    chapter: 'B 组 · 企业经营者',
    title: '长期持有者的答案',
    pageNumber: '04',
    stats: [
      { value: '15 年+', label: '段永平', sublabel: '持有网易' },
      { value: '30 年+', label: '巴菲特', sublabel: '持有可口可乐' },
      { value: '10 年+', label: '张磊', sublabel: '首轮投资京东' }
    ]
  },
  {
    id: 5,
    type: 'cover',
    title: '你不是一个投资者',
    subtitle: '你是一家科技公司的 CEO',
    content: '每一个资产配置决策，都是一家虚拟科技公司的经营决策',
    pageNumber: '05'
  },
  {
    id: 6,
    type: 'comparison',
    chapter: '认知对照',
    title: '买入一只股票',
    subtitle: '實際上等價於',
    comparisons: [{
      left: { title: '你以为你在做', desc: '买入一只股票' },
      right: { title: '实际上等价于', desc: '将研发预算投入一条新产品线' }
    }],
    pageNumber: '06'
  },
  {
    id: 7,
    type: 'comparison',
    chapter: '认知对照',
    title: '卖出一项资产',
    subtitle: '實際上等價於',
    comparisons: [{
      left: { title: '你以为你在做', desc: '卖出一项资产' },
      right: { title: '实际上等价于', desc: '关停一个 ROI 为负的业务线' }
    }],
    pageNumber: '07'
  },
  {
    id: 8,
    type: 'comparison',
    chapter: '认知对照',
    title: '追涨杀跌',
    subtitle: '實際上等價於',
    comparisons: [{
      left: { title: '你以为你在做', desc: '追涨杀跌' },
      right: { title: '实际上等价于', desc: '今天学竞品做电商，明天学竞品做直播' }
    }],
    pageNumber: '08'
  },
  {
    id: 9,
    type: 'comparison',
    chapter: '认知对照',
    title: '拿着亏损资产不割',
    subtitle: '實際上等價於',
    comparisons: [{
      left: { title: '你以为你在做', desc: '拿着亏损资产不割' },
      right: { title: '实际上等价于', desc: '因为烧了 2000 万，不敢砍掉已证伪的项目' }
    }],
    pageNumber: '09'
  },
  {
    id: 10,
    type: 'content',
    chapter: '产品矩阵 · 资产映射',
    title: '现金牛资产',
    subtitle: 'Cash Cow',
    content: [
      '低 CapEx，持续产生自由现金流——组合的弹药库',
      '代表资产：腾讯核心社交 · 公用事业型红利股',
      '特征：高护城河 · 宽容错空间 · 持续分红'
    ],
    highlight: '＄',
    pageNumber: '10'
  },
  {
    id: 11,
    type: 'content',
    chapter: '产品矩阵 · 资产映射',
    title: '明星资产',
    subtitle: 'Star',
    content: [
      '高仓位、高风险——组合的第二增长曲线',
      '代表资产：AI 算力核心卡位者 · 新技术商业化前夕赛道',
      '特征：高波动 · 高成长 · 需要战略定力'
    ],
    highlight: '★',
    pageNumber: '11'
  },
  {
    id: 12,
    type: 'content',
    chapter: '产品矩阵 · 资产映射',
    title: 'MVP 观察仓',
    subtitle: 'MVP Test',
    content: [
      '不做全押，小注验证——等 PMF 跑通再追加资源',
      '代表资产：逻辑尚未被市场证实的新赛道观察仓',
      '核心原则：极小仓位建立观察哨，用数据说话'
    ],
    highlight: '▲',
    pageNumber: '12'
  },
  {
    id: 13,
    type: 'comparison',
    chapter: '病症一',
    title: '沉没成本谬误 + 禀赋效应',
    comparisons: [{
      left: { title: '散户病灶', desc: '买入价 50 元，跌到 20 元，死活不割——等回本再说' },
      right: { title: 'CEO 视角', desc: '这相当于一个 PM 去年烧了 2000 万研发用户不买账的功能，今年还要继续烧，因为回不了本、不甘心' }
    }],
    pageNumber: '13'
  },
  {
    id: 14,
    type: 'comparison',
    chapter: '病症二',
    title: '过度交易 · Action Bias',
    comparisons: [{
      left: { title: '散户病灶', desc: '每天盯着 K 线，感觉不操作就在亏钱，高频买卖' },
      right: { title: 'CEO 视角', desc: '这相当于一个 PM 每天看 DAU 波动就推翻底层架构——微信的成立，恰恰因为核心产品逻辑十几年未被动摇' }
    }],
    pageNumber: '14'
  },
  {
    id: 15,
    type: 'comparison',
    chapter: '病症三',
    title: '羊群效应 · Herd Behavior',
    comparisons: [{
      left: { title: '散户病灶', desc: '2021 年追茅台，2022 年追宁德，2024 年追 AI——每次都在高位接盘' },
      right: { title: 'CEO 视角', desc: '这相当于一家公司看到竞品做直播带货就立刻跟进，从不问：这个功能对核心用户解决了什么痛点' }
    }],
    pageNumber: '15'
  },
  {
    id: 16,
    type: 'comparison',
    chapter: '三个病症的共同根源',
    title: '报价思维 vs 所有者思维',
    comparisons: [{
      left: { title: '报价思维', desc: '盯着股价涨跌做决策；买入后每天关注价格波动；把下跌等同于亏损信号；用今天的估价管理十年资产' },
      right: { title: '所有者思维', desc: '盯着商业模式做决策；买入后关注自由现金流变化；把下跌等同于买入机会；用十年护城河管理今天仓位' }
    }],
    pageNumber: '16'
  },
  {
    id: 17,
    type: 'content',
    chapter: '预告 · 第三节课展示',
    title: '长期投资者的行为视野只有 1 年',
    subtitle: 'Benartzi & Thaler (1993)',
    content: [
      '即便以退休为目标的长期投资者，实际上也在用 1 年期的心理账户评估组合',
      '具体的论文内容——第三节课，请同学们来讲'
    ],
    pageNumber: '17'
  },
  {
    id: 18,
    type: 'cover',
    title: '你现在是这家虚拟科技公司的\nCEO',
    subtitle: '第二节课，用三个真实商业案例，检验你的 CEO 能力',
    pageNumber: '18'
  },
  {
    id: 19,
    type: 'cover',
    title: '休息 10 分钟',
    subtitle: '第二节课即将开始',
    pageNumber: '19'
  },
  {
    id: 20,
    type: 'cover',
    title: '商业思维三次实战拆解',
    subtitle: '用真实案例激活框架，为第三节课学生展示埋下钩子',
    pageNumber: '20'
  },
  {
    id: 21,
    type: 'content',
    chapter: '案例一 · 行为病灶：锚定 + 羊群',
    title: '2021—2022\n中概股价腰斩，系统性崩塌信号',
    content: [
      '羊群效应下，大量投资者出逃',
      '宏观情绪收紧 · 监管压力骤增 · 外资持续流出',
      '但 CEO 视角只问两个问题……'
    ],
    pageNumber: '21'
  },
  {
    id: 22,
    type: 'content',
    chapter: 'CEO 问题一',
    title: '腾讯的社交基本盘被颠覆了吗？',
    content: [
      '微信月活 · 支付渗透率',
      '答案：否'
    ],
    pageNumber: '22'
  },
  {
    id: 23,
    type: 'content',
    chapter: 'CEO 问题二',
    title: '腾讯的自由现金流产生能力受损了吗？',
    content: [
      '核心业务印钞能力 · 护城河深度',
      '答案：否'
    ],
    pageNumber: '23'
  },
  {
    id: 24,
    type: 'content',
    chapter: '最硬核的商业信号',
    title: '腾讯在此期间进行了历史最大规模股票回购',
    content: [
      '管理层在用行动告诉市场：当前价格低于内在价值',
      '这比任何 K 线分析都可靠——这是最硬核的商业信号'
    ],
    pageNumber: '24'
  },
  {
    id: 25,
    type: 'content',
    chapter: '案例一 · 结论',
    title: '价格波动是现象，商业价值是本质',
    content: [
      '评估资产：这条产品线的印钞能力是否受损？护城河是否被颠覆？',
      '持仓的日常问题：以今天的价格，我还会买吗？'
    ],
    pageNumber: '25'
  },
  {
    id: 26,
    type: 'content',
    chapter: '钩子 · 第三节课展示',
    title: '当价格与基本面严重背离时，理性管理层应该做什么？',
    subtitle: 'Baker, Ruback & Wurgler (2004)',
    content: [
      '腾讯的回购行为——正是论文中理性管理层利用市场错误定价的真实案例',
      '第三节课，由同学展示完整的分析框架'
    ],
    pageNumber: '26'
  },
  {
    id: 27,
    type: 'content',
    chapter: '案例二 · 行为病灶：心理账户',
    title: '散户把高股息资产视为保守的收息工具',
    subtitle: 'Thaler 的心理账户理论',
    content: [
      '散户将股息收入与资本利得放进不同的心理账户，因而低估了高股息资产的资本配置价值',
      '这不是保守，这是认知框架的失效'
    ],
    pageNumber: '27'
  },
  {
    id: 28,
    type: 'content',
    chapter: 'CEO 视角重构',
    title: '高股息不是收租\n是 CEO 在做资本配置',
    content: [
      '成熟期企业找不到 ROIC 超过资本成本的新机会时，返还现金给股东是最理性的配置——这不是保守，这是纪律',
      '市场在奖励有资本配置纪律的企业，惩罚为讲故事而盲目扩张的企业'
    ],
    pageNumber: '28'
  },
  {
    id: 29,
    type: 'content',
    chapter: '案例二 · 结论',
    title: '不要问这只股票的股息率是多少',
    content: '要问这家公司的管理层，是在为我创造价值，还是在摧毁价值？',
    pageNumber: '29'
  },
  {
    id: 30,
    type: 'stat',
    chapter: '案例三 · 行为病灶：FOMO + 反身性',
    title: '10 万亿',
    subtitle: '合计市值的四家科技巨头，同时疯狂囤积 GPU',
    content: [
      '微软 · 谷歌 · Meta · 亚马逊',
      '这究竟是理性的战略投资，还是企业层面的 FOMO？'
    ],
    pageNumber: '30',
    stats: [{ value: '10 万亿', label: '合计市值' }]
  },
  {
    id: 31,
    type: 'content',
    chapter: '路径一',
    title: '理性管理层利用投资者非理性',
    content: [
      '在 AI 叙事最强时，利用市场给予的高估值，通过低成本融资手段获取资本',
      '用廉价资本囤积算力资产——以理性行为驾驭市场的非理性'
    ],
    pageNumber: '31'
  },
  {
    id: 32,
    type: 'content',
    chapter: '路径二',
    title: '非理性管理层自身陷入 FOMO',
    content: [
      '不投就会被落下，投了至少不会被问责',
      '管理层自身的过度自信与从众——CEO 自己也是人，也会 FOMO'
    ],
    pageNumber: '32'
  },
  {
    id: 33,
    type: 'content',
    chapter: '留给学生思考',
    title: 'H100 / B200 折旧周期仅 1—2 年',
    content: [
      '如果应用端的商业闭环跑不通，维持在历史高位的 CapEx 对应的硬件残值快速归零',
      '对这些公司的 ROE 会产生多大冲击？',
      '这正是第三节课，作业方向一的核心问题'
    ],
    pageNumber: '33'
  },
  {
    id: 34,
    type: 'stat',
    chapter: '压轴谜题 · SpaceX 黑客马拉松',
    title: '2 万亿',
    subtitle: '事实 A',
    content: [
      '2026 年 SpaceX 准备 IPO，估值从 8000 亿直接飙升至约 2 万亿美元',
      '一家烧钱造运载工具的重资产硬件公司，凭什么撑起 2 万亿的估值？'
    ],
    pageNumber: '34',
    stats: [{ value: '2 万亿', label: 'SpaceX 2026 预估值' }]
  },
  {
    id: 35,
    type: 'stat',
    chapter: '压轴谜题 · SpaceX 黑客马拉松',
    title: '2300 亿',
    subtitle: '事实 B',
    content: [
      '同年，SpaceX 以 2300 亿美元收购马斯克的 AI 公司 xAI',
      '关联交易与自我输送？还是一盘极具商业逻辑的大棋？'
    ],
    pageNumber: '35',
    stats: [{ value: '2300 亿', label: '收购 xAI 交易额' }]
  },
  {
    id: 36,
    type: 'content',
    chapter: '物理边界条件一',
    title: '地面 AI 算力中心面临两大物理瓶颈',
    content: [
      '散热：冷却成本极高，受物理定律制约',
      '电力：受电网容量硬性制约，扩容慢、成本高',
      '这是两个无法用软件解决的硬件约束'
    ],
    pageNumber: '36'
  },
  {
    id: 37,
    type: 'content',
    chapter: '物理边界条件二',
    title: '太空的天然物理优势',
    content: [
      '零散热成本：天然超低温，无需冷却系统',
      '无限太阳能：不受大气层削弱，持续且可靠',
      '地面的两个致命成本约束，在太空完全消失'
    ],
    pageNumber: '37'
  },
  {
    id: 38,
    type: 'content',
    chapter: '分组讨论任务',
    title: '你们是参与这次 IPO 路演的顶级机构投资者',
    content: '你的定价模型是什么？',
    stats: [
      { value: 'PM 视角', label: '找痛点与 PMF' },
      { value: 'CFO 视角', label: '看成本结构与 ROIC' }
    ],
    pageNumber: '38'
  },
  {
    id: 39,
    type: 'cover',
    title: '休息 10 分钟',
    subtitle: '各组准备汇报 SpaceX 定价思路',
    pageNumber: '39'
  },
  {
    id: 40,
    type: 'cover',
    title: '从观众到操盘手',
    subtitle: '检验你是否用商业思维内化了行为金融学，而不只是记住了概念',
    pageNumber: '40'
  },
  {
    id: 41,
    type: 'content',
    chapter: 'Part 1 · SpaceX 定价 Pitch · 15 分钟',
    title: '每组 3—4 分钟，派代表汇报定价逻辑',
    content: [
      '学生答案大概率会停留在：',
      '• 用星链订阅收入支撑估值（第二层）',
      '• 用 AI 优化火箭发射轨迹提高效率（浅层）',
      '教师不打断，听完所有组汇报，然后——降维打击'
    ],
    pageNumber: '41'
  },
  {
    id: 42,
    type: 'content',
    chapter: 'SpaceX 三层商业模式 · 第一层',
    title: '运载网络（猎鹰 / 星舰）',
    content: [
      '资产类型：现金牛产品',
      '估值逻辑：提供稳定基础现金流；垄断发射市场，高频复用压制边际成本'
    ],
    pageNumber: '42'
  },
  {
    id: 43,
    type: 'content',
    chapter: 'SpaceX 三层商业模式 · 第二层',
    title: '星链数据订阅',
    content: [
      '资产类型：明星产品，享受 SaaS 级高估值溢价',
      '估值逻辑：经常性收入，高毛利；全球 C/B 端高粘性，垄断偏远地区与航空市场'
    ],
    pageNumber: '43'
  },
  {
    id: 44,
    type: 'content',
    chapter: 'SpaceX 三层商业模式 · 第三层',
    title: '太空 AI 算力基建（xAI + 星链）',
    content: [
      '资产类型：MVP 期权，颠覆 AI 算力定价模型',
      '估值逻辑：高弹性期权价值，颠覆性重估；利用太空低温 + 太阳能建算力中心，零散热 + 无限能源'
    ],
    pageNumber: '44'
  },
  {
    id: 45,
    type: 'content',
    title: 'μ 和 σ 告诉你过去发生了什么\n商业模式分析告诉你未来会发生什么',
    content: '脱离商业模式的变迁去谈资产配置和历史估值，就是刻舟求剑',
    pageNumber: '45'
  },
  {
    id: 46,
    type: 'content',
    chapter: '展示组 A · 8 分钟 · Benartzi & Thaler (1993)',
    title: '短视损失厌恶',
    content: [
      '展示要求（不要复述论文，要回答）：',
      '论文证明长期投资者的行为时间视野只有 1 年。',
      '用我们今天的框架来解释：这意味着这个投资者在用什么错误的产品管理思维经营他的投资公司？',
      '以及，什么样的 CEO 视角能够克服这个偏差？'
    ],
    pageNumber: '46'
  },
  {
    id: 47,
    type: 'content',
    chapter: '教师点评 · 核心发现',
    title: '散户的行为视野不是 30 年，而是 1 年',
    content: [
      '若投资者每年评估一次组合，股权溢价的规模与前景理论参数一致',
      '这正是每天盯 K 线的错误 PM——他以为自己在做十年产品，却在用季度 DAU 指标管理长期组合'
    ],
    pageNumber: '47'
  },
  {
    id: 48,
    type: 'content',
    chapter: '教师点评 · 解药',
    title: '把每日盯盘切换为季度审视商业逻辑',
    content: '拉长评估周期：不问今天跌了多少，问这家公司的商业逻辑在过去一个季度有没有发生本质变化',
    pageNumber: '48'
  },
  {
    id: 49,
    type: 'content',
    chapter: '展示组 B · 8 分钟 · Baker, Ruback & Wurgler (2004)',
    title: '行为公司金融',
    content: [
      '展示要求：',
      '论文提出了两条路径：理性管理层应对非理性投资者，以及非理性管理层在理性市场中的决策。',
      '请用云巨头疯狂囤积 GPU 这个案例，判断当前巨头的行为更接近哪条路径？你的判断对资产配置有什么含义？'
    ],
    pageNumber: '49'
  },
  {
    id: 50,
    type: 'comparison',
    chapter: '教师点评 · 两条路径的规范含义',
    comparisons: [
      {
        left: { title: '路径一：主要是投资者非理性', desc: '应该保护管理层免受短期市场压力，让他们专注长期价值创造' },
        right: { title: '路径二：主要是管理层非理性', desc: '应该让管理层更多响应市场价格信号，市场纪律优于内部判断' }
      }
    ],
    footer: '这个问题没有标准答案——思辨过程本身就是行为金融学的精髓',
    pageNumber: '50',
    title: '两条路径的规范含义'
  },
  {
    id: 51,
    type: 'content',
    chapter: '展示组 C · 7 分钟 · 作业方向一',
    title: '算力资产的非线性配置逻辑',
    content: [
      '展示要求：',
      'NVIDIA vs. 云巨头的资本开支博弈；这部分 CapEx 究竟是进攻性资产还是防御性负债？',
      '请给出你的折旧建模结论，以及这对资产配置者的含义',
      '历史教训：2000 年光纤泡沫——Scaling Law 的假设是否成立，决定这是数字石油还是数字烂尾楼'
    ],
    pageNumber: '51'
  },
  {
    id: 52,
    type: 'content',
    chapter: '展示组 D · 7 分钟 · 作业方向二',
    title: 'AI Agent 与无人公司',
    content: [
      '展示要求：',
      '当员工人数不再能衡量公司规模时，你用什么新坐标系来定价这类资产？',
      'Seat-based 到 Outcome-based 的定价权转移，对 P/E 估值倍数的中枢意味着什么？'
    ],
    pageNumber: '52'
  },
  {
    id: 53,
    type: 'content',
    chapter: '教师点评 · 护城河的新形式',
    title: '高固定成本 + 极低边际成本',
    content: [
      '每增加一个用户，几乎是纯利润',
      '微软 Office 365 · Salesforce 的估值逻辑与传统制造业完全不同',
      'Outcome-based 定价：能证明自己创造价值的公司才能拿到这种定价权',
      '定价权从供给方向需求方转移——这是护城河的新形式'
    ],
    pageNumber: '53'
  },
  {
    id: 54,
    type: 'content',
    chapter: '收尾',
    title: '用商业思维系统性对抗不理性',
    content: [
      '这不是彻底消除情绪，而是给情绪一个更坚固的对手',
      '当你想割肉，问自己：是价格跌了，还是这条产品线的商业逻辑被证伪了？',
      '当你想追涨，问自己：我是看懂了这门生意的护城河，还是因为别人都在买？'
    ],
    pageNumber: '54'
  },
  {
    id: 55,
    type: 'cover',
    title: '资产配置不是一门学完就放下的技术\n它是一种越用越锋利、越活越复利的思维方式',
    subtitle: '每一个商业周期都是一次真实的考试',
    content: '这件事，值得你用一生去做',
    pageNumber: '55'
  },
  {
    id: 56,
    type: 'quote',
    title: '查理·芒格',
    content: '原来人们只要掌握和不停地应用所有明显而且容易学习的原理，就能够精通许许多多的领域。',
    footer: '—— 查理·芒格',
    pageNumber: '56'
  }
];
