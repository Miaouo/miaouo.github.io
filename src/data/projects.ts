export interface BiText {
  en: string;
  zh: string;
}

export type FilterGroup = 'product' | 'data' | 'spatial';
export type IterationStage = 'early' | 'testing' | 'final';

export interface ProjectTheme {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  primary: string;
  primaryInk: string;
  secondary: string;
  accent: string;
  border: string;
  particleColors: string[];
  isDark?: boolean;
}

export interface ProjectMetric {
  value: string;
  label: BiText;
}

export interface IterationImage {
  src: string;
  captionEn: string;
  captionZh: string;
}

export interface ProcessVideo {
  src: string;
  poster?: string;
  captionEn: string;
  captionZh: string;
}

export interface ProjectIteration {
  stage: IterationStage;
  label: BiText;
  summary: BiText;
  evidence: BiText;
  images: IterationImage[];
  videos?: ProcessVideo[];
}

export interface GalleryItem {
  src: string;
  caption: BiText;
  span?: 'wide' | 'normal' | 'tall' | 'phone';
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
  course: string;
  featured: boolean;
  filterGroup: FilterGroup;
  theme: ProjectTheme;
  title: BiText;
  shortTitle: string;
  tagline: BiText;
  category: BiText;
  year: string;
  heroImage: string;
  cardImage: string;
  secondaryPreview: string;
  heroOrientation?: 'landscape' | 'portrait';
  heroAlt: string;
  role: BiText;
  timeline: string;
  deliverables: BiText;
  tools: string[];
  problem: BiText;
  approach: BiText;
  metrics: ProjectMetric[];
  liveDemoUrl?: string;
  liveDemoDashboardUrl?: string;
  figmaUrl?: string;
  figmaLabel?: BiText;
  downloadUrl?: string;
  downloadLabel?: BiText;
  exhibition?: ExhibitionInfo;
  videoUrl?: string;
  videoPoster?: string;
  processIntro: BiText;
  iterations: ProjectIteration[];
  processGallery: GalleryItem[];
}

export const PROJECTS: CaseStudy[] = [
  {
    slug: 'mumate',
    order: '01',
    course: 'DECO3200',
    featured: true,
    filterGroup: 'product',
    theme: {
      bg: '#F8FCFF',
      surface: '#FFFFFF',
      ink: '#111111',
      muted: '#52606D',
      primary: '#1C7FA8',
      primaryInk: '#FFFFFF',
      secondary: '#8FD0F4',
      accent: '#FEF9D7',
      border: '#D6ECFA',
      particleColors: ['#8FD0F4', '#FEF9D7', '#3CA6B8', '#111111'],
    },
    title: {
      en: 'MuMate: Financial Companion for Single Mothers',
      zh: 'MuMate：单亲妈妈转型期财务陪伴应用',
    },
    shortTitle: 'MuMate',
    tagline: {
      en: 'Guided budgeting and plain-language bank privacy onboarding for solo-parenting transitions.',
      zh: '面向单亲妈妈转型期的轻量化预算梳理与透明隐私引导。',
    },
    category: {
      en: 'Mobile Product · Grad Show 2025',
      zh: '移动端产品 · 2025 毕业展作品',
    },
    year: '2025',
    heroImage: '/images/projects/mumate/poster-3.webp',
    cardImage: '/images/projects/mumate/card-cover.webp',
    secondaryPreview: '/images/projects/mumate/gradshow-book.webp',
    heroOrientation: 'portrait',
    heroAlt: 'MuMate exhibition poster showcasing mobile screens',
    role: {
      en: 'Interaction & Visual Designer (Profile & Privacy UX, Promo Video)',
      zh: '交互与视觉设计师（个人页与隐私模块、宣传片）',
    },
    timeline: 'Aug – Nov 2025',
    deliverables: {
      en: 'Figma Prototype, ABS Triangulation, ADP Grad Show Showcase',
      zh: 'Figma 交互原型、ABS 数据验证、ADP 毕业展展陈',
    },
    tools: ['Figma', 'Think-Aloud Testing', 'Decision Matrix', 'Promo Film'],
    problem: {
      en: 'Across ~1.23M Australian single-parent families (79.8% led by mothers, 22% housing stress vs. 6.9% in two-parent homes), standard finance apps demand dense chart reading and ask for bank data without explanation.',
      zh: '澳洲约 123 万单亲家庭中 79.8% 由母亲承担（住房压力达 22%），传统记账工具充斥复杂图表，且常在未作说明时直接索取银行流水。',
    },
    approach: {
      en: 'Triangulated ABS data with parent-forum ethnography, merged two A1b concepts via decision matrix, and ran 10-peer Think-Aloud testing to focus on 4 modules plus Reflection.',
      zh: '结合澳洲统计局数据与单亲社群观察，通过决策矩阵收束方案，并在 10 人出声思考测试后精简为四大核心模块。',
    },
    metrics: [
      { value: 'Grad Show', label: { en: '2025 ADP "New Ground" (Carriageworks)', zh: '入选 2025 ADP 毕业展' } },
      { value: '79.8%', label: { en: 'Single-Parent Homes Led by Mothers (ABS)', zh: '澳洲单亲家庭母亲占比' } },
      { value: '4 Modules', label: { en: 'Home, Analysis, Goals & Profile', zh: '精简为四大核心模块' } },
    ],
    figmaUrl:
      'https://www.figma.com/proto/EQpfY7KowL6Ldi8EEs1kQd/DECO3200-Prototype?node-id=5789-10784&t=vQRR7LQoiZdARVjx-1&scaling=min-zoom&content-scaling=fixed&page-id=5789%3A2960&starting-point-node-id=5789%3A10784&show-proto-sidebar=1',
    figmaLabel: { en: 'Play Figma Prototype', zh: '体验 Figma 交互原型' },
    exhibition: {
      title: { en: 'USyd ADP Graduate Exhibition 2025', zh: '悉尼大学 ADP 2025 年度毕业展' },
      subtitle: { en: '"New Ground" · Carriageworks, Sydney', zh: '"New Ground" · 悉尼 Carriageworks 展馆' },
      description: { en: 'Exhibited live with printed catalogue feature.', zh: '于 Carriageworks 现场展陈并收录入毕业展画册。' },
      team: 'Mabel Chi · Hellen Hu · Mia Wang · Kevin Huang · Daisy Ding',
      url: 'https://2025.adpgradshow.com/project/R_9wt5k53mtSbPIWx',
    },
    videoUrl: '/videos/mumate-promo.mp4',
    videoPoster: '/images/projects/mumate/card-cover.webp',
    processIntro: {
      en: 'From A1b single-mother transition research, triangulation & personas to 10-peer Think-Aloud simplification and Carriageworks exhibition.',
      zh: '记录从 A1b 单亲妈妈转型期调研与人物画像、10 人出声思考测试到毕业展落地的完整迭代。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Single-Mother Transition Research & Personas', zh: '01 · 单亲妈妈转型期调研、三角验证与人物画像' },
        summary: {
          en: 'Synthesized OECD/ABS family data, online ethnography, and assumption triangulation to focus on 25–44 mothers facing sudden solo transition.',
          zh: '结合 OECD 与澳洲统计数据、线上民族志与假设三角验证，聚焦 25–44 岁突遭身份转型的单亲妈妈。',
        },
        evidence: {
          en: 'Built grounded personas balancing sudden income drops, childcare bills, and cross-cultural isolation before wireframing.',
          zh: '在画线框前先用真实人物画像锚定收入骤降、育儿开支与孤独感三大痛点。',
        },
        images: [
          { src: '/images/projects/mumate/a1b-research-facts.webp', captionEn: 'A1b Research: Single-parent demographics & financial strain', captionZh: 'A1b 调研：单亲家庭比例与财务压力事实' },
          { src: '/images/projects/mumate/a1b-triangulation.webp', captionEn: 'Assumption prioritization & multi-source triangulation', captionZh: '核心假设优先级与多源三角验证' },
          { src: '/images/projects/mumate/a1b-persona.webp', captionEn: 'Grounded persona: Daily trade-offs under financial stress', captionZh: '典型人物画像：高压下的日常财务权衡' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · Lo-Fi → Mid-Fi → Hi-Fi Iterations & Privacy Onboarding', zh: '02 · 低保真 → 中高保真演进与前置隐私引导' },
        summary: {
          en: 'Iterated from early Canva low-fi screens (removing off-target Bulk-Buy & To-Do lists) through mid-fi Think-Aloud testing (n=10) into high-fi child budgets and plain-language bank consent.',
          zh: '从初代低保真线框剔除偏离核心的团购与待办列表，经 10 人出声思考测试迭代为高保真子女专属预算与前置隐私引导。',
        },
        evidence: {
          en: 'Added onboarding guidance, moved emergency funds into flexible categories, and replaced stressful alerts with calm monthly reflection.',
          zh: '新增引导页与“为何需要银行流水”说明，把应急金纳入灵活分类并强化母子情感联结。',
        },
        images: [
          { src: '/images/projects/mumate/iter-1-lofi-midfi.webp', captionEn: '1st Iteration (Low → Mid-Fi): Removing Bulk-Buy & adding onboarding', captionZh: '第一轮迭代（低→中保真）：精简冗余功能并增加引导' },
          { src: '/images/projects/mumate/iter-2-midfi-hifi.webp', captionEn: '2nd Iteration (Mid → High-Fi): Child profiles & contextual budget tips', captionZh: '第二轮迭代（中→高保真）：子女档案与情景化预算提示' },
          { src: '/images/projects/mumate/iter-3-before-after.webp', captionEn: 'Before & After UI details: Family budgets, bills & monthly reports', captionZh: '测试前后界面细节对比：子女预算、账单与月度报告' },
          { src: '/images/projects/mumate/process-1-insights.webp', captionEn: '10-Peer Think-Aloud insights & module prioritization', captionZh: '10 人出声思考测试洞察与模块收敛' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · Onboarding, Child Profiles & Grad Show', zh: '03 · 引导定稿、子女档案与毕业展' },
        summary: {
          en: 'Refined calm onboarding, child-specific expense tracking, and monthly reflection reports.',
          zh: '完善分步引导、子女专属分类账目与月度复盘报告，完成毕业展物料。',
        },
        evidence: {
          en: 'Exhibited at 2025 USyd ADP Graduate Show ("New Ground") at Carriageworks.',
          zh: '作品正式参展 2025 悉尼大学 ADP 毕业展并收录入印刷画册。',
        },
        images: [
          { src: '/images/projects/mumate/process-2-onboarding.webp', captionEn: 'Guided onboarding sequence', captionZh: '轻量化引导流程定稿' },
          { src: '/images/projects/mumate/process-5-new-features.webp', captionEn: 'Child profiles & privacy controls', captionZh: '子女档案与隐私控制细化' },
          { src: '/images/projects/mumate/gradshow-book.webp', captionEn: 'Printed spread in ADP Grad Show 2025 book', captionZh: '2025 ADP 毕业展印刷画册实拍' },
          { src: '/images/projects/mumate/gradshow-booth.webp', captionEn: 'Carriageworks exhibition booth', captionZh: 'Carriageworks 实体展位' },
        ],
      },
    ],
    processGallery: [],
  },
  {
    slug: 'cleanzone-insight',
    order: '02',
    course: 'DECO3100',
    featured: true,
    filterGroup: 'data',
    theme: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      ink: '#0F172A',
      muted: '#475569',
      primary: '#4F46E5',
      primaryInk: '#FFFFFF',
      secondary: '#10B981',
      accent: '#E0F0FF',
      border: '#E2E8F0',
      particleColors: ['#4F46E5', '#10B981', '#E0F0FF', '#1E293B'],
    },
    title: {
      en: 'CleanZone Insight: Sensor-Driven Cleaning Scheduler',
      zh: 'CleanZone Insight：环境传感器驱动的清洁排班看板',
    },
    shortTitle: 'CleanZone',
    tagline: {
      en: 'Turning 5-minute CO2, sound, and light logs into clear cleaning windows for 4 office zones.',
      zh: '将 4 个办公区每 5 分钟记录的 CO2、噪声与光照数据，转化为清晰直观的清洁排班窗口。',
    },
    category: {
      en: 'Data Visualisation · Solo Web App',
      zh: '数据可视化 · 独立前端项目',
    },
    year: '2025',
    heroImage: '/images/projects/cleanzone/cover-showcase.webp',
    cardImage: '/images/projects/cleanzone/cover-showcase.webp',
    secondaryPreview: '/images/projects/cleanzone/smart-recommendations.webp',
    heroOrientation: 'landscape',
    heroAlt: 'CleanZone Insight web application landing page and sensor scheduling preview',
    role: {
      en: 'Solo Designer & Front-End Developer (D3.js, Chart.js, Plotly)',
      zh: '独立交互设计与前端开发（D3.js / Chart.js / Plotly）',
    },
    timeline: 'Mar – Jun 2025',
    deliverables: {
      en: 'Live Multi-Page Web App, A1 Hand Wireframes, 10-Peer Role-Play Testing',
      zh: '可运行多页面 Web 应用、A1 手绘线框、10 人角色扮演测试',
    },
    tools: ['HTML / CSS / JS', 'D3.js', 'Chart.js', 'Plotly'],
    problem: {
      en: 'Fixed cleaning rounds interrupt busy office staff and waste effort in empty rooms, while raw SAMBA sensor CSVs are unreadable for cleaning teams.',
      zh: '固定时间清扫常在办公高峰打扰员工，而原始传感器 CSV 日志对一线清洁团队而言难以直接阅读。',
    },
    approach: {
      en: 'Aggregated 1 month of 5-minute sensor logs across 4 zones, built a live browser dashboard, and tested it with 10 role-play peers (8 cleaner, 2 manager roles).',
      zh: '聚合整月 5 分钟级传感数据，独立用 JS 与图表库搭建实机看板，并邀请 10 位同伴分别扮演清洁员（8）与经理（2）进行测试。',
    },
    metrics: [
      { value: '4 Zones', label: { en: '1-Month 5-Min CO2, SPL & Lux Logs', zh: '整月 5 分钟级四区传感日志' } },
      { value: '10 Peers', label: { en: '8 Cleaner + 2 Manager Role-Play Tests', zh: '8 清洁员 + 2 经理角色测试' } },
      { value: 'Live Demo', label: { en: 'Runs Natively in Browser', zh: '浏览器端实时可交互原型' } },
    ],
    liveDemoUrl: '/demos/cleanzone/landing.html',
    liveDemoDashboardUrl: '/demos/cleanzone/index.html',
    processIntro: {
      en: 'Tightly cropped A1 notebook sketches, 10-peer role-play testing pivots, and 11 AI-assisted dev verification logs.',
      zh: '从 A1 笔记本手绘线框、10 人角色扮演测试改版到 11 处开发调试验证记录。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · A1 Notebook Sketches (3 Views)', zh: '01 · A1 笔记本手绘草图（三大视图）' },
        summary: {
          en: 'Sketched bar rankings, hot/cold discomfort bubbles, spatial heatmaps, and recommended time-slot cards in a physical notebook.',
          zh: '先在笔记本中手绘区域舒适度排行、冷热不适气泡、空气污染热力图与时段建议卡片。',
        },
        evidence: {
          en: 'Locked the 3-part hierarchy (Comfort Overview → Pollution Heatmap → Time-Slot Cards) before writing D3.js code.',
          zh: '在编写 D3.js 代码前先确立“总览—热力—排班”三层信息结构。',
        },
        images: [
          { src: '/images/projects/cleanzone/sketch-comfort.webp', captionEn: 'A1 Sketch 1: Zone comfort ranking & hot/cold bubble chart', captionZh: 'A1 草图 1：区域舒适度排行与冷热气泡图' },
          { src: '/images/projects/cleanzone/sketch-heatmap.webp', captionEn: 'A1 Sketch 2: Spatial CO2 & humidity block heatmap', captionZh: 'A1 草图 2：空间 CO2 与温湿度区块热力图' },
          { src: '/images/projects/cleanzone/sketch-timeslots.webp', captionEn: 'A1 Sketch 3: Recommended vs. avoid time-slot cards', captionZh: 'A1 草图 3：推荐与避让清洁时段卡片' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · 10-Peer Role-Play Testing & Chart Pivot', zh: '02 · 10 人角色扮演测试与图表重构' },
        summary: {
          en: 'Cleaners (8 peers) misread the "Complaint Rate" pie chart, and managers (2 peers) needed an overview separate from daily operations.',
          zh: '8 位清洁员测试者误读了“投诉率”饼图语义，而 2 位经理角色需要与执行看板分离的概览页。',
        },
        evidence: {
          en: 'Removed the misleading pie chart, paired a dedicated manager landing page with the dashboard, and reviewed 11 dev audit steps.',
          zh: '移除误导性饼图，拆分管理展示页与执行看板双入口，并复核 11 处代码调试日志。',
        },
        images: [
          { src: '/images/projects/cleanzone/slice-1-landing.webp', captionEn: '01 · Split dedicated manager landing page from daily operations', captionZh: '01 · 拆分管理决策落地页与每日清洁看板' },
          { src: '/images/projects/cleanzone/slice-2-modal-scroll.webp', captionEn: '02 · Removed redundant scenario block & enabled modal scrolling', captionZh: '02 · 删除冗余场景块并修复弹窗滚动浏览' },
          { src: '/images/projects/cleanzone/slice-3-heatmap-horizontal.webp', captionEn: '03 · Pivoted schedule to horizontal layout + 4th suitability line', captionZh: '03 · 排班改为横向热力图并新增第 4 条适宜度曲线' },
          { src: '/images/projects/cleanzone/slice-4-pie-removed.webp', captionEn: '04 · Removed misleading pie chart in favor of raw weekly counts', captionZh: '04 · 移除误导性饼图，改为清晰周频次计数' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · Live D3.js, Chart.js & Plotly Build', zh: '03 · 实机数据可视化看板上线' },
        summary: {
          en: 'Shipped interactive zone switching, historical 7-day sensor trends, and color-coded cleaning recommendations.',
          zh: '完成可交互分区筛选、7 日历史传感趋势与绿/黄/红时段建议卡片。',
        },
        evidence: {
          en: 'Both the Manager Landing and Sensor Dashboard run natively in the browser inside this portfolio.',
          zh: '展示首页与实时排班看板均已直接嵌入本作品集可实机体验。',
        },
        images: [
          { src: '/images/projects/cleanzone/smart-recommendations.webp', captionEn: 'Recommended vs. avoid time-slot cards', captionZh: '分时段智能清扫建议' },
          { src: '/images/projects/cleanzone/cleaning-schedule.webp', captionEn: 'Daily zone cleaning timeline', captionZh: '每日分区时间轴' },
          { src: '/images/projects/cleanzone/historical-trends.webp', captionEn: '7-day CO2, SPL & Lux trends', captionZh: '7 日环境传感趋势图' },
          { src: '/images/projects/cleanzone/cleanliness-satisfaction.webp', captionEn: 'Cleanliness & comfort satisfaction metrics', captionZh: '清洁度与舒适满意度指标' },
        ],
      },
    ],
    processGallery: [],
  },
  {
    slug: 'moonphase',
    order: '03',
    course: 'DECO3000',
    featured: true,
    filterGroup: 'product',
    theme: {
      bg: '#FAF6FF',
      surface: '#FFFFFF',
      ink: '#1E1B2E',
      muted: '#5A5278',
      primary: '#6C5CE7',
      primaryInk: '#FFFFFF',
      secondary: '#68B894',
      accent: '#DBC4FF',
      border: '#E9DDFF',
      particleColors: ['#DBC4FF', '#68B894', '#EE6C82', '#9FAFD9'],
    },
    title: {
      en: 'MoonPhase (LUNE): Co-Designing Care for PMDD',
      zh: 'MoonPhase (LUNE)：经前烦躁障碍协同关怀共创',
    },
    shortTitle: 'MoonPhase',
    tagline: {
      en: 'Helping people with PMDD track intense mood shifts safely without social streak pressure or AI over-reliance.',
      zh: '通过校园快闪共创与 2.0 改版，帮 PMDD 群体轻松记录情绪起伏，少一点社交压力、多一点理解。',
    },
    category: {
      en: 'Co-Design & Ethics · Concept App',
      zh: '参与式共创与伦理设计',
    },
    year: '2025',
    heroImage: '/images/projects/moonphase/cover-lune.webp',
    cardImage: '/images/projects/moonphase/cover-lune.webp',
    secondaryPreview: '/images/projects/moonphase/popup-vote-board.webp',
    heroOrientation: 'landscape',
    heroAlt: 'MoonPhase LUNE emotion tracking interface and lavender mood palette',
    role: {
      en: 'Workshop Co-Facilitator (Facilitator A) & v2.0 Ethical Designer',
      zh: '联合引导师（Facilitator A）与 2.0 伦理迭代设计师',
    },
    timeline: 'Mar – Jun 2025',
    deliverables: {
      en: '25-Visitor Pop-Up, 2 Co-Design Workshops (n=7), v2.0 Ethical Redesign',
      zh: '25 人次快闪展、两轮共创工坊（n=7）、2.0 伦理改版方案',
    },
    tools: ['Co-Design Facilitation', 'Ethics Assessment', 'Figma', 'Physical Props'],
    problem: {
      en: 'PMDD triggers severe cyclical distress often dismissed by peers, while wellness apps push daily streaks, forced sharing, and unguarded AI chat.',
      zh: 'PMDD 带来剧烈的周期性情绪波动，常被身边人误解；而常规健康应用又堆砌打卡积分与社交分享压力。',
    },
    approach: {
      en: 'Ran a 25-visitor campus pop-up, co-facilitated two workshops (n=7) as Facilitator A, and led the v2.0 ethical redesign removing engagement traps.',
      zh: '开展 25 人次校园快闪投票，在两轮共创工坊（n=7）中担任 Facilitator A，随后主导 v2.0 伦理迭代去掉打卡与 AI 依赖风险。',
    },
    metrics: [
      { value: '25 Visitors', label: { en: 'USyd Campus Pop-Up Engagement', zh: '校园快闪互动参与人次' } },
      { value: 'n = 7', label: { en: 'Participants Across 2 Co-Design Workshops', zh: '两轮共创工作坊参与者' } },
      { value: 'v2.0 Ethics', label: { en: 'AI Guardrails & Zero Streak Pressure', zh: 'AI 边界提示与零积分压力' } },
    ],
    processIntro: {
      en: 'From campus cardboard pop-up and co-design workshops to the v2.0 ethical rework removing streak pressure.',
      zh: '从校园纸板快闪、共创工作坊手绘记录到 2.0 伦理重塑的完整演进。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Early PMDD Research, Word Cards & Metaphors', zh: '01 · 前期 PMDD 调研、词卡共创与情绪隐喻编码' },
        summary: {
          en: 'Investigated PMDD awareness gaps and ran Activity 1 Word Cards + Metaphor Mapping with reflexive thematic analysis (Themes 1–4).',
          zh: '调研 PMDD 认知盲区，通过“情绪词卡 + 隐喻绘画（兔子、过山车、刺猬）”与主题编码提炼四大情绪洞察。',
        },
        evidence: {
          en: 'Participants hid irritability out of guilt and feared seeming "toxic" — anchoring non-clinical, anti-stigma design.',
          zh: '参与者因害怕被贴标签而强迫微笑，确立了“非医疗化、去污名”的核心起点。',
        },
        images: [
          { src: '/images/projects/moonphase/research-insights.webp', captionEn: '4 core PMDD awareness & stigma findings', captionZh: '四大核心 PMDD 认知与污名化洞察' },
          { src: '/images/projects/moonphase/research-wordcards.webp', captionEn: 'Workshop 1 Activity 1: Word Cards story prompt', captionZh: '工作坊一活动 1：情绪词卡引导流程' },
          { src: '/images/projects/moonphase/research-themes-1.webp', captionEn: 'Thematic coding Theme 1: Fear of stigma & masking', captionZh: '主题编码 Theme 1：隐藏情绪与害怕误解' },
          { src: '/images/projects/moonphase/research-themes-2.webp', captionEn: 'Thematic coding Theme 4: Seeking genuine support', captionZh: '主题编码 Theme 4：渴望真实温和的支持' },
          { src: '/images/projects/moonphase/metaphor-rabbit.webp', captionEn: 'Metaphor drawing: Rabbit pulled by the ears', captionZh: '情绪隐喻手绘：被揪住耳朵的兔子' },
          { src: '/images/projects/moonphase/metaphor-rollercoaster.webp', captionEn: 'Metaphor drawing: Uncontrollable roller coaster', captionZh: '情绪隐喻手绘：失控的周期过山车' },
          { src: '/images/projects/moonphase/metaphor-hedgehog.webp', captionEn: 'Metaphor drawing: Angry hedgehog craving comfort', captionZh: '情绪隐喻手绘：想求安慰却带刺的小刺猬' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · Campus Pop-Up (25) & Co-Design Workshops (n=7)', zh: '02 · 校园快闪投票墙（25 人）与两轮共创工坊（n=7）' },
        summary: {
          en: 'Built a cardboard Read & Vote + High-Five pop-up on campus (25 visitors) and facilitated two co-design workshops (n=7) as Facilitator A.',
          zh: '在悉尼大学广场开展 25 人次纸板快闪投票，并作为 Facilitator A 引导 7 位参与者直接在纸板上绘制情绪量表。',
        },
        evidence: {
          en: 'Participants rejected clinical symptom checklists in favor of gentle visual mood logs and quiet empathy.',
          zh: '参与者普遍排斥冰冷的医疗化量表，更希望拥有温和直观的情绪记录方式。',
        },
        images: [
          { src: '/images/projects/moonphase/popup-vote-board.webp', captionEn: 'Read & Vote cardboard board with real PMDD quotes', captionZh: '校园快闪纸板投票与故事墙' },
          { src: '/images/projects/moonphase/popup-campus-crowd.webp', captionEn: 'Students and passersby engaging on campus', captionZh: '悉大校园台阶快闪互动现场' },
          { src: '/images/projects/moonphase/popup-highfive.webp', captionEn: 'High-Five cardboard support messages', captionZh: '“击掌支持”手印留言板' },
          { src: '/images/projects/moonphase/field-hands-drawing.webp', captionEn: 'Workshop participants sketching emotion scales', captionZh: '工坊参与者共同绘制情绪刻度' },
          { src: '/images/projects/moonphase/field-emotion-board.webp', captionEn: 'Completed Emotion Record & What You Need board', captionZh: '情绪记录与支持需求共创板' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · v2.0 Ethical Guardrails & LUNE App', zh: '03 · v2.0 伦理迭代与 LUNE 应用定稿' },
        summary: {
          en: 'Audited v1.0 for dark patterns and redesigned v2.0 without forwarding points, rigid labels, or unchecked AI dependency.',
          zh: '对 1.0 原型进行伦理自查，在 2.0 中移除转发积分压力，加入 AI 使用边界提示与去标签化设定。',
        },
        evidence: {
          en: 'Delivered anti-stigma personalization, AI overuse boundary prompts, and opt-in real-world connection cards.',
          zh: '最终落地去标签个性化、AI 对话温和边界提醒及可选的线下联结任务。',
        },
        images: [
          { src: '/images/projects/moonphase/v2-personalization.webp', captionEn: 'v2.0 Anti-stigma personalization', captionZh: 'v2.0 去标签个性化设置' },
          { src: '/images/projects/moonphase/v2-ai-boundary.webp', captionEn: 'v2.0 AI overuse boundary prompt', captionZh: 'v2.0 AI 使用边界温和提示' },
          { src: '/images/projects/moonphase/v2-connection-task.webp', captionEn: 'v2.0 Opt-in offline connection card', captionZh: 'v2.0 可选线下联结任务' },
          { src: '/images/projects/moonphase/v2-journey.webp', captionEn: 'v2.0 Ethical user journey map', captionZh: 'v2.0 伦理用户旅程图' },
        ],
      },
    ],
    processGallery: [],
  },
  {
    slug: 'fitrealm',
    order: '04',
    course: 'DECO2102',
    featured: true,
    filterGroup: 'product',
    theme: {
      bg: '#F5F5FA',
      surface: '#FFFFFF',
      ink: '#1A1A1A',
      muted: '#4F4F71',
      primary: '#4F4F71',
      primaryInk: '#FFFFFF',
      secondary: '#8C95C4',
      accent: '#E2E5F4',
      border: '#D7DCF0',
      particleColors: ['#8C95C4', '#4F4F71', '#F5F5FA', '#1A1A1A'],
    },
    title: {
      en: 'FitRealm: Privacy-Aware AR Virtual Try-On',
      zh: 'FitRealm：兼顾前置隐私授权的 AR 虚拟试衣',
    },
    shortTitle: 'FitRealm',
    tagline: {
      en: 'Replacing abrupt camera prompts with upfront consent, body-upload guides, and WCAG AAA 60/30/10 contrast.',
      zh: '用前置隐私告知、正反拍照引导与 WCAG AAA 60/30/10 冷色调体系重塑 AR 试衣流程。',
    },
    category: {
      en: 'Mobile AR UX · Solo Redesign',
      zh: '移动端 AR 体验 · 独立重构',
    },
    year: '2024',
    heroImage: '/images/projects/fitrealm/mockup-home-cropped.webp',
    cardImage: '/images/projects/fitrealm/mockup-home-cropped.webp',
    secondaryPreview: '/images/projects/fitrealm/mockup-upload-cropped.webp',
    heroOrientation: 'portrait',
    heroAlt: 'FitRealm redesigned WCAG AAA home screen on marble stand',
    role: {
      en: 'Individual Product Designer & UX Researcher',
      zh: '独立产品设计与可用性调研',
    },
    timeline: 'Aug – Nov 2024',
    deliverables: {
      en: 'n=33 Survey, n=4 Think-Aloud (SUS 71.9), WCAG AAA Figma System, HTML Prototype',
      zh: '33 人问卷、4 人出声思考测试（SUS 71.9）、WCAG AAA 变量体系',
    },
    tools: ['Figma Variables', 'WCAG AAA', 'Think-Aloud Testing', 'HTML / CSS Prototype'],
    problem: {
      en: 'Online shoppers struggle with sizing uncertainty (n=33 survey), yet sudden camera permissions and unlabeled saved-model icons caused hesitation in testing.',
      zh: '网购退货痛点集中于尺码不准（n=33 问卷），但原版中突兀的相机授权与隐藏的既往模型入口让测试者频频犹豫。',
    },
    approach: {
      en: 'Scoped sizing pain points via 33 surveys and 4 interviews, pinpointed bottlenecks in n=4 Think-Aloud testing (SUS 71.9), and rebuilt the core flow in Figma + live HTML.',
      zh: '通过 33 份问卷与 4 位深访锁定场景，借助 4 人出声思考测试（SUS 71.9）定位隐私与入口卡点，并在 Figma 与 HTML 中完成重构。',
    },
    metrics: [
      { value: 'SUS 71.9', label: { en: 'n=4 Think-Aloud Usability Benchmark', zh: '4 人出声思考基准评分' } },
      { value: 'WCAG AAA', label: { en: '60/30/10 Cool-Tone Contrast (16.02:1)', zh: '60/30/10 官方高对比色板' } },
      { value: 'n = 33', label: { en: 'Sizing Frustration Survey + 4 Interviews', zh: '前期网购尺码问卷样本' } },
    ],
    liveDemoUrl: '/demos/fitrealm/index.html',
    processIntro: {
      en: 'Lo-fi sketches, n=4 Think-Aloud diagnostics (SUS 71.9), privacy onboarding fixes, and WCAG AAA 60/30/10 verification.',
      zh: '从低保真草图、4 人出声思考诊断（SUS 71.9）、隐私授权修复到 WCAG AAA 60/30/10 规范验证。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Lo-Fi Sketches & Sizing Scope (n=33)', zh: '01 · 低保真草图与尺码调研（n=33）' },
        summary: {
          en: 'Survey (n=33) and 4 interviews revealed sizing anxiety; initial paper sketches mapped body scan and saved-outfit flows.',
          zh: '33 份问卷与 4 位访谈表明跨品牌尺码表不可信；早期草图推演了全身建档与换装路径。',
        },
        evidence: {
          en: 'Established clear separation between browsing wardrobe items and entering the AR camera studio.',
          zh: '在纸面原型阶段确立衣橱浏览与 AR 相机试衣间的清晰边界。',
        },
        images: [
          { src: '/images/projects/fitrealm/sketches-lofi.webp', captionEn: 'Initial DECO2102 lo-fi wireframes', captionZh: '早期低保真线框手稿' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · Think-Aloud Diagnostics & Body-Shape Iteration (n=4, SUS 71.9)', zh: '02 · 出声思考诊断与体型校准迭代（n=4 · SUS 71.9）' },
        summary: {
          en: 'Testers felt startled by the immediate camera pop-up, missed the unlabeled saved-model icon, and needed clearer body-shape & skin-tone selection feedback.',
          zh: '测试者被突兀的相机弹窗吓到、漏掉既往模型入口，且需要更清晰的体型输入与按钮选中反馈。',
        },
        evidence: {
          en: 'Added upfront consent cards, labelled navigation, direct height/weight typing, and obvious body-shape selection states.',
          zh: '补全前置隐私告知、入口文字标签、身高体重直接输入与高对比体型选中态。',
        },
        images: [
          { src: '/images/projects/fitrealm/task-success-chart.webp', captionEn: 'Think-Aloud task completion & SUS 71.9 diagnostic', captionZh: '任务完成率与 SUS 71.9 诊断记录' },
          { src: '/images/projects/fitrealm/iter-privacy-ar.webp', captionEn: 'Upfront privacy consent & AR Studio refinement', captionZh: '前置隐私授权与 AR 试衣间改版' },
          { src: '/images/projects/fitrealm/iter-home.webp', captionEn: 'Home & saved-model entry clarity fix', captionZh: '首页与既往模型入口优化' },
          { src: '/images/projects/fitrealm/iter-body-shape.webp', captionEn: 'Body-shape calibration & button selection feedback iteration', captionZh: '体型参数校准与选中态反馈迭代' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · WCAG AAA 60/30/10 System & Final Studio Mockups', zh: '03 · WCAG AAA 60/30/10 规范与最终高保真界面' },
        summary: {
          en: 'Replaced low-contrast pastel buttons with the official 60% #F5F5FA / 30% #8C95C4 / 10% #1A1A1A palette.',
          zh: '弃用对比度不足的浅色按钮，全面落地 60/30/10 冷调紫灰高对比色板。',
        },
        evidence: {
          en: 'Verified AAA contrast ratios (7.19 / 7.21 / 16.02) and deployed an interactive HTML prototype.',
          zh: '实测对比度达 7.19–16.02，并同步构建可交互 HTML 原型。',
        },
        images: [
          { src: '/images/projects/fitrealm/wcag-golden-ratio.webp', captionEn: 'Official 60/30/10 WCAG AAA contrast verification', captionZh: '官方 60/30/10 无障碍对比度验证' },
          { src: '/images/projects/fitrealm/mockup-home-cropped.webp', captionEn: 'Final WCAG AAA Home & Studio Entry', captionZh: '终版高对比首页与 AR 试衣入口' },
          { src: '/images/projects/fitrealm/mockup-upload-cropped.webp', captionEn: 'Final Guided Body Upload & Consent Flow', captionZh: '终版前置隐私告知与拍照引导页' },
        ],
      },
    ],
    processGallery: [],
  },
  {
    slug: 'bus-station',
    order: '05',
    course: 'DECO2014',
    featured: true,
    filterGroup: 'spatial',
    theme: {
      bg: '#FFFDF7',
      surface: '#FFFFFF',
      ink: '#22211F',
      muted: '#5C5852',
      primary: '#FFB400',
      primaryInk: '#22211F',
      secondary: '#22211F',
      accent: '#FFF9EE',
      border: '#F0E4C4',
      particleColors: ['#FFB400', '#22211F', '#FFF9EE', '#0F2B46'],
    },
    title: {
      en: 'Emotional First Aid Kit: Bus Shelter Installation',
      zh: 'Emotional First Aid Kit：悉尼公交站候车减压装置',
    },
    shortTitle: 'Emotional First Aid Kit',
    tagline: {
      en: 'Tactile stress-relief bus shelter turning anxious waiting into playful physical interaction.',
      zh: '以实体触觉交互替代无意识刷手机，缓解悉尼公交站候车焦虑。',
    },
    category: {
      en: 'Spatial UX & Physical Prototype',
      zh: '空间交互与实体原型',
    },
    year: '2024',
    heroImage: '/images/projects/bus-station/cover-bus.webp',
    cardImage: '/images/projects/bus-station/cover-bus.webp',
    secondaryPreview: '/images/projects/bus-station/testing-balloons.webp',
    heroOrientation: 'landscape',
    heroAlt: 'Emotional First Aid Kit Rhino 3D bus shelter render in amber yellow #FFB400',
    role: {
      en: 'UX Researcher, Physical Prototyper & Named Heuristic Evaluator',
      zh: '用户研究员、实体原型制作与启发式评估员',
    },
    timeline: 'Mar – Jun 2024',
    deliverables: {
      en: 'n=43 Survey, Cardboard Full-Scale Test (SUS 81.25), Rhino 3D Evolution, A4 Poster',
      zh: '43 人问卷、等比纸板现场实测（SUS 81.25）、Rhino 3D 多轮渲染与海报',
    },
    tools: ['Rhino 3D', 'Cardboard Prototyping', 'Heuristic Evaluation', 'Field Interviews'],
    problem: {
      en: 'With TfNSW bus on-time performance at 69.9%, 90.7% of surveyed commuters (n=43) felt impatient while waiting and 95.3% defaulted to anxious phone scrolling.',
      zh: '在悉尼公交准点率 69.9% 的背景下，43 份问卷显示 90.7% 的通勤者候车焦躁，95.3% 只能靠反复刷手机消磨时间。',
    },
    approach: {
      en: 'Synthesized 43 surveys, 9 interviews, and 3 diary studies; built a full-scale cardboard shelter tested live in Week 10 (n=6, SUS 81.25 GOOD); iterated Rhino 3D across 4 color/material passes.',
      zh: '综合 43 份问卷、9 位访谈与 3 组日记研究；第 10 周搭建等比纸板原型现场实测（n=6，SUS 81.25 分），并完成 4 轮 Rhino 3D 配色与材质迭代。',
    },
    metrics: [
      { value: 'SUS 81.25', label: { en: 'Week 10 Live Cardboard Test (n=6, GOOD)', zh: '第 10 周纸板现场实测（n=6）' } },
      { value: '90.7%', label: { en: 'Wait Impatience in Commuter Survey (n=43)', zh: '通勤者候车焦躁比例（n=43）' } },
      { value: '11.10:1', label: { en: 'Amber #FFB400 / Charcoal #22211F Contrast', zh: '琥珀黄与炭黑导视对比度' } },
    ],
    processIntro: {
      en: 'From commuter journey maps and hand sketches to Week 10 cardboard testing (n=6, SUS 81.25) and 4 Rhino 3D render iterations.',
      zh: '从通勤旅程图、初版手稿到第 10 周纸板实测（n=6，SUS 81.25）以及 4 轮 Rhino 3D 渲染配色演进。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Journey Mapping & Initial Hand Sketch', zh: '01 · 通勤旅程图与初期手稿' },
        summary: {
          en: 'Mapped Yue’s anxious rainy wait in A1 and sketched 3 concepts; Emotional First Aid Kit won concept voting (63.3% anxiety relief).',
          zh: '在 A1 中梳理通勤者雨天等车焦虑旅程并对比三套概念，减压急救站以 63.3% 缓解率胜出。',
        },
        evidence: {
          en: 'Combined physical stress release (kick pad), scent shelf, and live bus status in one shelter bay.',
          zh: '在初始手稿中即整合发泄踢垫、香氛舒缓台与实时公交状态。',
        },
        images: [
          { src: '/images/projects/bus-station/journey-yue.webp', captionEn: 'Yue commuter waiting journey map', captionZh: '通勤者候车焦虑旅程图' },
          { src: '/images/projects/bus-station/sketch-initial.webp', captionEn: 'Initial Emotional First Aid Kit hand sketch', captionZh: '初版装置手绘草图' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · Week 10 Cardboard Test (n=6, SUS 81.25) & Heuristic Audit', zh: '02 · 第 10 周纸板实测（n=6 · SUS 81.25）与启发式评估' },
        summary: {
          en: 'Built a full-scale cardboard station tested live with 6 participants (SUS 81.25 GOOD) plus a named heuristic evaluation.',
          zh: '搭建等比纸板站台完成 6 人现场实测（SUS 81.25 分），并执行启发式可用性评估。',
        },
        evidence: {
          en: 'Added side fidgets (pop-it, bubble wrap) and clearer prompts; 3 persona scenario walkthroughs (67.5 / 72.5 / 80) verified the high-fi spec.',
          zh: '增设侧面捏捏乐与气泡膜并优化导视提示；高保真附录三组评分（67.5 / 72.5 / 80）为人物情景走查验证。',
        },
        images: [
          { src: '/images/projects/bus-station/cardboard-front.webp', captionEn: 'Week 10 cardboard mid-fi front elevation', captionZh: '第 10 周等比纸板正面原型' },
          { src: '/images/projects/bus-station/testing-balloons.webp', captionEn: 'Participant inflating smiley stress balloons', captionZh: '测试者现场按压充气笑脸气球' },
          { src: '/images/projects/bus-station/cardboard-side-fidgets.webp', captionEn: 'Side panel with pop-it & bubble wrap', captionZh: '侧面捏捏乐与气泡膜解压模块' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · 4-Stage Rhino 3D Render & Color Evolution', zh: '03 · 四轮 Rhino 3D 渲染与色彩演进' },
        summary: {
          en: 'Iterated from blank white concept → pastel mint green → white with amber trim → high-contrast Amber #FFB400 & Charcoal #22211F.',
          zh: '历经“纯白初模 → 浅薄荷绿 → 白配琥珀点缀 → 终版高对比琥珀黄 #FFB400 与暖炭黑 #22211F”四轮 Rhino 渲染。',
        },
        evidence: {
          en: 'Final #FFB400 / #22211F palette reached 11.10:1 WCAG contrast for outdoor street visibility.',
          zh: '终版琥珀黄与炭黑对比度达 11.10:1，兼顾户外公交站台远距离辨识度。',
        },
        images: [
          { src: '/images/projects/bus-station/render-v1-white.webp', captionEn: 'Rhino Render v1: Monochrome white shell', captionZh: 'Rhino 渲染 v1：纯白结构初模' },
          { src: '/images/projects/bus-station/render-v2-mint.webp', captionEn: 'Rhino Render v2: Soft mint green test', captionZh: 'Rhino 渲染 v2：薄荷绿配色测试' },
          { src: '/images/projects/bus-station/render-v3-amber-accent.webp', captionEn: 'Rhino Render v3: White shell with amber canopy', captionZh: 'Rhino 渲染 v3：白墙配琥珀檐口' },
          { src: '/images/projects/bus-station/rhino-front.webp', captionEn: 'Rhino Render v4 (Final): Official #FFB400 & #22211F', captionZh: 'Rhino 终版 v4：官方琥珀黄与炭黑' },
          { src: '/images/projects/bus-station/poster-a4.webp', captionEn: 'DECO2014 final exhibition A4 poster', captionZh: 'DECO2014 课程终版海报' },
        ],
      },
    ],
    processGallery: [],
  },
  {
    slug: 'parkio',
    order: '06',
    course: 'DECO2200',
    featured: true,
    filterGroup: 'product',
    theme: {
      bg: '#0E1311',
      surface: '#17201C',
      ink: '#F4F6F8',
      muted: '#9CA3AF',
      primary: '#10B981',
      primaryInk: '#06120E',
      secondary: '#6EE7A0',
      accent: '#1F3329',
      border: '#24332C',
      particleColors: ['#36CF9A', '#6EE7A0', '#C8F560', '#0E1311'],
      isDark: true,
    },
    title: {
      en: 'PARKIO: Multi-Device Smart Parking System',
      zh: 'PARKIO：跨端智能停车体验系统',
    },
    shortTitle: 'PARKIO',
    tagline: {
      en: 'Unified parking discovery and liquid countdowns across iPhone, 1194×834 Landscape iPad, and CarPlay.',
      zh: '打通手机端、1194×834 横屏 iPad 与 CarPlay 车载屏的无缝寻位与液位倒计时体验。',
    },
    category: {
      en: 'Multi-Device UX · Mobile / iPad / CarPlay',
      zh: '跨端协同 · Mobile / iPad / CarPlay',
    },
    year: '2023',
    heroImage: '/images/projects/parkio/cover-devices.webp',
    cardImage: '/images/projects/parkio/cover-devices.webp',
    secondaryPreview: '/images/projects/parkio/ipad-booking.webp',
    heroOrientation: 'landscape',
    heroAlt: 'PARKIO multi-device mint green interface across iPhone and iPad',
    role: {
      en: 'iPad Interaction & Motion Lead (Team of 3)',
      zh: 'iPad 横屏交互与动效负责人（3 人团队）',
    },
    timeline: 'Aug – Nov 2023',
    deliverables: {
      en: 'Interactive Figma Prototype, A1 Affinity & Storyboard, 6 Expert Reviews, 7 SUS Tests',
      zh: 'Figma 交互原型、A1 亲和图与故事板、6 位专家评审、7 人 SUS 测试',
    },
    tools: ['Figma', 'Multi-Device Flows', 'Heuristic Evaluation', 'SUS Testing'],
    problem: {
      en: 'Drivers waste peak minutes hunting spaces and decoding confusing street signs, while NSW L/P licence laws restrict handheld phone touches.',
      zh: '通勤司机常因车位信息不透明和复杂路牌耗时绕行，且新州 L/P 牌驾照严禁行车时触碰手机屏幕。',
    },
    approach: {
      en: 'Owned the 1194×834 Landscape iPad architecture and CarPlay handoff, iterating V1–V3 across 6 expert reviews and 7 SUS usability tests (70.25%).',
      zh: '主导符合交规约束的 1194×834 横屏 iPad 与 CarPlay 协同流程，经 6 位专家评审与 7 人 SUS 测试（70.25%）完成三轮迭代。',
    },
    metrics: [
      { value: '3 Surfaces', label: { en: 'iPhone · 1194×834 iPad · CarPlay', zh: '三端比例无缝适配' } },
      { value: 'SUS 70.25%', label: { en: '7 User Tests + 6 Heuristic Reviews', zh: '7 人测试与 6 位专家评审' } },
      { value: 'NSW Law', label: { en: 'L/P Driver Hands-Free Compliance', zh: '符合新州 L/P 牌驾驶法规' } },
    ],
    figmaUrl:
      'https://www.figma.com/proto/CCUTJtK5qL3hbOL6wpR6F8/2200-CAR?node-id=1-20701&t=H8AweLk0oUWalfBr-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A25914&show-proto-sidebar=1',
    figmaLabel: { en: 'Play Figma Prototype', zh: '体验 Figma 交互原型' },
    processIntro: {
      en: 'Chronological evolution from A1 affinity mapping and storyboards to V1–V3 UI pivots and Landscape iPad architecture.',
      zh: '按时间顺序梳理从 A1 亲和图与故事板、V1–V3 迭代到横屏 iPad 架构重构的完整脉络。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · A1 Mindmap, Crazy 8s, Affinity & Storyboards', zh: '01 · A1 思维导图、Crazy 8s、亲和图与故事板' },
        summary: {
          en: 'Synthesized driver pain points into mindmaps, Crazy 8s concepts, affinity diagrams, storyboards, and lo-fi flows.',
          zh: '从思维导图、Crazy 8s 概念对比与亲和图出发，梳理司机寻位痛点与全流程低保真线框。',
        },
        evidence: {
          en: 'Surfaced price transparency, live bay counts, and permit rules as top priorities.',
          zh: '明确把价格对比、实时空位与交规提示确立为首屏核心信息。',
        },
        images: [
          { src: '/images/projects/parkio/iter-a1-mindmap.webp', captionEn: 'DECO2200 Concept Mindmap', captionZh: 'DECO2200 概念发散思维导图' },
          { src: '/images/projects/parkio/iter-a1-crazy8.webp', captionEn: 'Crazy 8s concept scoring: Smart Parking vs Share vs AR', captionZh: 'Crazy 8s 方案矩阵评分' },
          { src: '/images/projects/parkio/a1-affinity.webp', captionEn: 'DECO2200 A1 Affinity Diagram', captionZh: 'DECO2200 A1 调研亲和图' },
          { src: '/images/projects/parkio/a1-storyboard.webp', captionEn: 'A1 Commuter & Tourist Storyboard', captionZh: 'A1 通勤与游客场景故事板' },
          { src: '/images/projects/parkio/process-1-userflow.webp', captionEn: 'Multi-device task flow', captionZh: '多端协同任务流程图' },
          { src: '/images/projects/parkio/process-2-lofi.webp', captionEn: 'Lo-fi wireframes', captionZh: '低保真线框草图' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · V1→V2 Iterations (6 Expert Heuristics + iPad Pivot)', zh: '02 · V1→V2 多轮改版（6 位专家启发式 + iPad 横屏重构）' },
        summary: {
          en: '6 heuristic reviews exposed hidden navigation, privacy gaps ("Welcome Jack"), and portrait iPad sightline blocks—driving V2 overhauls across Sign-Up, Booking, Order Timer, and Maps.',
          zh: '6 位专家评审发现导航层级、昵称隐私与竖屏 iPad 遮挡视野问题，推动注册、预约、计时器与地图页面全面进入 V2 改版。',
        },
        evidence: {
          en: 'Rebuilt tablet flows at 1194×834 Landscape and added "Your Location" pins + interactive time wheel.',
          zh: '将 iPad 全面重构为 1194×834 横屏双栏，并新增实时定位与可拖拽计时轮盘。',
        },
        images: [
          { src: '/images/projects/parkio/iter-v1-signup.webp', captionEn: 'V1 High-Fi Sign-Up baseline', captionZh: 'V1 高保真注册初版' },
          { src: '/images/projects/parkio/iter-expert-heuristics.webp', captionEn: '6-Expert Heuristic Analysis (H1, H4, H9)', captionZh: '6 位专家启发式分析记录' },
          { src: '/images/projects/parkio/ipad-landscape-pivot.webp', captionEn: 'iPad portrait to 1194×834 landscape pivot', captionZh: 'iPad 竖屏转横屏架构重构' },
          { src: '/images/projects/parkio/v1-v2-home.webp', captionEn: 'V1 to V2 home hierarchy comparison', captionZh: 'V1 至 V2 首页层级调整' },
          { src: '/images/projects/parkio/iter-v2-booking.webp', captionEn: 'V2 Booking & Favorites icon optimization', captionZh: 'V2 预约与收藏图标位置优化' },
          { src: '/images/projects/parkio/iter-v2-order.webp', captionEn: 'V2 Order Page interactive timing update', captionZh: 'V2 订单时长交互迭代' },
          { src: '/images/projects/parkio/iter-v2-maps.webp', captionEn: 'V2 Maps "Your Location" pin integration', captionZh: 'V2 地图“当前位置”标记新增' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · V2→V3 Iterations (7 SUS Tests 70.25%) & UI Guideline', zh: '03 · V2→V3 终版迭代（7 人 SUS 70.25%）与设计规范' },
        summary: {
          en: '7 user SUS & Think-Aloud evaluations drove V3 upgrades: streamlined time selection, high-contrast black pill navbar, and unified notification alerts.',
          zh: '经 7 人 SUS（70.25%）与出声思考测试完成 V3 终版打磨：优化时间选择、高亮纯黑底部胶囊栏并新增通知中心。',
        },
        evidence: {
          en: 'Finalized unified Mobile, Landscape iPad, and CarPlay system alongside Appendix B1 UI Guidelines.',
          zh: '同步沉淀 Appendix B1 完整组件规范，打通手机、横屏 iPad 与 CarPlay 体验。',
        },
        images: [
          { src: '/images/projects/parkio/iter-user-sus.webp', captionEn: '7-User SUS 70.25% & Think-Aloud evaluation', captionZh: '7 人 SUS 70.25% 与出声思考测试汇总' },
          { src: '/images/projects/parkio/iter-v3-time.webp', captionEn: 'V3 Time selection page optimization', captionZh: 'V3 时段选择页面流程优化' },
          { src: '/images/projects/parkio/v3-navbar.webp', captionEn: 'V3 navbar & lime active state fix', captionZh: 'V3 导航栏与亮柠绿高亮态定稿' },
          { src: '/images/projects/parkio/iter-v3-notifications.webp', captionEn: 'V3 Notification message system innovation', captionZh: 'V3 消息通知提醒模块定稿' },
          { src: '/images/projects/parkio/iter-ui-guideline.webp', captionEn: 'Appendix B1 UI Guideline & animated components', captionZh: 'Appendix B1 组件交互与动效规范' },
          { src: '/images/projects/parkio/mobile-home-clean.webp', captionEn: 'Final clean Mobile Home & Nearby discovery', captionZh: '终版手机端首页与附近车位探索' },
          { src: '/images/projects/parkio/ipad-booking.webp', captionEn: 'Final 1194×834 Landscape iPad Booking', captionZh: '终版 1194×834 横屏 iPad 预约界面' },
          { src: '/images/projects/parkio/carplay.webp', captionEn: 'Final CarPlay voice-first guidance', captionZh: '终版 CarPlay 语音优先界面' },
        ],
      },
    ],
    processGallery: [],
  },
  {
    slug: 'campus-fire-vr',
    order: '07',
    course: 'DECO3009',
    featured: false,
    filterGroup: 'spatial',
    theme: {
      bg: '#161412',
      surface: '#211D1A',
      ink: '#F5F2EB',
      muted: '#B8AFA6',
      primary: '#E0523C',
      primaryInk: '#FFFFFF',
      secondary: '#F59E0B',
      accent: '#2C2521',
      border: '#352E29',
      particleColors: ['#E0523C', '#F97316', '#FBBF24', '#161412'],
      isDark: true,
    },
    title: {
      en: 'EmberEscape VR: Dual-Mode Campus Fire Sim',
      zh: 'EmberEscape VR：双模式校园火场自救 VR 实训',
    },
    shortTitle: 'EmberEscape VR',
    tagline: {
      en: 'Separating an untimed Study Model from 4 timed Unity + SteamVR campus escape scenarios.',
      zh: '把零压力教学区与 4 个限时校园火场逃生实训分开，基于 Unity + SteamVR 独立开发。',
    },
    category: {
      en: 'Unity VR · Solo Design & C# Build',
      zh: 'Unity VR · 独立设计与开发',
    },
    year: '2023',
    heroImage: '/images/projects/campus-fire-vr/hero-corridor-fire.webp',
    cardImage: '/images/projects/campus-fire-vr/hero-corridor-fire.webp',
    secondaryPreview: '/images/projects/campus-fire-vr/cover-screens.webp',
    heroOrientation: 'landscape',
    heroAlt: 'EmberEscape VR blazing campus hallway simulation built in Unity',
    role: {
      en: 'Individual VR Designer & Unity Developer',
      zh: '独立 VR 交互设计与 Unity 开发',
    },
    timeline: 'Mar – May 2023',
    deliverables: {
      en: 'Playable Windows VR Build, n=37 Student Survey, A1 Hand Storyboards & A/B Test',
      zh: '可运行 Windows VR 包、37 人问卷、A1 手绘故事板与 A/B 测试',
    },
    tools: ['Unity 3D', 'SteamVR', 'C#', 'A/B Testing'],
    problem: {
      en: 'In a 37-student survey, 64.9% did not know campus escape routes and 54.1% could not judge fire size, yet dropping beginners straight into a timed fire caused panic.',
      zh: '37 人问卷显示 64.9% 的学生不清楚校园逃生路线、54.1% 不会判断火势大小，但直接进入限时火场极易引发挫败感。',
    },
    approach: {
      en: 'Split the app into an untimed Study Model and 4 timed rescue scenarios, ran a 9-person A/B test on choice guidance, and fixed high-speed wall-clipping bugs in Unity.',
      zh: '拆分为零压力教学区与 4 个限时实训关卡；通过 9 人 A/B 测试验证时间/路线提示效果，并修复 Unity 高速穿墙碰撞 Bug。',
    },
    metrics: [
      { value: '2 Modes', label: { en: 'Untimed Study vs. 4 Timed Scenarios', zh: '教学与实战双模式解耦' } },
      { value: '7 / 9', label: { en: 'A/B Testers Preferred Guided Choices', zh: 'A/B 测试偏好带后果提示' } },
      { value: 'n = 37', label: { en: 'Pre-Design Campus Fire Survey', zh: '前期校园消防调研样本' } },
    ],
    downloadUrl:
      'https://github.com/Miaouo/miaouo.github.io/releases/download/v1.0-vr-demo/Campus-Fire-VR-Windows-Demo.zip',
    downloadLabel: { en: 'Download Windows VR (.zip)', zh: '下载 Windows 实训包 (.zip)' },
    processIntro: {
      en: 'Tightly cropped A1 hand-drawn storyboards, n=9 A/B testing sketches, and Unity collider debugging.',
      zh: '收录精确裁剪的 A1 手绘故事板、9 人 A/B 选项草图测试以及 Unity 碰撞体修复记录。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · A1 Hand-Drawn Storyboards & Dual-Mode Architecture', zh: '01 · A1 手绘故事板与双模式架构' },
        summary: {
          en: 'Separated the Study Model (video, extinguisher tips, routes) from 4 timed fire rooms so beginners learn before facing countdown pressure.',
          zh: '在 A1 中将“学习模式”与“4 个限时校园火场”拆开，避免新手在不知情时直接面对倒计时。',
        },
        evidence: {
          en: 'Hand-drawn storyboards mapped multi-language menus, wet-towel interactions, and branching endings.',
          zh: '手绘故事板完整推演了多语言菜单、湿毛巾防烟与不同逃生结局分支。',
        },
        images: [
          { src: '/images/projects/campus-fire-vr/a1-module-diagram.webp', captionEn: 'Dual-module system architecture', captionZh: '教学与实训双模式架构图' },
          { src: '/images/projects/campus-fire-vr/a1-sketch-story1.webp', captionEn: 'Hand-drawn classroom smoke storyboard', captionZh: '教室起火与防烟动作手绘分镜' },
          { src: '/images/projects/campus-fire-vr/a1-sketch-story2.webp', captionEn: 'Study mode, language & ending branches sketch', captionZh: '教学区、语言选择与结局分支草图' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · A/B Test: Time & Location Guidance (n=9)', zh: '02 · A/B 测试：带时间地点提示的选项（n=9）' },
        summary: {
          en: 'Tested two hand-drawn option screens (n=9): plain choices vs. choices displaying time penalties and stair/elevator directions.',
          zh: '用两张手绘稿做 A/B 测试（n=9）：纯选项 vs. 标明耗时与楼梯/电梯方向的引导选项。',
        },
        evidence: {
          en: '7 of 9 participants preferred guided choices ("helps me decide faster instead of guessing blindly").',
          zh: '9 人中有 7 人偏好带提示版本，反馈能更快判断后果而非盲目乱撞。',
        },
        images: [
          { src: '/images/projects/campus-fire-vr/a1-sketch-settings.webp', captionEn: 'Iterated settings, difficulty & 3-2-1 countdown sketch', captionZh: '难度分级、亮度与 3-2-1 倒计时手绘' },
          { src: '/images/projects/campus-fire-vr/a1-sketch-ab.webp', captionEn: 'A/B test pair: Unguided vs. time/place guided options', captionZh: 'A/B 测试手稿：无提示 vs. 带时间方向提示' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · Unity Physics & Playable Release', zh: '03 · Unity 碰撞修复与可执行版发布' },
        summary: {
          en: 'Fixed high-speed wall-clipping and missed fire-zone triggers by tuning character colliders and capping locomotion speed.',
          zh: '重调角色碰撞体并限制最高移动速度，解决快速移动穿墙或漏触发警报的问题。',
        },
        evidence: {
          en: 'Packaged as a standalone Windows + SteamVR executable (.zip) linked above.',
          zh: '最终打包为独立运行的 Windows + SteamVR 可执行程序（上方可直接下载）。',
        },
        images: [
          { src: '/images/projects/campus-fire-vr/hero-corridor-fire.webp', captionEn: 'Unity corridor fire particle simulation', captionZh: 'Unity 走廊火势粒子实景' },
          { src: '/images/projects/campus-fire-vr/cover-screens.webp', captionEn: 'Classroom landline emergency prompt & fire scene', captionZh: '教室座机报警弹窗与火场双屏' },
        ],
      },
    ],
    processGallery: [],
  },
  {
    slug: 'balenciaga-cacao',
    order: '08',
    course: 'DECO2018',
    featured: true,
    filterGroup: 'spatial',
    theme: {
      bg: '#F1F2F4',
      surface: '#FFFFFF',
      ink: '#0B0B0D',
      muted: '#52525B',
      primary: '#0B0B0D',
      primaryInk: '#FFFFFF',
      secondary: '#3D2314',
      accent: '#E4E6EB',
      border: '#D4D7DF',
      particleColors: ['#0B0B0D', '#C4C8D0', '#3D2314', '#FFFFFF'],
      isDark: false,
    },
    title: {
      en: 'Balenciaga Cacao: 3D Packaging & Mortise Fabrication',
      zh: 'Balenciaga Cacao：概念包装 3D 渲染与榫卯实体制作',
    },
    shortTitle: 'Balenciaga Cacao',
    tagline: {
      en: 'From AI visual exploration and rejected mag-lev stands to Fusion 360 mortise-and-tenon wood joinery and cast chocolate.',
      zh: '从 AI 形态探索与废弃磁悬浮初模，演进至 Fusion 360 榫卯木盒、Blender 渲染与真实翻模巧克力。',
    },
    category: {
      en: '3D Modeling & Physical Craft',
      zh: '3D 建模与实体造物',
    },
    year: '2024',
    heroImage: '/images/projects/balenciaga-cacao/poster-final.webp',
    cardImage: '/images/projects/balenciaga-cacao/cover-cacao.webp',
    secondaryPreview: '/images/projects/balenciaga-cacao/physical-wood.webp',
    heroOrientation: 'portrait',
    heroAlt: 'Balenciaga Cacao chrome prism packaging and heptagonal chocolate Blender render',
    role: {
      en: 'Solo Industrial & 3D Designer (Fusion 360, Blender, Laser Cutting)',
      zh: '独立 3D 与实体包装设计（Fusion 360 / Blender / 激光切割）',
    },
    timeline: 'Mar – Jun 2024',
    deliverables: {
      en: 'Fusion 360 Parametric CAD, Blender Render Poster, Laser-Cut Wood Box, Cast Chocolate',
      zh: 'Fusion 360 参数化建模、Blender 海报渲染、榫卯激光木盒、真空翻模巧克力',
    },
    tools: ['Fusion 360', 'Blender', 'Laser Cutting', '3D Print + Vacuum Mold'],
    problem: {
      en: 'Early AI prompts produced generic foil wrappers, and my initial white 3D mag-lev stand lacked structural joinery and brand identity.',
      zh: '早期 AI 提示词总生成普通糖纸包装，而初代白色磁悬浮底座方案缺乏真实结构咬合与品牌辨识度。',
    },
    approach: {
      en: 'Modeled a ribbed heptagonal chocolate and interlocking diamond shell in Fusion 360 using glue-free mortise-and-tenon joinery, rendered metallic shaders in Blender, and fabricated both wood and edible prototypes.',
      zh: '在 Fusion 360 中以中国传统榫卯结构建模无胶菱形外壳与七边形纹理巧克力，用 Blender 调校金属节点并打样出木盒与真巧克力实物。',
    },
    metrics: [
      { value: 'Fusion 360', label: { en: 'Glue-Free Mortise & Tenon CAD', zh: '无胶榫卯参数化结构' } },
      { value: 'Blender', label: { en: 'Procedural Cocoa & Chrome Shaders', zh: '程序化可可与铬金属节点' } },
      { value: '2 Prototypes', label: { en: 'Laser-Cut Wood + Edible Chocolate', zh: '激光木盒 + 真实翻模巧克力' } },
    ],
    processIntro: {
      en: 'Complete digital-to-physical progression: AI prompts, rejected white stand, Fusion 360 joinery, Blender shaders, and fabricated prototypes.',
      zh: '完整记录从 AI 探索、废弃初模、Fusion 360 榫卯建模、Blender 材质灯光到激光切割与翻模实物的全过程。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Chocolate Model Iteration (Sketch → CAD → Cast Cacao)', zh: '01 · 巧克力模型迭代（草图 → 3D 打印 → 真巧克力翻模）' },
        summary: {
          en: 'Started from hand-drawn heptagonal prism sketches, modeled ribbed double-B chocolate in Fusion 360, 3D-printed the master mold, and vacuum-cast real dark chocolate.',
          zh: '从手绘六边形与棱纹草图起步，在 Fusion 360 建模双 B 棱纹巧克力本体，3D 打印母模并吸塑翻模出真实黑巧。',
        },
        evidence: {
          en: 'Every geometric ridge was tuned for clean mold release and sculptural shadow contrast.',
          zh: '逐轮调整棱纹坡度与印刻深度，确保吸塑脱模完整且光影锋利。',
        },
        images: [
          { src: '/images/projects/balenciaga-cacao/iter-model-sketch.webp', captionEn: '01 · Hand-drawn faceted prism & ridge sketch', captionZh: '01 · 手绘几何切面与棱纹草图' },
          { src: '/images/projects/balenciaga-cacao/iter-model-cad-bb.webp', captionEn: '02 · Fusion 360 double-B ribbed chocolate CAD', captionZh: '02 · Fusion 360 双 B 棱纹巧克力建模' },
          { src: '/images/projects/balenciaga-cacao/cad-chocolate.webp', captionEn: '03 · Refined heptagonal cacao geometry', captionZh: '03 · 七边形棱纹巧克力参数定稿' },
          { src: '/images/projects/balenciaga-cacao/iter-model-3dprint.webp', captionEn: '04 · 3D-printed black resin/PLA master mold', captionZh: '04 · 3D 打印黑色巧克力母模实物' },
          { src: '/images/projects/balenciaga-cacao/iter-model-casting.webp', captionEn: '05 · Casting preparation with dark chocolate melts', captionZh: '05 · 模具与可可原料翻模浇筑准备' },
          { src: '/images/projects/balenciaga-cacao/physical-chocolate.webp', captionEn: '06 · Final edible cast chocolate prototype', captionZh: '06 · 实际脱模成型的真巧克力成品' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · Packaging Structure Iteration (White Model, CAD Videos & Mortise Wood)', zh: '02 · 巧克力包装迭代（白模 → 榫卯动画 → 激光木盒实物）' },
        summary: {
          en: 'Iterated from AI metallic studies and an abandoned white mag-lev stand to a glue-free Chinese mortise-and-tenon diamond shell engineered in Fusion 360 and laser-cut in plywood.',
          zh: '从 AI 金属探索与废弃初代白模出发，改为 Fusion 360 参数化无胶榫卯菱形外壳，并附完整开合与爆炸装配视频及激光切割实拍。',
        },
        evidence: {
          en: 'Dry-join slots interlock cleanly without glue, verified in CAD motion before laser fabrication.',
          zh: '卡槽公差经 CAD 动态拆装验证，激光切割木片无需胶水即可严丝合缝咬合。',
        },
        videos: [
          { src: '/videos/cacao-whitemodel-cad.mp4', captionEn: 'Video 01 · White-model diamond shell opening simulation', captionZh: '视频 01 · 初代白模菱形外壳开合演示' },
          { src: '/videos/cacao-mortise-exploded.mp4', captionEn: 'Video 02 · Fusion 360 mortise-and-tenon exploded assembly', captionZh: '视频 02 · Fusion 360 榫卯木盒旋转与爆炸装配动画' },
        ],
        images: [
          { src: '/images/projects/balenciaga-cacao/ai-iterations.webp', captionEn: '01 · AI prompt iterations exploring metallic geometry', captionZh: '01 · AI 提示词多轮金属几何形态探索' },
          { src: '/images/projects/balenciaga-cacao/early-v1-stand.webp', captionEn: '02 · Abandoned v1 white mag-lev stand concept', captionZh: '02 · 已废弃的初代白色底座 3D 方案' },
          { src: '/images/projects/balenciaga-cacao/cad-packaging.webp', captionEn: '03 · Fusion 360 mortise-and-tenon interlocking shell', captionZh: '03 · Fusion 360 无胶榫卯菱形外壳' },
          { src: '/images/projects/balenciaga-cacao/iter-pack-lasercut-desk.webp', captionEn: '04 · Fusion 360 CAD alongside laser-cut plywood pieces', captionZh: '04 · 电脑端榫卯图纸与激光切割木片实拍' },
          { src: '/images/projects/balenciaga-cacao/physical-wood.webp', captionEn: '05 · Physical glue-free mortise-and-tenon wood box', captionZh: '05 · 无胶榫卯木盒实体拼装成品' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · Rendering & Poster Iteration (Blender Nodes & Peer Critique)', zh: '03 · 渲染与海报迭代（材质节点、环境光与评审改版）' },
        summary: {
          en: 'Built procedural cocoa & holographic metal shaders in Blender, then revised background contrast, chocolate scale, and shadows after peer critiques from Shiwei Hu and Jana Plumm.',
          zh: '在 Blender 中搭建可可颗粒与全息金属节点，并根据同学评审反馈把背景改为纯色、放大巧克力主体并强化投影层次。',
        },
        evidence: {
          en: 'Balanced dual-spot reflections and dark obsidian framing in the final concept poster.',
          zh: '在终版海报中实现双聚光灯金属反光与高冷曜石黑视觉平衡。',
        },
        images: [
          { src: '/images/projects/balenciaga-cacao/blender-nodes.webp', captionEn: '01 · Blender procedural cocoa & chrome shader nodes', captionZh: '01 · Blender 巧克力与金属材质节点' },
          { src: '/images/projects/balenciaga-cacao/iter-poster-materials.webp', captionEn: '02 · Holographic metal shader & warm vs. metallic lighting test', captionZh: '02 · 全息金属材质与环境光冷暖对比测试' },
          { src: '/images/projects/balenciaga-cacao/iter-poster-feedback.webp', captionEn: '03 · Peer critique revisions (solid backdrop, larger cacao, shadows)', captionZh: '03 · 同伴评审改版记录（纯色背景、放大主体、加强阴影）' },
          { src: '/images/projects/balenciaga-cacao/poster-final.webp', captionEn: '04 · Final Blender studio concept poster', captionZh: '04 · 终版 Blender 概念海报' },
        ],
      },
    ],
    processGallery: [],
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
