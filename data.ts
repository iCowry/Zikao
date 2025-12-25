
import { Course, CourseCategory, CourseStatus, TimelineEvent, Province, Major, UserProfile, PastPaper, UserCourseProgress, CourseResource, Question, Chapter } from './types';

// --- Helper for Textbooks ---
const tb = (name: string, author: string = "官方", publisher: string = "江苏省教育考试院", edition: string = "2024版") => ({ name, author, publisher, edition });

// --- Mock Questions ---
const MOCK_QUESTIONS_MARKETING: Question[] = [
  {
    id: 'q1',
    type: 'SINGLE',
    content: '在市场营销组合（4P）中，Promotion 指的是什么？',
    options: [
      { id: 'A', text: '产品策略' },
      { id: 'B', text: '价格策略' },
      { id: 'C', text: '渠道策略' },
      { id: 'D', text: '促销策略' }
    ],
    correctOptionId: 'D',
    explanation: '4P理论包含 Product(产品), Price(价格), Place(渠道), Promotion(促销)。'
  },
  {
    id: 'q2',
    type: 'SINGLE',
    content: '下列哪项不属于宏观环境因素？',
    options: [
      { id: 'A', text: '人口环境' },
      { id: 'B', text: '竞争者' },
      { id: 'C', text: '经济环境' },
      { id: 'D', text: '技术环境' }
    ],
    correctOptionId: 'B',
    explanation: '竞争者属于微观环境因素，宏观环境通常指人口、经济、自然、技术、政治法律和社会文化环境（PEST）。'
  },
  {
    id: 'q3',
    type: 'SINGLE',
    content: '消费者购买行为模式中的“刺激-反应”模式，中间的“黑箱”指的是？',
    options: [
      { id: 'A', text: '购买者的特征和决策过程' },
      { id: 'B', text: '企业的营销手段' },
      { id: 'C', text: '外部环境的刺激' },
      { id: 'D', text: '购买后的评价行为' }
    ],
    correctOptionId: 'A',
    explanation: '“黑箱”是指消费者心理活动过程，包括购买者特征和购买决策过程，是外界无法直接观察到的。'
  }
];

const MOCK_QUESTIONS_CS: Question[] = [
  {
    id: 'cs1',
    type: 'SINGLE',
    content: '在数据结构中，栈（Stack）的特点是？',
    options: [
      { id: 'A', text: '先进先出 (FIFO)' },
      { id: 'B', text: '后进先出 (LIFO)' },
      { id: 'C', text: '随机读取' },
      { id: 'D', text: '只允许在两端操作' }
    ],
    correctOptionId: 'B',
    explanation: '栈是一种只能在一端进行插入和删除操作的特殊线性表，遵循后进先出（LIFO）原则。'
  },
  {
    id: 'cs2',
    type: 'SINGLE',
    content: 'IP地址 192.168.1.1 属于哪一类地址？',
    options: [
      { id: 'A', text: 'A类' },
      { id: 'B', text: 'B类' },
      { id: 'C', text: 'C类' },
      { id: 'D', text: 'D类' }
    ],
    correctOptionId: 'C',
    explanation: 'C类地址范围是192.0.0.0到223.255.255.255。192.168.x.x 是常见的C类私有地址。'
  }
];

const MOCK_QUESTIONS_POLITICS: Question[] = [
  {
    id: 'pol1',
    type: 'SINGLE',
    content: '马克思主义中国化的第一次历史性飞跃是？',
    options: [
      { id: 'A', text: '毛泽东思想' },
      { id: 'B', text: '邓小平理论' },
      { id: 'C', text: '三个代表重要思想' },
      { id: 'D', text: '科学发展观' }
    ],
    correctOptionId: 'A',
    explanation: '毛泽东思想是马克思主义中国化的第一次历史性飞跃，确立了实事求是的思想路线。'
  }
];

// --- Resource Collections Templates ---

// 1. Marketing Resources
const RES_MARKETING: CourseResource[] = [
  { id: 'm1', type: 'PDF', title: '2024年4月 市场营销学真题', size: '2.5MB' },
  { id: 'm2', type: 'Note', title: '必背考点：4P与4C理论对比', size: '1.1MB' },
  { id: 'm3', type: 'Video', title: '精讲：第一章 市场营销基础 (45min)', size: '在线播放' },
  { id: 'm4', type: 'Quiz', title: '章节自测：第一章 基础概念', size: '3题', questions: MOCK_QUESTIONS_MARKETING },
  { id: 'm5', type: 'Quiz', title: '考前模拟：2023年4月卷(模拟)', size: '3题', questions: MOCK_QUESTIONS_MARKETING },
];

// 2. English Resources
const RES_ENGLISH: CourseResource[] = [
  { id: 'e1', type: 'PDF', title: '英语高频词汇表 3500词', size: '5.2MB' },
  { id: 'e2', type: 'Video', title: '语法突击：虚拟语气专讲', size: '在线播放' },
  { id: 'e3', type: 'PDF', title: '2024年4月 英语真题及解析', size: '3.8MB' },
  { id: 'e4', type: 'Note', title: '作文万能模板 (信函/图表)', size: '0.8MB' },
];

// 3. Politics/Public Resources
const RES_POLITICS: CourseResource[] = [
  { id: 'pol1', type: 'Note', title: '考前必背：时事政治100条', size: '1.5MB' },
  { id: 'pol2', type: 'PDF', title: '2024年4月 真题试卷', size: '2.0MB' },
  { id: 'pol3', type: 'Quiz', title: '每日一练：选择题专项', size: '5题', questions: MOCK_QUESTIONS_POLITICS },
];

// 4. Math Resources
const RES_MATH: CourseResource[] = [
  { id: 'ma1', type: 'Video', title: '微积分基础：极限的定义', size: '在线播放' },
  { id: 'ma2', type: 'PDF', title: '高等数学 公式大全(A4打印版)', size: '1.2MB' },
  { id: 'ma3', type: 'PDF', title: '历年计算题真题汇总', size: '3.5MB' },
  { id: 'ma4', type: 'Quiz', title: '基础自测：函数与极限', size: '2题', questions: MOCK_QUESTIONS_CS }, // Reuse CS mock structure for now
];

// 5. CS Core Resources (Programming, Network, etc.)
const RES_CS_CORE: CourseResource[] = [
  { id: 'cs1', type: 'PDF', title: '历年真题及代码题解析', size: '4.2MB' },
  { id: 'cs2', type: 'Note', title: '核心算法伪代码背诵版', size: '1.8MB' },
  { id: 'cs3', type: 'Video', title: '难点攻克：指针与内存管理', size: '在线播放' },
  { id: 'cs4', type: 'Quiz', title: '考点自测：基础概念', size: '2题', questions: MOCK_QUESTIONS_CS },
];

// 6. Network Specific Resources
const RES_NETWORK: CourseResource[] = [
  { id: 'net1', type: 'PDF', title: '2024年4月 计算机网络原理 真题', size: '2.9MB' },
  { id: 'net2', type: 'Note', title: 'OSI七层模型详解图', size: '1.5MB' },
  { id: 'net3', type: 'Video', title: '难点攻克：IP地址与子网划分', size: '在线播放' },
  { id: 'net4', type: 'Quiz', title: '模拟试题：网络层协议', size: '2题', questions: MOCK_QUESTIONS_CS },
];

// 7. Economics & Management Resources
const RES_ECON_MGMT: CourseResource[] = [
  { id: 'eco1', type: 'Note', title: '名词解释汇总(按章节)', size: '1.2MB' },
  { id: 'eco2', type: 'PDF', title: '2023-2024 真题合集', size: '5.5MB' },
  { id: 'eco3', type: 'Quiz', title: '简答题关键词自测', size: '3题', questions: MOCK_QUESTIONS_MARKETING },
];

// 8. E-commerce Specific Resources
const RES_ECOMMERCE: CourseResource[] = [
  { id: 'ec1', type: 'PDF', title: '电子商务案例分析真题', size: '2.8MB' },
  { id: 'ec2', type: 'Video', title: '实操演示：网店后台管理', size: '在线播放' },
  { id: 'ec3', type: 'Note', title: '跨境电商物流模式对比图', size: '0.9MB' },
];

// --- Mock Chapters for Marketing (00058) - Kept as example ---
const MARKETING_CHAPTERS: Chapter[] = [
  {
    id: 'ch1',
    idx: 1,
    title: '第一章 市场营销与市场营销学',
    importance: 2,
    points: [
      { id: 'kp1-1', title: '市场营销的定义', isKey: true, content: '市场营销是指个人和集体通过创造，提供出售，并同别人交换产品和价值，以获得其所需所欲之物的一种社会和管理过程。' },
      { id: 'kp1-2', title: '市场营销组合 (4P)', isKey: true, content: '4P是指产品(Product)、价格(Price)、渠道(Place)、促销(Promotion)。这是企业市场营销活动的核心。' },
    ]
  },
  {
    id: 'ch2',
    idx: 2,
    title: '第二章 市场营销环境',
    importance: 3,
    points: [
      { id: 'kp2-1', title: '微观环境', isKey: false, content: '包括企业本身、供应商、营销中间商、顾客、竞争者和公众。' },
      { id: 'kp2-2', title: '宏观环境 (PEST)', isKey: true, content: '包括人口环境、经济环境、自然环境、技术环境、政治法律环境和社会文化环境。' },
    ]
  },
  {
    id: 'ch3',
    idx: 3,
    title: '第三章 消费者市场',
    importance: 3,
    points: [
      { id: 'kp3-1', title: '消费者购买决策过程', isKey: true, content: '五阶段：确认需要 -> 信息收集 -> 备选方案评估 -> 购买决策 -> 购后行为。' },
    ]
  },
];

// --- Helper for Courses to reduce repetition ---
const createCourse = (code: string, name: string, credits: number, cat: CourseCategory, math: boolean, txt: any, tip?: string, outline?: Chapter[], resources?: CourseResource[]): Course => ({
  courseCode: code,
  courseName: name,
  credits,
  category: cat,
  isMathOrLogic: math,
  textbook: txt,
  examTip: tip || (math ? "重点练习历年真题中的计算大题，公式熟练度是关键。" : "建议构建思维导图，重点背诵简答题和论述题的关键词。"),
  outline,
  resources
});

// --- Common Public Courses ---
const C_MARX = createCourse("03709", "马克思主义基本原理概论", 4, CourseCategory.PUBLIC, false, tb("马克思主义基本原理概论", "本书编写组", "高等教育出版社"), "政治类课程，建议考前2周集中突击背诵。", undefined, RES_POLITICS);
const C_HISTORY = createCourse("03708", "中国近现代史纲要", 2, CourseCategory.PUBLIC, false, tb("中国近现代史纲要", "本书编写组", "高等教育出版社"), "按时间轴整理重大历史事件。", undefined, RES_POLITICS);
const C_ENG2 = createCourse("00015", "英语(二)", 14, CourseCategory.PUBLIC, false, tb("英语(二)自学教程", "张敬源", "外研社"), "词汇量是基础，阅读理解占比大。", undefined, RES_ENGLISH);

// --- Jiangsu New Standard Public Courses ---
const JS_XI = createCourse("15040", "习近平新时代中国特色社会主义思想概论", 3, CourseCategory.PUBLIC, false, tb("习近平新时代...", "本书编写组"), "紧跟时事政治，理解核心关键词。", undefined, RES_POLITICS);
const JS_MARX = createCourse("15044", "马克思主义基本原理", 3, CourseCategory.PUBLIC, false, tb("马克思主义基本原理", "本书编写组"), undefined, undefined, RES_POLITICS);
const JS_HIST = createCourse("15043", "中国近现代史纲要", 3, CourseCategory.PUBLIC, false, tb("中国近现代史纲要", "本书编写组"), undefined, undefined, RES_POLITICS);
const JS_ENG_UP = createCourse("13000", "英语(专升本)", 7, CourseCategory.PUBLIC, false, tb("英语(专升本)", "未知"), "相当于大学英语三级半水平。", undefined, RES_ENGLISH);
const JS_ENG_JR = createCourse("13124", "英语(专)", 7, CourseCategory.PUBLIC, false, tb("英语(专)", "未知"), undefined, undefined, RES_ENGLISH);
const JS_MAO = createCourse("15041", "毛泽东思想和中国特色社会主义理论体系概论", 3, CourseCategory.PUBLIC, false, tb("毛泽东思想...", "本书编写组"), undefined, undefined, RES_POLITICS);
const JS_MORAL = createCourse("15042", "思想道德与法治", 3, CourseCategory.PUBLIC, false, tb("思想道德与法治", "本书编写组"), undefined, undefined, RES_POLITICS);

// --- Provinces ---
export const PROVINCES: Province[] = [
  { id: 'ZJ', name: '浙江省' },
  { id: 'JS', name: '江苏省' },
];

// --- Zhejiang Majors Data ---
const ZJ_MAJORS: Major[] = [
  {
    id: 'ZJ_EC_ZK',
    name: '电子商务',
    level: '专科',
    university: '浙江工商大学',
    notes: ["1. “00018/00019 计算机应用基础”课程须参加全国计算机等级考试一级或以上考试并取得等级证书。", "2. 选考课程课程门数不得少于 4 门，不低于 16 学分。"],
    electiveSuggestion: "💡 选考建议：\n1. 推荐组合“跨境电子商务实务(3+3) + 商务数据可视化(4) + 网络新媒体(4) + 电子商务案例分析(2)”，偏重实践，易通过。",
    courses: [
      createCourse("15040", "习近平新时代中国特色社会主义思想概论", 3, CourseCategory.PUBLIC, false, tb("习近平新时代...", "本书编写组"), undefined, undefined, RES_POLITICS),
      createCourse("15041", "毛泽东思想和中国特色社会主义理论体系概论", 3, CourseCategory.PUBLIC, false, tb("毛泽东思想...", "本书编写组"), undefined, undefined, RES_POLITICS),
      createCourse("15042", "思想道德与法治", 3, CourseCategory.PUBLIC, false, tb("思想道德与法治", "本书编写组"), undefined, undefined, RES_POLITICS),
      createCourse("13124", "英语（专）", 7, CourseCategory.PUBLIC, false, tb("英语（专）", "未知"), undefined, undefined, RES_ENGLISH),
      createCourse("13125", "高等数学（经管类）", 6, CourseCategory.PUBLIC, true, tb("高等数学（经管类）", "未知"), "微积分是难点，建议听网课学习，不要只看书。", undefined, RES_MATH),
      createCourse("00018", "计算机应用基础", 2, CourseCategory.CORE, true, tb("计算机应用基础", "赵守香"), "上机操作题多练，Word和Excel的快捷键要熟记。", undefined, RES_CS_CORE),
      createCourse("00019", "计算机应用基础（实践）", 2, CourseCategory.CORE, true, tb("计算机应用基础", "赵守香"), undefined, undefined, RES_CS_CORE),
      createCourse("13886", "经济学原理（初级）", 5, CourseCategory.CORE, true, tb("经济学原理", "未知"), "理解供需曲线，宏观经济指标的计算。", undefined, RES_ECON_MGMT),
      createCourse("13126", "管理学原理（初级）", 5, CourseCategory.CORE, false, tb("管理学原理", "未知"), undefined, undefined, RES_ECON_MGMT),
      createCourse("00041", "基础会计学", 5, CourseCategory.CORE, true, tb("基础会计学", "徐怿"), "借贷记账法是核心，分录题必须满分。", undefined, RES_ECON_MGMT),
      createCourse("00058", "市场营销学", 5, CourseCategory.CORE, false, tb("市场营销学", "毕克贵"), "案例分析题多结合4P理论回答。", MARKETING_CHAPTERS, RES_MARKETING),
      createCourse("00896", "电子商务概论", 4, CourseCategory.CORE, false, tb("电子商务概论", "程大为"), undefined, undefined, RES_ECOMMERCE),
      createCourse("00897", "电子商务概论（实践）", 2, CourseCategory.CORE, false, tb("电子商务概论", "程大为"), undefined, undefined, RES_ECOMMERCE),
      createCourse("13167", "网页设计与制作", 4, CourseCategory.CORE, true, tb("网页设计与制作", "于淼"), undefined, undefined, RES_CS_CORE),
      createCourse("13168", "网页设计与制作（实践）", 1, CourseCategory.CORE, true, tb("网页设计与制作", "于淼"), undefined, undefined, RES_CS_CORE),
      createCourse("00902", "电子商务案例分析", 2, CourseCategory.ELECTIVE, false, tb("电子商务案例分析", "赵廷选"), undefined, undefined, RES_ECOMMERCE),
      createCourse("00903", "电子商务案例分析（实践）", 3, CourseCategory.ELECTIVE, false, tb("电子商务案例分析", "赵廷选"), undefined, undefined, RES_ECOMMERCE),
      createCourse("13949", "跨境电子商务实务", 3, CourseCategory.ELECTIVE, false, tb("跨境电子商务实务", "未知"), undefined, undefined, RES_ECOMMERCE),
      createCourse("13950", "跨境电子商务实务（实践）", 3, CourseCategory.ELECTIVE, false, tb("跨境电子商务实务", "未知"), undefined, undefined, RES_ECOMMERCE),
      createCourse("13476", "电子商务法", 3, CourseCategory.ELECTIVE, false, tb("电子商务法", "未知"), undefined, undefined, RES_ECOMMERCE),
      createCourse("00893", "市场信息学", 5, CourseCategory.ELECTIVE, false, tb("市场信息学", "杨青"), undefined, undefined, RES_ECON_MGMT),
      createCourse("03874", "商务谈判", 4, CourseCategory.ELECTIVE, false, tb("商务谈判", "贺爱忠"), undefined, undefined, RES_ECON_MGMT),
    ]
  },
  {
    id: 'ZJ_ACC_BK',
    name: '会计学',
    level: '本科',
    university: '浙江财经大学',
    courses: [
      C_MARX, C_HISTORY, C_ENG2,
      createCourse("00058", "市场营销学", 5, CourseCategory.CORE, false, tb("市场营销学", "毕克贵"), undefined, MARKETING_CHAPTERS, RES_MARKETING),
      createCourse("00162", "会计制度设计", 5, CourseCategory.CORE, false, tb("会计制度设计", "王本哲"), undefined, undefined, RES_ECON_MGMT),
      createCourse("00150", "金融理论与实务", 6, CourseCategory.CORE, true, tb("金融理论与实务", "贾玉革"), undefined, undefined, RES_ECON_MGMT),
      createCourse("00159", "高级财务会计", 6, CourseCategory.CORE, true, tb("高级财务会计", "李大诚"), undefined, undefined, RES_ECON_MGMT),
      createCourse("00160", "审计学", 4, CourseCategory.CORE, true, tb("审计学", "丁瑞玲"), undefined, undefined, RES_ECON_MGMT),
      createCourse("00158", "资产评估", 4, CourseCategory.ELECTIVE, true, tb("资产评估", "刘玉平"), undefined, undefined, RES_ECON_MGMT),
      createCourse("04184", "线性代数(经管类)", 4, CourseCategory.PUBLIC, true, tb("线性代数", "刘玉由"), undefined, undefined, RES_MATH)
    ]
  }
];

const JS_MAJORS: Major[] = [
  {
    id: 'JS_NET_BK',
    name: '网络工程',
    level: '本科',
    university: '南京航空航天大学',
    notes: [
      "1. 选考英语者，可不考“00321 中国文化概论”等选考课；不考英语者，须在选考课中补足14学分。",
      "2. 实践环节考核在理论考试合格后进行。"
    ],
    electiveSuggestion: "💡 选考建议：\n建议选考“00023 高等数学(工本)”和“04741 计算机网络原理”作为核心打底。不考英语的同学，可以用“00321 中国文化概论”和“27108 多媒体技术”来顶替英语学分。",
    courses: [
      JS_XI, JS_HIST, JS_MARX, JS_ENG_UP,
      createCourse("00023", "高等数学(工本)", 10, CourseCategory.CORE, true, tb("高等数学(工本)"), undefined, undefined, RES_MATH),
      createCourse("02324", "离散数学", 4, CourseCategory.CORE, true, tb("离散数学"), undefined, undefined, RES_MATH),
      createCourse("04737", "C++程序设计", 3, CourseCategory.CORE, true, tb("C++程序设计"), undefined, undefined, RES_CS_CORE),
      createCourse("04738", "C++程序设计(实践)", 2, CourseCategory.CORE, true, tb("C++程序设计"), undefined, undefined, RES_CS_CORE),
      createCourse("13003", "数据结构与算法", 4, CourseCategory.CORE, true, tb("数据结构与算法"), "重点掌握链表、树、图的遍历算法，手写代码是必考。", undefined, RES_CS_CORE),
      createCourse("13004", "数据结构与算法(实践)", 2, CourseCategory.CORE, true, tb("数据结构与算法"), undefined, undefined, RES_CS_CORE),
      createCourse("04741", "计算机网络原理", 4, CourseCategory.CORE, true, tb("计算机网络原理"), "OSI七层模型和TCP/IP四层模型是核心，IP地址计算必考。", undefined, RES_NETWORK),
      createCourse("14341", "网络工程原理与实践", 4, CourseCategory.CORE, true, tb("网络工程原理与实践"), undefined, undefined, RES_NETWORK),
      createCourse("14342", "网络工程原理与实践(实践)", 1, CourseCategory.CORE, true, tb("网络工程原理与实践"), undefined, undefined, RES_NETWORK),
      createCourse("04747", "Java语言程序设计(一)", 3, CourseCategory.CORE, true, tb("Java语言程序设计"), undefined, undefined, RES_CS_CORE),
      createCourse("04748", "Java语言程序设计(一)(实践)", 1, CourseCategory.CORE, true, tb("Java语言程序设计"), undefined, undefined, RES_CS_CORE),
      createCourse("04735", "数据库系统原理", 4, CourseCategory.CORE, true, tb("数据库系统原理"), "SQL查询语句编写，范式理论分析。", undefined, RES_CS_CORE),
      createCourse("04736", "数据库系统原理(实践)", 2, CourseCategory.CORE, true, tb("数据库系统原理"), undefined, undefined, RES_CS_CORE),
      createCourse("02335", "网络操作系统", 5, CourseCategory.CORE, true, tb("网络操作系统"), undefined, undefined, RES_CS_CORE),
      createCourse("04751", "计算机网络安全", 3, CourseCategory.CORE, true, tb("计算机网络安全"), undefined, undefined, RES_NETWORK),
      createCourse("14352", "网页设计与网站建设", 4, CourseCategory.CORE, true, tb("网页设计与网站建设"), undefined, undefined, RES_CS_CORE),
      createCourse("14353", "网页设计与网站建设(实践)", 1, CourseCategory.CORE, true, tb("网页设计与网站建设"), undefined, undefined, RES_CS_CORE),
      createCourse("00321", "中国文化概论", 5, CourseCategory.ELECTIVE, false, tb("中国文化概论"), undefined, undefined, RES_POLITICS),
      createCourse("27108", "多媒体技术", 5, CourseCategory.ELECTIVE, true, tb("多媒体技术"), undefined, undefined, RES_CS_CORE),
      createCourse("14977", "网络工程毕业设计", 0, CourseCategory.PRACTICAL, false, tb("无"), undefined, undefined, []),
    ]
  },
  {
    id: 'JS_LAW_BK',
    name: '法学',
    level: '本科',
    university: '苏州大学',
    courses: [
      JS_XI, JS_HIST, JS_MARX, JS_ENG_UP,
      createCourse("00227", "公司法", 4, CourseCategory.CORE, false, tb("公司法"), undefined, undefined, RES_POLITICS),
      createCourse("00230", "合同法", 5, CourseCategory.CORE, false, tb("合同法"), undefined, undefined, RES_POLITICS),
      createCourse("14081", "侵权责任法", 4, CourseCategory.CORE, false, tb("侵权责任法"), undefined, undefined, RES_POLITICS),
      createCourse("13702", "国际经济法", 6, CourseCategory.CORE, false, tb("国际经济法"), undefined, undefined, RES_POLITICS),
      createCourse("14392", "物权法", 3, CourseCategory.CORE, false, tb("物权法"), undefined, undefined, RES_POLITICS),
      createCourse("00220", "行政法与行政诉讼法", 5, CourseCategory.CORE, false, tb("行政法与行政诉讼法"), undefined, undefined, RES_POLITICS),
      createCourse("00226", "知识产权法", 4, CourseCategory.CORE, false, tb("知识产权法"), undefined, undefined, RES_POLITICS),
      createCourse("13969", "劳动和社会保障法", 4, CourseCategory.CORE, false, tb("劳动和社会保障法"), undefined, undefined, RES_POLITICS),
      createCourse("13749", "环境资源法学", 4, CourseCategory.CORE, false, tb("环境资源法学"), undefined, undefined, RES_POLITICS),
      createCourse("00249", "国际私法", 4, CourseCategory.CORE, false, tb("国际私法"), undefined, undefined, RES_POLITICS),
      createCourse("00229", "证据法学", 6, CourseCategory.CORE, false, tb("证据法学"), undefined, undefined, RES_POLITICS),
      createCourse("13144", "犯罪学", 6, CourseCategory.CORE, false, tb("犯罪学"), undefined, undefined, RES_POLITICS),
      createCourse("00247", "国际法", 6, CourseCategory.CORE, false, tb("国际法"), undefined, undefined, RES_POLITICS),
      createCourse("05678", "金融法", 4, CourseCategory.ELECTIVE, false, tb("金融法"), undefined, undefined, RES_POLITICS),
      createCourse("14850", "法学毕业论文", 0, CourseCategory.PRACTICAL, false, tb("无"), undefined, undefined, [])
    ]
  }
];

// Reconstruct full majors list
export const MAJORS: Major[] = [...ZJ_MAJORS, ...JS_MAJORS];

export const INITIAL_USERS: UserProfile[] = [
  { 
    id: 'user_1', 
    nickname: '自考奋斗者', 
    enrolledMajors: [
      { majorId: 'ZJ_EC_ZK', provinceId: 'ZJ' },
      { majorId: 'JS_NET_BK', provinceId: 'JS' }
    ]
  }
];

// Mock Progress - Updated to single user with merged records
export const INITIAL_USER_PROGRESS: Record<string, Record<string, UserCourseProgress>> = {
  'user_1': { 
    // ZJ E-commerce (Junior) Progress
    '15042': { status: CourseStatus.PASSED, score: 82, records: [{ id: '2', date: '2024-04', score: 82 }] }, // Moral
    '00018': { status: CourseStatus.PASSED, score: 90, records: [{ id: '3', date: '2023-10', score: 90 }] }, // Computer Basics
    '00041': { status: CourseStatus.FAILED, score: 55, records: [{ id: '4', date: '2023-10', score: 55 }] }, // Basic Accounting (Failed)
    '00058': { status: CourseStatus.PREPARING, records: [] }, // Marketing
    '00896': { status: CourseStatus.PREPARING, records: [] }, // E-commerce Intro
    
    // JS Network Engineering (Bachelor) Progress
    '15040': { status: CourseStatus.PASSED, score: 88, records: [{ id: '11', date: '2024-01', score: 88 }] }, // Xi Thought (Shared)
    '15043': { status: CourseStatus.PASSED, score: 72, records: [{ id: '12', date: '2024-01', score: 72 }] }, // History
    '00023': { status: CourseStatus.FAILED, score: 45, records: [{ id: '13', date: '2024-04', score: 45 }] }, // High Math (Failed)
    '04741': { status: CourseStatus.PASSED, score: 65, records: [{ id: '14', date: '2024-04', score: 65 }] }, // Network Principles
    '04735': { status: CourseStatus.PREPARING, records: [] }, // Database
    '13003': { status: CourseStatus.PREPARING, records: [] }, // Data Struct
  }
};

// ... (Rest of timeline/mock data remains valid)
const ZJ_TIMELINE: TimelineEvent[] = [
  { id: 'zj_1', date: '2025年1月', title: '浙江省 - 4月考试通知', description: '关注浙江省教育考试院官网，查阅报考简章。', isUpcoming: false },
  { id: 'zj_2', date: '2025年1月上旬', title: '课程报考/教材预订', description: '登录自学考试信息网进行选课和缴费。', isUpcoming: false },
  { id: 'zj_3', date: '2025年4月12-13日', title: '全国统考', description: '携带准考证、身份证、2B铅笔、黑色签字笔参考。', isUpcoming: true, exactDate: new Date('2025-04-12T09:00:00') },
  { id: 'zj_4', date: '2025年5月中旬', title: '成绩查询', description: '查询考试成绩，制定下半年计划。', isUpcoming: true }
];

const JS_TIMELINE: TimelineEvent[] = [
  { id: 'js_1', date: '2024年12月1日', title: '江苏省 - 1月考试报考', description: '江苏省增考报名时间较早，请留意官网。', isUpcoming: false },
  { id: 'js_2', date: '2025年1月6-7日', title: '1月省考（增考）', description: '江苏省特有的增考机会。', isUpcoming: false },
  { id: 'js_3', date: '2025年3月1日', title: '4月统考报考', description: '登录江苏省教育考试院进行报考。', isUpcoming: true, exactDate: new Date('2025-03-01T09:00:00') },
  { id: 'js_4', date: '2025年4月12-13日', title: '全国统考', description: '注意考场纪律，诚信考试。', isUpcoming: true, exactDate: new Date('2025-04-12T09:00:00') }
];

export const TIMELINES: Record<string, TimelineEvent[]> = {
  'ZJ': ZJ_TIMELINE,
  'JS': JS_TIMELINE,
};

export const MOCK_COMMENTS = [
  { id: 1, user: '考友_9527', avatar: 'https://picsum.photos/50/50?random=1', content: '这门课计算题比较多，一定要多刷真题！', time: '2小时前' },
  { id: 2, user: '上岸在即', avatar: 'https://picsum.photos/50/50?random=2', content: '书上的案例要仔细看，简答题经常考书上的例子。', time: '1天前' },
  { id: 3, user: '小葵花', avatar: 'https://picsum.photos/50/50?random=3', content: '有没有人组队背书？一个人太难坚持了。', time: '3天前' },
];

// Expanded Paper Library
export const INITIAL_PAPERS: PastPaper[] = [
  { id: 'p_00058_2404', title: '2024年4月 市场营销学', year: '2024.04', courseCode: '00058', courseName: '市场营销学', size: '2.4MB', uploadDate: '2024-05-20' },
  { id: 'p_04741_2404', title: '2024年4月 计算机网络原理', year: '2024.04', courseCode: '04741', courseName: '计算机网络原理', size: '3.0MB', uploadDate: '2024-05-22' },
  { id: 'p_00015_2404', title: '2024年4月 英语(二)', year: '2024.04', courseCode: '00015', courseName: '英语(二)', size: '4.1MB', uploadDate: '2024-05-25' },
  { id: 'p_13000_2404', title: '2024年4月 英语(专升本)', year: '2024.04', courseCode: '13000', courseName: '英语(专升本)', size: '4.0MB', uploadDate: '2024-05-26' },
  { id: 'p_04184_2404', title: '2024年4月 线性代数(经管类)', year: '2024.04', courseCode: '04184', courseName: '线性代数(经管类)', size: '1.8MB', uploadDate: '2024-05-18' },
  { id: 'p_03708_2404', title: '2024年4月 中国近现代史纲要', year: '2024.04', courseCode: '03708', courseName: '中国近现代史纲要', size: '2.5MB', uploadDate: '2024-05-19' },
  { id: 'p_15043_2404', title: '2024年4月 中国近现代史纲要(新)', year: '2024.04', courseCode: '15043', courseName: '中国近现代史纲要', size: '2.5MB', uploadDate: '2024-05-19' },
  { id: 'p_00398_2404', title: '2024年4月 学前教育原理', year: '2024.04', courseCode: '00398', courseName: '学前教育原理', size: '2.0MB', uploadDate: '2024-05-20' },
  { id: 'p_00249_2404', title: '2024年4月 国际私法', year: '2024.04', courseCode: '00249', courseName: '国际私法', size: '2.3MB', uploadDate: '2024-05-21' }
];
