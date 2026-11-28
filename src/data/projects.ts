export interface BiText {
  en: string;
  zh: string;
}

export type FilterGroup = 'mobile' | 'data' | 'experience';

export interface ProjectMetric {
  value: string;
  label: BiText;
}

export interface ProjectIteration {
  label: BiText;
  problem: BiText;
  solution: BiText;
  beforeImg?: string;
  afterImg?: string;
}

export interface GalleryItem {
  src: string;
  caption: BiText;
  span?: 'wide' | 'normal';
}

export interface ExhibitionInfo {
  title: BiText;
  subtitle: BiText;
  description: BiText;
  team: string;
  url: string;
}

export interface CaseStudy {
  slug: string;
  order: string;
  featured: boolean;
  filterGroup: FilterGroup;
  title: BiText;
  shortTitle: string;
  tagline: BiText;
  category: BiText;
  year: string;
  heroImage: string;
  heroAlt: string;
  role: BiText;
  timeline: string;
  deliverables: BiText;
  tools: string[];
  overview: BiText;
  metrics: ProjectMetric[];
  liveDemoUrl?: string;
  liveDemoDashboardUrl?: string;
  figmaUrl?: string;
  figmaLabel?: BiText;
  exhibition?: ExhibitionInfo;
  videoUrl?: string;
  videoPoster?: string;
  insights: { title: BiText; detail: BiText }[];
  iterations: ProjectIteration[];
  gallery: GalleryItem[];
}

export const PROJECTS: CaseStudy[] = [
  {
    slug: 'mumate',
    order: '01',
    featured: true,
    filterGroup: 'mobile',
    title: {
      en: 'MuMate — Financial Companion for Single Mothers',
      zh: 'MuMate — 单亲妈妈转型期财务陪伴应用',
    },
    shortTitle: 'MuMate',
    tagline: {
      en: 'Guiding solo-parenting transitions through simplified budgeting and privacy-first onboarding.',
      zh: '以清晰的预算引导与透明隐私授权，陪伴单亲妈妈平稳度过经济转型期。',
    },
    category: {
      en: 'Mobile Product · Grad Show 2025',
      zh: '移动端产品 · 2025 悉尼大学毕业展',
    },
    year: '2025',
    heroImage: '/images/projects/mumate/poster-3.webp',
    heroAlt: 'MuMate exhibition poster showcasing three core mobile screens for solo-parenting financial transition',
    role: {
      en: 'UX Research & Narrative Lead',
      zh: '用研负责人与方案主述',
    },
    timeline: 'Aug – Nov 2025',
    deliverables: {
      en: 'iOS Prototype, Research Synthesis, Exhibition Showcase',
      zh: 'iOS 高保真原型、调研综合、毕业展陈列物料',
    },
    tools: ['Figma', 'Think-Aloud Testing', 'SUS Scale', 'Decision Matrix'],
    overview: {
      en: 'Built around Australian Bureau of Statistics data and 10-user think-aloud testing, MuMate turns stressful household accounting into calm daily clarity. Users follow three core workflows—daily bills, child expense tracking, and savings goals—backed by explicit data-consent prompts.',
      zh: '基于澳洲统计局（ABS）家庭数据与 10 位用户的出声思考测试，MuMate 将高压的家庭记账简化为每日预算、子女开销与长期储蓄三大核心动线，并在授权前提供清晰的数据隐私说明。',
    },
    metrics: [
      { value: 'Grad Show', label: { en: '2025 ADP Exhibition ("New Ground")', zh: '入选 2025 ADP "New Ground" 毕业展' } },
      { value: '10 Users', label: { en: 'Think-Aloud & SUS Baseline (61.25)', zh: '出声思考测试与 SUS 基线 (61.25)' } },
      { value: '3 Flows', label: { en: 'Focused Budget, Goal & Report System', zh: '聚焦预算、目标与月度复盘三核心流' } },
    ],
    figmaUrl: 'https://www.figma.com/design/EQpfY7KowL6Ldi8EEs1kQd/DECO3200-Prototype?node-id=5789-2960',
    figmaLabel: { en: 'Open Figma Prototype', zh: '打开 Figma 原型' },
    exhibition: {
      title: {
        en: 'USyd ADP Graduate Exhibition 2025 — "New Ground"',
        zh: '悉尼大学 ADP 2025 年度毕业展 · "New Ground"',
      },
      subtitle: {
        en: 'Sydney School of Architecture, Design and Planning · Featured Capstone Project',
        zh: '悉尼大学建筑、设计与规划学院年度毕业设计展入选项目',
      },
      description: {
        en: 'Mumate simplifies complex money management during solo-parenting transition into Budget Analysis, Reflection Report, and Goals—pairing child profiles and bill reminders with transparent privacy, trust, and emotional support.',
        zh: '在毕业展中展示完整的移动端概念与交互逻辑：围绕预算分析、月度复盘、子女档案与账单提醒构建低压力的财务规划体验，重点强化隐私透明度与情感支持。',
      },
      team: 'Mabel Chi · Hellen Hu · Mia Wang · Kevin Huang · Daisy Ding',
      url: 'https://2025.adpgradshow.com/project/R_9wt5k53mtSbPIWx',
    },
    videoUrl: '/videos/mumate-promo.mp4',
    videoPoster: '/images/projects/mumate/poster-3.webp',
    insights: [
      {
        title: { en: 'Time Poverty Amplifies Stress', zh: '时间匮乏放大财务焦虑' },
        detail: {
          en: 'Single parents juggle unpredictable child costs and sparse time; dense charts cause immediate drop-off.',
          zh: '单亲妈妈需同时应付育儿与突发开支，繁复的多维图表极易造成认知过载与放弃使用。',
        },
      },
      {
        title: { en: 'Blind Uploads Break Trust', zh: '无解释索取流水引发不信任' },
        detail: {
          en: 'Requesting bank statements without explaining security boundaries triggered instant hesitation in testing.',
          zh: '若未先解释加密处理方式就直接要求上传银行流水，用户在首次引导时即产生退缩。',
        },
      },
      {
        title: { en: 'Dollars Over Abstract Percentages', zh: '具体金额优于抽象百分比' },
        detail: {
          en: 'Mid-fi testing showed concrete "Left to Spend" dollar figures reduced mental math fatigue compared with ratios.',
          zh: '中保真测试表明，“剩余可用金额”等具象数字比百分比更能减轻心算负担。',
        },
      },
    ],
    iterations: [
      {
        label: { en: '01 · Pruning Feature Bloat', zh: '01 · 精简过载模块' },
        problem: {
          en: 'Early multi-module dashboards scored 61.25 on SUS as peripheral community hubs distracted from urgent bills.',
          zh: '早期包含拼团等边缘模块的面板在测试中分散了注意力，导致整体 SUS 得分偏低。',
        },
        solution: {
          en: 'Consolidated navigation around four primary destinations—Home, Analysis, Goal, and Profile.',
          zh: '依据测试反馈砍掉冗余入口，重整为首页、分析、目标与个人中心四大清晰路径。',
        },
      },
      {
        label: { en: '02 · Transparent Bank Consent', zh: '02 · 前置隐私授权说明' },
        problem: {
          en: 'Testers stalled when asked to link financial records during first-run setup.',
          zh: '首次导入财务数据时，用户对数据安全与用途存在明显顾虑。',
        },
        solution: {
          en: 'Designed a dedicated "Why Bank Statement" explainer and clear data-control preferences before upload.',
          zh: '独立设计“为何需要银行流水”解释页与隐私控制开关，在授权前建立清晰安全感。',
        },
      },
    ],
    gallery: [
      {
        src: '/images/projects/mumate/poster-1.webp',
        caption: {
          en: 'Exhibition Poster 1 — Problem framing, ABS data highlights, and Target Persona',
          zh: '毕业展海报 1 — 问题定义、ABS 数据洞察与核心用户画像',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/mumate/poster-2.webp',
        caption: {
          en: 'Exhibition Poster 2 — End-to-end UI flow and core product screens',
          zh: '毕业展海报 2 — 核心交互流程与系统界面展示',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/mumate/screen-home.webp',
        caption: {
          en: 'Home — Available balance, upcoming bills, and child expense overview',
          zh: '首页仪表盘 — 可用余额、待缴账单与子女专项支出',
        },
      },
      {
        src: '/images/projects/mumate/screen-analysis.webp',
        caption: {
          en: 'Analysis — Clear category breakdowns anchored in dollar amounts',
          zh: '收支分析 — 基于具体金额的分类占比视图',
        },
      },
      {
        src: '/images/projects/mumate/screen-goal.webp',
        caption: {
          en: 'Goals — Separating emergency buffer from tuition and family plans',
          zh: '储蓄目标 — 区分应急储备与教育等长期家庭计划',
        },
      },
      {
        src: '/images/projects/mumate/screen-report.webp',
        caption: {
          en: 'Reflection Report — Encouraging monthly review without judgmental alerts',
          zh: '月度复盘 — 温和正向的财务总结反馈',
        },
      },
      {
        src: '/images/projects/mumate/screen-why-bank-statement.webp',
        caption: {
          en: 'Transparent Onboarding — Explaining how bank statements stay private',
          zh: '透明引导 — 上传流水前的数据保护与用途说明',
        },
      },
      {
        src: '/images/projects/mumate/screen-privacy.webp',
        caption: {
          en: 'Privacy Controls — Direct user governance inside Profile settings',
          zh: '隐私掌控 — 个人中心内可随时查阅与管理的数据权限',
        },
      },
    ],
  },
  {
    slug: 'cleanzone-insight',
    order: '02',
    featured: true,
    filterGroup: 'data',
    title: {
      en: 'CleanZone Insight — Smart Sensor Scheduling Dashboard',
      zh: 'CleanZone Insight — 建筑环境传感器与清洁排班系统',
    },
    shortTitle: 'CleanZone Insight',
    tagline: {
      en: 'Turning real-time CO₂, sound, and light telemetry into low-disruption cleaning schedules.',
      zh: '将实时 CO₂、噪声与光照传感器数据转化为不打扰办公的智能清洁排班决策。',
    },
    category: {
      en: 'Web Application · Data Visualisation',
      zh: 'Web 数据可视化应用 · 交互设计',
    },
    year: '2025',
    heroImage: '/images/projects/cleanzone/before-after-architecture.webp',
    heroAlt: 'Before and after usability iteration diagram for CleanZone Insight dashboard and landing page',
    role: {
      en: 'Solo Designer & Front-End Developer',
      zh: '独立设计与前端开发',
    },
    timeline: 'Mar – Jun 2025',
    deliverables: {
      en: 'Live D3.js + Chart.js App, Manager Landing Page',
      zh: 'D3.js + Chart.js 交互看板、决策者介绍页',
    },
    tools: ['D3.js v7', 'Chart.js', 'JavaScript / CSS', 'CSV Processing'],
    overview: {
      en: 'Working from one month of 5-minute CO₂, SPL, and Lux sensor logs across four office zones, I designed and coded a client-side scheduling web app. Usability tests with cleaners and managers reshaped ambiguous charts into clear shift windows.',
      zh: '基于办公楼四个区域连续一个月的 CO₂、声音与光照高频传感器日志，我独立设计与开发了可交互的排班看板，并通过保洁人员与经理的实测消除了图表误读。',
    },
    metrics: [
      { value: 'Live App', label: { en: 'Interactive Client-Side D3 & Chart.js Demo', zh: '浏览器端实时解析 CSV 与交互图表' } },
      { value: '10 Users', label: { en: '8 Frontline Cleaners & 2 Managers', zh: '8 位一线清洁员与 2 位设施经理测试' } },
      { value: '4 Zones', label: { en: 'Hourly Status & Suitability Scoring', zh: '4 大办公区按小时匹配状态与推荐分' } },
    ],
    liveDemoUrl: '/demos/cleanzone/landing.html',
    liveDemoDashboardUrl: '/demos/cleanzone/index.html',
    insights: [
      {
        title: { en: 'Percentages Confused Satisfaction', zh: '饼图百分比误导满意度认知' },
        detail: {
          en: 'Showing complaint shares on a pie chart led testers to mistake frequent complaints for high satisfaction.',
          zh: '饼图展示投诉占比时，测试者误把“高比例投诉区”当成“高满意度区域”。',
        },
      },
      {
        title: { en: 'Missing Logs Read as Zeros', zh: '缺失日志被误读为零值' },
        detail: {
          en: 'Empty weekend rows were mistaken for zero noise until explicit data-gap indicators were introduced.',
          zh: '传感器周末缺测时段易被看作“零噪声/零投诉”，因此补充了明确的数据边界提示。',
        },
      },
      {
        title: { en: 'Cleaners vs. Managers Need Split Views', zh: '执行者与管理者诉求分离' },
        detail: {
          en: 'Frontline staff needed instant go/wait signals, while managers wanted value overview before adopting tools.',
          zh: '一线保洁关注当下能否进入清理，管理者更需要独立介绍页了解降本减扰价值。',
        },
      },
    ],
    iterations: [
      {
        label: { en: '01 · Vertical List → Horizontal Heatmap', zh: '01 · 纵向长图改为横向周视图' },
        problem: {
          en: 'Tall vertical charts forced constant scrolling while comparing Monday-to-Friday time slots.',
          zh: '早期纵向排布的图例迫使用户反复上下滚动，难以比对整周工时规律。',
        },
        solution: {
          en: 'Refactored the D3 heatmap into a compact Monday–Friday × 07:00–19:00 roster with suitability tooltips.',
          zh: '重构为周一至周五横向 D3 热力矩阵，并附带悬停评分依据。',
        },
        beforeImg: '/images/projects/cleanzone/wireframes-a1.webp',
        afterImg: '/images/projects/cleanzone/before-after-architecture.webp',
      },
      {
        label: { en: '02 · Pie Chart → Ranked Raw Counts', zh: '02 · 取消饼图改用原始计数排行' },
        problem: {
          en: 'Percentage rings blurred real complaint volume across four rooms.',
          zh: '百分比环形图遮蔽了各区域真实投诉件数的差距。',
        },
        solution: {
          en: 'Replaced the pie chart with sorted zone cards displaying exact weekly totals and a 4th suitability trend line.',
          zh: '改用按投诉次数排序的条形卡片，并在历史趋势图中增加第四条推荐度曲线。',
        },
      },
    ],
    gallery: [
      {
        src: '/images/projects/cleanzone/smart-recommendations.webp',
        caption: {
          en: 'Smart Recommendations — Live weekday room state (Empty, Just Left, Working, Meeting)',
          zh: '实时建议 — 判断房间空闲、刚离开或会议中状态并给出清理提示',
        },
      },
      {
        src: '/images/projects/cleanzone/cleaning-schedule.webp',
        caption: {
          en: 'D3.js Schedule Heatmap — Zero-scroll Monday–Friday suitability matrix',
          zh: 'D3.js 周排班热力图 — 免滚动直视全周最佳与避让时段',
        },
      },
      {
        src: '/images/projects/cleanzone/historical-trends.webp',
        caption: {
          en: 'Chart.js Multi-Axis Trends — Correlating CO₂, noise, complaints, and suitability',
          zh: 'Chart.js 历史趋势图 — 联动呈现 CO₂、噪声、投诉与清洁推荐度',
        },
      },
      {
        src: '/images/projects/cleanzone/cleanliness-satisfaction.webp',
        caption: {
          en: 'Complaint Analytics — Sorted raw zone counts replacing ambiguous pie ratios',
          zh: '满意度与投诉排行 — 用直观原始次数取代易混淆的百分比饼图',
        },
      },
    ],
  },
  {
    slug: 'parkio',
    order: '03',
    featured: true,
    filterGroup: 'mobile',
    title: {
      en: 'PARKIO — Multi-Device Urban Parking Ecosystem',
      zh: 'PARKIO — 跨端城市停车体验设计',
    },
    shortTitle: 'PARKIO',
    tagline: {
      en: 'Synchronized Mobile, Landscape iPad, and CarPlay experiences built for compliant city driving.',
      zh: '面向本地交规限制，协同打造手机端、横屏 iPad 与 CarPlay 无缝衔接的找车位体验。',
    },
    category: {
      en: 'Multi-Device UX · Mobile / iPad / CarPlay',
      zh: '多端协同 UX · 手机 / iPad / CarPlay',
    },
    year: '2023',
    heroImage: '/images/projects/parkio/ipad-onboarding.webp',
    heroAlt: 'PARKIO iPad Landscape multi-screen onboarding and vehicle selection flow',
    role: {
      en: 'iPad Interaction & Motion Lead',
      zh: 'iPad 端架构与交互动效设计',
    },
    timeline: 'Aug – Nov 2023',
    deliverables: {
      en: 'Mobile + Landscape iPad + CarPlay Prototypes',
      zh: 'Mobile、横屏 iPad 与 CarPlay 高保真联动原型',
    },
    tools: ['Figma', 'Heuristic Evaluation', 'SUS Benchmarking', 'Think-Aloud'],
    overview: {
      en: 'Strict learner/provisional driver bans prohibit touching phones behind the wheel, leaving phone-only parking maps impractical mid-drive. Our team built an ecosystem uniting mobile trip prep, passenger landscape iPad bay selection, and CarPlay routing—validated by six experts and seven SUS users.',
      zh: '由于新州交规严格限制实习驾驶者触碰手机，团队构建了覆盖出发前手机检索、副驾横屏 iPad 选位与车载 CarPlay 导航的跨端方案，并经由 6 位专家启发式评估与 7 位用户实测迭代至第三版。',
    },
    metrics: [
      { value: '3 Surfaces', label: { en: 'iPhone + Landscape iPad + CarPlay', zh: 'iPhone + 横屏 iPad + CarPlay 联动' } },
      { value: '6 Experts', label: { en: 'Sequential Heuristic Walkthroughs', zh: '6 位专家走查与可用性优化' } },
      { value: '70.25%', label: { en: 'Mean SUS Score Across Iteration V3', zh: '迭代后系统可用性量表均值 70.25%' } },
    ],
    figmaUrl: 'https://www.figma.com/design/CCUTJtK5qL3hbOL6wpR6F8/2200-CAR?node-id=3-8219',
    figmaLabel: { en: 'Open Figma Prototype', zh: '打开 Figma 原型' },
    insights: [
      {
        title: { en: 'Handset Laws Require Split Surfaces', zh: '行车交规倒逼跨设备协作' },
        detail: {
          en: 'Shifting in-car selection from drivers’ phones to passenger iPads and CarPlay removes legal friction.',
          zh: '将途中选位与付账任务分流至横屏 iPad 与 CarPlay，契合安全法规限制。',
        },
      },
      {
        title: { en: 'Fear of Accidental Trip Cancellation', zh: '担心误触提前结束停车计费' },
        detail: {
          en: 'Testing revealed drivers feared one stray tap might end an active session unexpectedly.',
          zh: '用户担心误点击立即终止计费，促成了滑动结束（Slide-to-End）防误触交互。',
        },
      },
      {
        title: { en: 'Abstract Bubble Pickers Disoriented Users', zh: '抽象气泡车型页造成认知断层' },
        detail: {
          en: 'Floating onboarding bubbles lacked clear hierarchy and were replaced with direct vehicle cards.',
          zh: '早期装饰性气泡引导与停车场景缺乏关联，评审后改为直观图文车辆卡片。',
        },
      },
    ],
    iterations: [
      {
        label: { en: '01 · Portrait Scale-Up → Landscape iPad', zh: '01 · 适配车载横屏 iPad 空间架构' },
        problem: {
          en: 'Stretching phone layouts onto iPad created oversized bottom bars and wasted screen width.',
          zh: '简单拉伸手机界面到平板端导致底部栏过大、横向空间严重浪费。',
        },
        solution: {
          en: 'Rebuilt 1194×834 landscape frames with a compact left rail and split map-and-booking panels.',
          zh: '重建 1194×834 横屏框架，采用左侧导航栏与地图/车位并列分栏视图。',
        },
        beforeImg: '/images/projects/parkio/ipad-landscape-pivot.webp',
        afterImg: '/images/projects/parkio/ipad-booking.webp',
      },
      {
        label: { en: '02 · Fragmented Cards → Streamlined V3 Hub', zh: '02 · 整合车辆选择与动态底栏' },
        problem: {
          en: 'First-click tests showed hesitation between standalone vehicle pages and fragmented home cards.',
          zh: '首点击测试中，独立车型选择页打断了首页浏览连贯性。',
        },
        solution: {
          en: 'Consolidated saved vehicles into Profile and added dynamic liquid-fill timers on active bookings.',
          zh: '将常用车辆收进个人页，并在进行中状态加入动态液位倒计时与防误滑条。',
        },
        beforeImg: '/images/projects/parkio/v1-v2-home.webp',
        afterImg: '/images/projects/parkio/v3-navbar.webp',
      },
    ],
    gallery: [
      {
        src: '/images/projects/parkio/screen-welcome.webp',
        caption: {
          en: 'Mobile Onboarding — Visual vehicle selection cards with dynamic progression',
          zh: '移动端引导 — 直观车型选择卡片与清晰继续态',
        },
      },
      {
        src: '/images/projects/parkio/screen-home.webp',
        caption: {
          en: 'Home Hub — Nearby car parks, saved favourites, and street-sign decoder',
          zh: '移动端首页 — 附近停车场、常用收藏及澳洲复杂路牌速查',
        },
      },
      {
        src: '/images/projects/parkio/screen-detail.webp',
        caption: {
          en: 'Bay Details — Transparent pricing, EV/safety amenities, and reviews',
          zh: '车场详情 — 透明计费标准、配套设施与车友评价',
        },
      },
      {
        src: '/images/projects/parkio/screen-ongoing.webp',
        caption: {
          en: 'Live Session — Rising liquid ring timer and Slide-to-End safety bar',
          zh: '进行中状态 — 液位涨落计时环、延长时间与滑动防误结束控件',
        },
      },
      {
        src: '/images/projects/parkio/ipad-booking.webp',
        caption: {
          en: 'iPad Landscape Booking — Split-screen date, bay map, and slot selection',
          zh: '横屏 iPad 预订 — 左侧边栏与分屏时间车位选择',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/parkio/carplay.webp',
        caption: {
          en: 'Apple CarPlay — High-contrast glanceable route guidance',
          zh: 'Apple CarPlay — 低干扰高对比度驾驶导航视图',
        },
        span: 'wide',
      },
    ],
  },
  {
    slug: 'moonphase',
    order: '04',
    featured: true,
    filterGroup: 'experience',
    title: {
      en: 'MoonPhase (LUNE) — Co-Design Care Concept for PMDD',
      zh: 'MoonPhase (LUNE) — 经前烦躁障碍协同关怀共创系统',
    },
    shortTitle: 'MoonPhase',
    tagline: {
      en: 'Translating campus pop-up probes and metaphorical drawing into trauma-informed digital care.',
      zh: '通过校园快闪装置与隐喻绘画工作坊，共创非监视型、温和接纳的情绪协同支持体验。',
    },
    category: {
      en: 'Participatory Co-Design · Health & Care',
      zh: '参与式共创设计 · 情绪关怀体验',
    },
    year: '2025',
    heroImage: '/images/projects/moonphase/popup-poster.webp',
    heroAlt: 'Unspoken, Unseen PMDD public pop-up research poster showing campus activities and thematic takeaways',
    role: {
      en: 'Lead Workshop Facilitator & Co-Designer',
      zh: '共创工作坊主引导师与联合设计',
    },
    timeline: 'Mar – Jun 2025',
    deliverables: {
      en: 'Campus Pop-Up Exhibition, 2 Co-Design Workshops, LUNE Concept',
      zh: '校园快闪调研展、两场共创工作坊、LUNE 概念系统',
    },
    tools: ['Metaphor Drawing', 'Word-Card Probes', 'Thematic Analysis', 'Priority Matrix'],
    overview: {
      en: 'People experiencing PMDD are frequently dismissed or reduced to clinical fertility graphs. Across a 25-visitor campus pop-up and two structured co-design workshops, I facilitated lived-experience participants to surface emotional metaphors and establish explicit design red lines for LUNE.',
      zh: 'PMDD（经前烦躁障碍）群体长期面临被误解与过度病理化标签。我主导推进了 25 人次参与的校园快闪展与两轮结构化共创工作坊，通过隐喻绘画提炼真实需求并界定 LUNE 的设计边界。',
    },
    metrics: [
      { value: '25 Visitors', label: { en: 'Campus Pop-Up Interviews & Emotion Wall', zh: '校园快闪访谈与情绪墙留言收集' } },
      { value: '2 Workshops', label: { en: 'Facilitated Lived-PMDD & Caregiver Sessions', zh: '2 轮深度工作坊（患者与照护者共创）' } },
      { value: '4 Vetoes', label: { en: 'User-Defined "Unwanted Feature" Boundaries', zh: '由参与者共同否决 4 项侵扰式功能边界' } },
    ],
    insights: [
      {
        title: { en: '"Heard, Not Fixed" Support', zh: '“被倾听，而非被指导”' },
        detail: {
          en: 'Participants wanted quiet relational check-ins with loved ones rather than unsolicited medical advice.',
          zh: '参与者渴望的是轻声陪伴信号（如留一张温柔便利贴），而非说教式医疗建议。',
        },
      },
      {
        title: { en: 'Rejecting Pink Stereotypes', zh: '拒绝刻板甜美视觉与病态标签' },
        detail: {
          en: 'Co-designers vetoed stereotypical pink/floral styles and "patient" framing in favor of calm slate tones.',
          zh: '共创者明确否决粉色花卉等刻板女性视觉与“病人”字眼，偏好平静冷灰蓝色调。',
        },
      },
      {
        title: { en: 'Zero Passive Surveillance', zh: '拒绝后台全天候情绪监控' },
        detail: {
          en: 'Background typing-speed tracking felt invasive; every mood log or AI check-in must remain strictly opt-in.',
          zh: '后台追踪打字速度等被动采集机制会加剧惊恐，所有记录与 AI 对话须完全由用户主动触发。',
        },
      },
    ],
    iterations: [
      {
        label: { en: '01 · Open Brainstorm → Veto Session', zh: '01 · 增设“不想要的功能”否决机制' },
        problem: {
          en: 'Workshop 1 uncovered rich metaphors, yet open dialogue made prioritizing software boundaries difficult.',
          zh: '首轮工作坊收集了鲜活的情绪隐喻，但发散讨论尚不足以锚定产品安全红线。',
        },
        solution: {
          en: 'Structured Workshop 2 with point voting plus an explicit "Unwanted Features" veto round.',
          zh: '第二轮引入点投优先级矩阵与“不想要的功能”专项否决，确保敏感场景可控。',
        },
      },
      {
        label: { en: '02 · Passive Radar → Opt-In Signals', zh: '02 · 被动雷达转为轻量伴侣状态卡' },
        problem: {
          en: 'Automatic distress alerts triggered panic over losing emotional privacy.',
          zh: '自动向他人发送警报的设想让参与者感到隐私被曝光。',
        },
        solution: {
          en: 'Designed user-sent boundary cards and a calm low-stimulus sleep mode after 9 PM.',
          zh: '转向由本人手动发出的轻量沟通卡，并配套夜间低刺激匿名舒缓模式。',
        },
      },
    ],
    gallery: [
      {
        src: '/images/projects/moonphase/popup-poster.webp',
        caption: {
          en: 'Campus Pop-Up Synthesis — 25 visitors sharing lived experiences and emotional timelines',
          zh: '校园快闪墙综合海报 — 汇集 25 位校园参观者的匿名共鸣与访谈记录',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/moonphase/metaphor-rabbit.webp',
        caption: {
          en: 'Workshop Metaphor — "Smiling rabbit with ears pulled": masking acute internal pain',
          zh: '共创隐喻画 1 — “被拽住耳朵仍在微笑的兔子”：外显顺从与内在煎熬的反差',
        },
      },
      {
        src: '/images/projects/moonphase/metaphor-rollercoaster.webp',
        caption: {
          en: 'Workshop Metaphor — Unstoppable roller coaster representing sudden mood drops',
          zh: '共创隐喻画 2 — 无法刹车的过山车：突发情绪骤降的失控感',
        },
      },
      {
        src: '/images/projects/moonphase/metaphor-hedgehog.webp',
        caption: {
          en: 'Workshop Metaphor — Angry hedgehog in a maze: pushing loved ones away out of fear',
          zh: '共创隐喻画 3 — 迷宫里炸刺的小刺猬：害怕伤害亲近之人而筑起防线',
        },
      },
      {
        src: '/images/projects/moonphase/feature-ranking.webp',
        caption: {
          en: 'Prioritization Matrix — AI Companion Chat and Cycle Reminder ranked highest with safe guardrails',
          zh: '功能优先级矩阵 — 情绪倾诉伴侣与周期温柔提醒获最高票',
        },
      },
      {
        src: '/images/projects/moonphase/ideation-workshop-flow.webp',
        caption: {
          en: 'Six-Stage Workshop Flow — From shared context to explicit boundary vetoing',
          zh: '六阶段工作坊流程 — 从安全破冰到产品底线共创',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/moonphase/lune-feature-4.webp',
        caption: {
          en: 'LUNE Interface — Opt-in non-judgmental AI venting companion with real-world care prompts',
          zh: 'LUNE 概念页面 — 无评判倾诉空间及现实支持引导提示',
        },
      },
      {
        src: '/images/projects/moonphase/lune-feature-5.webp',
        caption: {
          en: 'LUNE Night Mode — Low-energy anonymous release without streak pressure',
          zh: 'LUNE 夜间低耗能模式 — 无每日打卡压力的匿名情绪释放',
        },
      },
    ],
  },
  {
    slug: 'fitrealm',
    order: '05',
    featured: false,
    filterGroup: 'mobile',
    title: {
      en: 'FitRealm — Privacy-Aware AR Virtual Try-On App',
      zh: 'FitRealm — 兼顾隐私授权的 AR 虚拟试衣应用',
    },
    shortTitle: 'FitRealm',
    tagline: {
      en: 'Fixing camera distrust and buried model management with a cool-toned WCAG AAA redesign.',
      zh: '通过前置相机授权与清晰的身材模型管理重构，提升虚拟试穿信任感与可访问性。',
    },
    category: {
      en: 'AR Fashion · Solo UI Redesign',
      zh: 'AR 试衣 · 个人 UI 重构作品',
    },
    year: '2024–2026',
    heroImage: '/images/projects/fitrealm/mockup-home.webp',
    heroAlt: 'FitRealm smartphone mockup showcasing minimalist cool-toned e-commerce storefront and AR entry',
    role: {
      en: 'Solo Product Designer & Researcher',
      zh: '独立产品设计师与调研',
    },
    timeline: '2024 + 2026 Figma Polish',
    deliverables: {
      en: 'User Survey (n=33), Usability Report, Rebuilt Figma Auto-Layout System',
      zh: '33 人问卷调研、可用性测试及重构版 Figma 变量原型',
    },
    tools: ['Figma Variables & Auto Layout', 'WCAG Checker', 'Think-Aloud', 'SUS Scale'],
    overview: {
      en: 'Online garment shoppers suffer high return rates from uncertain sizing. Backed by 33 surveys and usability testing (mean SUS 71.9), I uncovered camera-privacy discomfort and a hidden model manager, then rebuilt the core flow in Figma with strict WCAG AAA cool-toned tokens.',
      zh: '针对网购服饰退货痛点，结合 33 份问卷与实测评估（SUS 均值 71.9），定位了相机突兀启动与模型管理难找的问题，并在新 Figma 文件中基于 WCAG AAA 冷色调规范重建了全套 Auto Layout 交互流。',
    },
    metrics: [
      { value: '33 + 4', label: { en: 'Discovery Survey & Think-Aloud Users', zh: '33 份调研问卷与 4 位深度出声测试' } },
      { value: '71.9 SUS', label: { en: 'Baseline Guiding IA Restructure', zh: '测试基线精准定位路径断点' } },
      { value: 'WCAG AAA', label: { en: '60/30/10 Cool Periwinkle Token System', zh: '通过高对比度校验的冷调视觉规范' } },
    ],
    figmaUrl: 'https://www.figma.com/design/bxX1Luwh3IeEjKxXVKCbrt',
    figmaLabel: { en: 'Open Polished Figma Prototype', zh: '打开重构版 Figma 原型' },
    insights: [
      {
        title: { en: 'Surprise Camera Access Broke Trust', zh: '未告知开启相机引起即时警觉' },
        detail: {
          en: 'Jumping straight into live camera feed triggered discomfort; users wanted upfront consent and parametric fallback.',
          zh: '点击功能直接弹出实时取景会引发焦虑，需先告知本地处理并允许无相机输入参数。',
        },
      },
      {
        title: { en: 'Manage Models Dropped to 50%', zh: '管理已上传模型任务成功率仅 50%' },
        detail: {
          en: 'Half of testers missed the Manage Models link because it sat buried inside the upload flow.',
          zh: '半数用户未找到既往身材模型入口，主入口需上提为一级直观卡片。',
        },
      },
      {
        title: { en: 'Warm Neon Distracted from Apparel', zh: '过饱和橙色干扰服装本色判断' },
        detail: {
          en: 'Testers preferred neutral cool periwinkle accents so garment photography remained the visual anchor.',
          zh: '克制的冷雾灰蓝 60/30/10 配色能更好衬托服装本身质感，避免抢戏。',
        },
      },
    ],
    iterations: [
      {
        label: { en: '01 · Instant Camera → Upfront Consent Modal', zh: '01 · 前置 AR 权限告知与无相机替代' },
        problem: {
          en: 'Direct camera launch violated predictability and user privacy expectations.',
          zh: '突兀拉起摄像头缺乏可预期性，触犯隐私心理防线。',
        },
        solution: {
          en: 'Added a clear consent prompt explaining local mesh processing plus a quick height/shape manual mode.',
          zh: '在进入试衣工作室前增加清晰的许可确认与手工输入体型备选。',
        },
        beforeImg: '/images/projects/fitrealm/iter-privacy-ar.webp',
        afterImg: '/images/projects/fitrealm/iter-home.webp',
      },
      {
        label: { en: '02 · Buried Menu → Dedicated Model Studio', zh: '02 · 提升模型管理权重与标签可读性' },
        problem: {
          en: 'Manage Model had the lowest task rate alongside unlabeled body silhouette icons.',
          zh: '模型管理成功率为全流程最低，且早期体型剪影图标缺少文字注解。',
        },
        solution: {
          en: 'Built a dedicated Saved Models selector, clear text labels under silhouettes, and Good/Avoid upload tips.',
          zh: '独立设置模型管理入口卡片、补全剪影文字说明并加入正误拍照示范。',
        },
        beforeImg: '/images/projects/fitrealm/task-success-chart.webp',
        afterImg: '/images/projects/fitrealm/iter-body-shape.webp',
      },
    ],
    gallery: [
      {
        src: '/images/projects/fitrealm/sketches-lofi.webp',
        caption: {
          en: 'Low-Fi Sketches — Early body slider and try-on flow concepts',
          zh: '初期手绘线框 — 探索体型微调与试衣历史交互路径',
        },
      },
      {
        src: '/images/projects/fitrealm/wcag-golden-ratio.webp',
        caption: {
          en: 'Cool Color System — 60/30/10 hierarchy validated at WCAG AAA contrast',
          zh: '冷色调色彩系统 — 经 WCAG AAA 对比度检验的 60/30/10 视觉规则',
        },
      },
      {
        src: '/images/projects/fitrealm/mockup-home.webp',
        caption: {
          en: 'Storefront Mockup — Clean gallery layout letting garments stand out',
          zh: '重构首页展示 — 克制留白衬托商品服饰细节',
        },
      },
      {
        src: '/images/projects/fitrealm/mockup-upload.webp',
        caption: {
          en: 'Photo Upload Guidance — Side-by-side Good vs. Avoid examples before scan',
          zh: '模型创建页 — 图示清晰示范正确与避雷拍照姿势',
        },
      },
    ],
  },
  {
    slug: 'campus-fire-vr',
    order: '06',
    featured: false,
    filterGroup: 'experience',
    title: {
      en: 'Campus Fire VR — Interactive Emergency Training Sim',
      zh: '校园火场自救指南 — 双模式教育向 VR 逃生训练',
    },
    shortTitle: 'Campus Fire VR',
    tagline: {
      en: 'Pairing an untimed Study Model with timed A/B-tested escape choices inside Unity and SteamVR.',
      zh: '结合免计时教学模块与 A/B 实测限时逃生决策，基于 Unity 与 SteamVR 打造交互实训。',
    },
    category: {
      en: 'Educational VR · Unity & SteamVR',
      zh: '教育虚拟现实 · Unity & SteamVR',
    },
    year: '2023',
    heroImage: '/images/projects/campus-fire-vr/classroom-fire-360.webp',
    heroAlt: '360-degree VR classroom fire escape mockup showing timed branching choices and smoke cues',
    role: {
      en: 'Solo VR Designer & Unity Developer',
      zh: '独立 VR 设计与 Unity 开发',
    },
    timeline: 'Mar – May 2023',
    deliverables: {
      en: 'Playable SteamVR Build (Demo.exe), 360° Storyboards, A/B Test Study',
      zh: '可运行 SteamVR 安装包、360° 分镜设计与 A/B 测试',
    },
    tools: ['Unity Engine', 'SteamVR / HTC Vive', '360° Sketching', 'A/B Option Testing'],
    overview: {
      en: 'Surveying 37 university students showed 91.9% wanted hands-on fire training while over half struggled to judge fire size or smoke hazards. I built a two-part Unity/SteamVR simulation separating unpressured equipment practice from timed multi-ending escapes.',
      zh: '面向 37 名高校学生的调研显示 91.9% 期待沉浸式消防训练，但过半难以判断火势大小。为此我在 Unity 与 SteamVR 中开发了“零压力学习模式 + 限时实战逃生”双架构训练原型。',
    },
    metrics: [
      { value: '37 Students', label: { en: 'Pre-Design Campus Safety Survey', zh: '37 位大学生安全认知实证调研' } },
      { value: '2 Modes', label: { en: 'Study Model + Timed Rescue Simulation', zh: '学习巩固模块 + 3–5 分钟限时实战' } },
      { value: 'A/B Tested', label: { en: 'Time & Location Guidance Trade-Offs', zh: 'A/B 验证决策时间与方位提示有效性' } },
    ],
    insights: [
      {
        title: { en: 'Scaffolding Before Timed Panic', zh: '先学后考，消除盲目试错挫败感' },
        detail: {
          en: 'Beginners dropped straight into timed smoke panicked; separating Study Model built confidence.',
          zh: '直接进入火场限时倒计时会让新手手足无措，拆出独立学习模式提升了基础掌握度。',
        },
      },
      {
        title: { en: 'Time/Place Cues Preserved Agency', zh: '耗时与空间标注兼顾紧张与自主性' },
        detail: {
          en: 'A/B tests showed (-10s / -5s) labels sped up choice selection without giving away right answers.',
          zh: 'A/B 测试证实选项旁增加“-10秒 / -5秒”和楼层提示能加快高压判断，且不剧透正确答案。',
        },
      },
      {
        title: { en: 'Comfort & Sensitivity Controls Matter', zh: '强光烟雾场景需兼顾舒适度调节' },
        detail: {
          en: 'Added scene trigger warnings, countdown buffers, and brightness sliders after walkthrough feedback.',
          zh: '依据体验反馈补充了刺激场景提示、转场 3 秒缓冲与亮度调节滑块。',
        },
      },
    ],
    iterations: [
      {
        label: { en: '01 · Single Fire Sim → Dual-Module Flow', zh: '01 · 单一逃生游戏扩展为双模块架构' },
        problem: {
          en: 'Players failed basic extinguisher and wet-towel steps during timed simulations.',
          zh: '实训初期用户常在未掌握湿毛巾护口鼻或灭火器用法时即被淘汰。',
        },
        solution: {
          en: 'Moved equipment tutorials into a prerequisite Study Model feeding classroom/dorm scenarios.',
          zh: '将基础知识点与工具操作剥离进前期学习模式，作为教学、宿舍逃生的前序支架。',
        },
        beforeImg: '/images/projects/campus-fire-vr/storyboard-1.webp',
        afterImg: '/images/projects/campus-fire-vr/module-architecture.webp',
      },
      {
        label: { en: '02 · Plain Choices → Trade-Off HUD Cues', zh: '02 · 选项补充时间与空间线索提示' },
        problem: {
          en: 'Plain text options stalled players until the timer ran out.',
          zh: '无额外线索的纯文本选择让玩家陷入犹豫导致超时失败。',
        },
        solution: {
          en: 'A/B tested spatial and second-cost tags alongside collider stabilization inside Unity.',
          zh: '通过 A/B 测试验证“耗时/方位标注”优势，并同步修复了 Unity 高速移动穿墙碰撞问题。',
        },
        beforeImg: '/images/projects/campus-fire-vr/iterated-hud-sketch.webp',
        afterImg: '/images/projects/campus-fire-vr/ab-test-options.webp',
      },
    ],
    gallery: [
      {
        src: '/images/projects/campus-fire-vr/module-architecture.webp',
        caption: {
          en: 'System Architecture — Prerequisite Study Model leading into Timed Fire Rescue scenarios',
          zh: '功能架构图 — 学习巩固模块衔接教室、图书馆与宿舍四类火场救援演练',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/campus-fire-vr/menu-360.webp',
        caption: {
          en: '360° Hub Menu — Multi-language, comfort brightness, audio & scenario selector',
          zh: '360° 虚拟菜单 — 支持多语言切换、亮度舒适调节与关卡选择',
        },
      },
      {
        src: '/images/projects/campus-fire-vr/classroom-fire-360.webp',
        caption: {
          en: 'In-Scene HUD — Branching directional choices, smoke hazard, and countdown',
          zh: '火场实时交互 HUD — 烟雾氛围、路径箭头指引与实时倒计时',
        },
      },
      {
        src: '/images/projects/campus-fire-vr/storyboard-2.webp',
        caption: {
          en: 'Multi-Ending Feedback — Highlighting missed optimal steps after evacuation ends',
          zh: '多结局复盘分镜 — 结算页直观展示未选路径与正确自救复盘解析',
        },
      },
      {
        src: '/images/projects/campus-fire-vr/ab-test-options.webp',
        caption: {
          en: 'A/B Choice Study — Comparing unguided options against time-and-place tags',
          zh: 'A/B 选项对比测试 — 对比无提示与含时空线索提示的决策效率',
        },
        span: 'wide',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
