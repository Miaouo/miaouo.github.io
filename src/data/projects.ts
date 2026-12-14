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
  outcome: BiText;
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
      en: 'Figma Prototype, Calm Finance System, ADP Grad Show Exhibition',
      zh: 'Figma 交互原型、温和财务系统、ADP 毕业展展陈',
    },
    tools: ['Figma', 'Interaction Systems', 'Visual Design', 'Promo Film'],
    problem: {
      en: 'Across ~1.23M Australian single-parent families (79.8% led by mothers, 22% housing stress vs. 6.9% in two-parent homes), conventional finance apps overwhelm busy parents with dense charts and abrupt bank-access requests.',
      zh: '澳洲约 123 万单亲家庭中 79.8% 由母亲承担（住房压力达 22%，远高于双亲家庭的 6.9%），传统记账工具充斥复杂图表，且常在缺乏说明时直接索取银行流水。',
    },
    approach: {
      en: 'Built around four calm, human-centered modules—Daily Safe-to-Spend, Plain-Language Privacy Onboarding, Gentle Monthly Reflection, and Dedicated Child Goals—helping mothers aged 25–45 rebuild financial order without anxiety.',
      zh: '围绕「日常可用余量、前置白话隐私、温和月度复盘、子女专属储蓄档案」四大核心模块，帮助 25–45 岁单亲妈妈以零压迫感的节奏重建财务秩序。',
    },
    outcome: {
      en: 'Exhibited at the 2025 USyd ADP Annual Graduate Show ("New Ground", Carriageworks) and published in the official exhibition catalogue with a live Figma prototype.',
      zh: '入选 2025 悉尼大学 ADP Carriageworks 年度毕业展并收录官方画册，交付完整可交互 Figma 原型与宣传短片。',
    },
    metrics: [
      { value: 'Grad Show', label: { en: '2025 ADP "New Ground" (Carriageworks)', zh: '入选 2025 ADP 毕业展' } },
      { value: '79.8%', label: { en: 'Single-Parent Homes Led by Mothers (ABS)', zh: '澳洲单亲家庭母亲占比' } },
      { value: '4 Modules', label: { en: 'Home, Privacy, Reflection & Child Goals', zh: '四大核心温和财务模块' } },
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
      en: 'From single-mother transition research, competitive benchmarking & storyboards to 10-peer Think-Aloud testing and multi-round UI simplification.',
      zh: '记录从单亲妈妈转型期调研、竞品对比与故事板、10 人出声思考测试到两轮保真度迭代的完整演进。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Transition Research, Benchmarking & Storyboard', zh: '01 · 转型期调研、竞品对比与场景故事板' },
        summary: {
          en: 'Synthesized OECD/ABS family data, benchmarked general finance tools like Snoop, and grounded our scope in Kathryn’s real-life solo-parenting persona and storyboard.',
          zh: '整合澳洲统计局与社群观察数据，对比通用理财应用 Snoop 的情感缺口，并以单亲妈妈 Kathryn 的人物画像与真实场景故事板锚定设计起点。',
        },
        evidence: {
          en: 'Multi-source triangulation pinpointed sudden income drops, time poverty, and bank-privacy anxiety before wireframing.',
          zh: '通过多源三角验证锁定收入骤降、时间贫困与数据隐私焦虑三大核心痛点。',
        },
        images: [
          { src: '/images/projects/mumate/iter-case-snoop.webp', captionEn: 'Competitive study: Snoop vs. MuMate emotional support positioning', captionZh: '竞品对比：通用记账工具 Snoop 与 MuMate 的情绪定位差异' },
          { src: '/images/projects/mumate/a1b-triangulation.webp', captionEn: 'Assumption prioritization & multi-source triangulation', captionZh: '核心假设优先级与多源三角验证' },
          { src: '/images/projects/mumate/a1b-persona.webp', captionEn: 'Grounded persona: Daily financial & childcare trade-offs', captionZh: '典型人物画像：高压下的日常财务与育儿权衡' },
          { src: '/images/projects/mumate/iter-storyboard.webp', captionEn: 'Kathryn’s emotional journey storyboard from stress to calm order', captionZh: '真实场景故事板：从账单焦虑到重拾秩序的情绪旅程' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · 1st Iteration (Lo-Fi → Mid-Fi) & 10-Peer Think-Aloud', zh: '02 · 第一轮迭代（低保真 → 中保真）与 10 人出声思考测试' },
        summary: {
          en: 'User testing showed budgeting was the most valuable anchor—leading us to strip away distracting Bulk-Buy & To-Do features and introduce step-by-step onboarding.',
          zh: '10 人出声思考与 SUS 测试确认“清晰预算”是最核心价值，据此砍掉偏离主线的团购与待办列表，补全分步新手引导。',
        },
        evidence: {
          en: 'Added upfront plain-language bank consent before any financial upload to resolve trust hesitation.',
          zh: '在银行流水导入前新增大白话隐私说明，显著消除信息安全顾虑。',
        },
        images: [
          { src: '/images/projects/mumate/iter-report-1st.webp', captionEn: '1st Iteration (Low → Mid-Fi): Focusing on core budgeting & removing Bulk-Buy', captionZh: '第一轮迭代（低→中保真）：聚焦核心预算并剔除冗余模块' },
          { src: '/images/projects/mumate/process-1-insights.webp', captionEn: '10-Peer Think-Aloud usability insights & module convergence', captionZh: '10 人出声思考可用性洞察与功能收敛' },
          { src: '/images/projects/mumate/iter-1-lofi-midfi.webp', captionEn: 'Wireframe evolution: Onboarding & calm spending flow', captionZh: '线框演进：轻量化引导与温和记账路径' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · 2nd Iteration (Mid → Hi-Fi) & Before/After Refinements', zh: '03 · 第二轮迭代（中→高保真）与测试前后细节对照' },
        summary: {
          en: 'Refined emotional warmth and personalization: added child-specific profiles (tuition, daycare), moved emergency funds into flexible categories, and clarified upcoming bills.',
          zh: '围绕情感联结与个性化完成高保真精修：新增子女专属预算档案、将应急金纳入灵活分类并优化账单提醒层级。',
        },
        evidence: {
          en: 'Every Before/After adjustment reduced cognitive clutter while keeping balances calm and actionable.',
          zh: '每一处测试前后对比均以降低认知负担、消除焦虑感为导向。',
        },
        images: [
          { src: '/images/projects/mumate/iter-report-2nd.webp', captionEn: '2nd Iteration (Mid → Hi-Fi): Child profiles & contextual budget cues', captionZh: '第二轮迭代（中→高保真）：子女档案与情景化预算提示' },
          { src: '/images/projects/mumate/iter-report-before-after.webp', captionEn: 'Detailed Before & After UI comparison across budget, bills & categories', captionZh: '测试前后界面细节总对照：简化版式、子女预算与应急分类' },
          { src: '/images/projects/mumate/process-2-onboarding.webp', captionEn: 'Finalized step-by-step privacy & onboarding flow', captionZh: '隐私告知与轻量化新手引导定稿' },
          { src: '/images/projects/mumate/process-5-new-features.webp', captionEn: 'Child profiles & personal privacy control refinements', captionZh: '子女档案与隐私控制权限细化' },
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
      en: 'Turning 5-minute CO₂, sound, and light logs into clear cleaning windows for 4 office zones.',
      zh: '将 4 个办公区每 5 分钟记录的 CO₂、噪声与光照数据，转化为清晰直观的清洁排班窗口。',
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
      en: 'Solo Designer & Front-End Developer (HTML / CSS / JS · VS Code · Cursor)',
      zh: '独立交互设计与前端开发（HTML / CSS / JS · VS Code · Cursor）',
    },
    timeline: 'Mar – Jun 2025',
    deliverables: {
      en: 'Live Multi-Page Web App, Real-Time Sensor Engine, Dual-Role Views',
      zh: '可运行多页面 Web 应用、实时传感引擎、双角色数据视图',
    },
    tools: ['HTML / CSS / JS', 'VS Code', 'Cursor', 'Data Visualization'],
    problem: {
      en: 'Fixed cleaning rounds interrupt busy office staff and waste effort in empty rooms, while raw IEQ sensor CSVs are unreadable for frontline cleaning teams.',
      zh: '固定时间清扫常在办公高峰打扰员工，而原始环境传感器 CSV 日志对一线清洁团队而言难以直接阅读。',
    },
    approach: {
      en: 'Follows a three-step Monitor → Analyze → Optimize pipeline across 4 office zones, combining 5-minute CO₂, sound (dB), and light (lux) telemetry into a live browser platform serving both facility managers and cleaners.',
      zh: '构建「实时监测 → 规律分析 → 排班优化」三段式数据流水线，聚合四区每 5 分钟级 CO₂、噪声与光照数据，在浏览器中直接运行，同步服务管理层与一线清洁团队。',
    },
    outcome: {
      en: 'Shipped as a live multi-page browser application built in HTML, CSS, and JavaScript—complete with both strategic manager overview and daily cleaner schedule views.',
      zh: '以原生 HTML、CSS 与 JavaScript 落地浏览器端实时可运行应用，完整覆盖管理决策与一线清洁双角色视图。',
    },
    metrics: [
      { value: '4 Zones', label: { en: '1-Month 5-Min CO₂, SPL & Lux Logs', zh: '整月 5 分钟级四区传感日志' } },
      { value: 'Dual-Role', label: { en: 'Manager Landing + Cleaner Dashboard', zh: '管理决策页 + 清洁执行看板' } },
      { value: 'Live Demo', label: { en: 'Runs Natively in Browser', zh: '浏览器端实时可交互原型' } },
    ],
    liveDemoUrl: '/demos/cleanzone/landing.html',
    liveDemoDashboardUrl: '/demos/cleanzone/index.html',
    processIntro: {
      en: 'Initial comfort & pollution wireframes, 10-peer role-play testing pivots (8 cleaners + 2 managers), and chart-by-chart code refinements.',
      zh: '记录从初期舒适度与热力图线框、10 人角色扮演测试（8 清洁员 + 2 经理）到图表逐项重构的完整过程。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Initial Wireframes & Data Hierarchy', zh: '01 · 初期信息架构与三视图线框' },
        summary: {
          en: 'Mapped employee discomfort bubbles, spatial CO2/humidity heatmaps, and expandable time-slot recommendation cards before writing D3.js code.',
          zh: '在编码前系统绘制了员工不适度气泡排行、空间空气质量热力图与可展开时段建议卡片线框。',
        },
        evidence: {
          en: 'Established a clear 3-tier hierarchy (Comfort Overview → Pollution Heatmap → Time-Slot Cards) alongside notebook explorations.',
          zh: '确立“总览—热力—排班”三层结构，并辅以手绘笔记本草图推演视觉编码。',
        },
        images: [
          { src: '/images/projects/cleanzone/iter-wireframe-comfort.webp', captionEn: 'Early wireframe: Zone discomfort ranking & PMV/PPD bubble view', captionZh: '初期线框：区域舒适度排行与冷热不适气泡视图' },
          { src: '/images/projects/cleanzone/iter-wireframe-heatmap.webp', captionEn: 'Early wireframe: Spatial CO2 & humidity block heatmap', captionZh: '初期线框：空间 CO2 与温湿度区块热力图' },
          { src: '/images/projects/cleanzone/iter-wireframe-cards.webp', captionEn: 'Early wireframe: Expandable hourly rationale cards', captionZh: '初期线框：可点击展开每小时依据的建议卡片' },
          { src: '/images/projects/cleanzone/sketch-timeslots.webp', captionEn: 'Notebook hand sketch: Recommended vs. avoid cleaning windows', captionZh: '笔记本手绘：推荐与避让清扫时段卡片推演' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · 10-Peer Role-Play Testing & Dual-Audience Split', zh: '02 · 10 人角色扮演测试与双受众架构重构' },
        summary: {
          en: 'Role-play testing with 8 cleaner and 2 manager participants revealed two distinct workflows: managers needed a strategic overview separate from daily cleaner schedules.',
          zh: '10 人角色扮演测试发现“决策层（经理）”与“执行层（清洁员）”需求截然不同，推动拆分管理落地页与日常排班看板，并汇总 8 项关键改版。',
        },
        evidence: {
          en: 'Cleaners misread complaint-rate percentages and struggled scanning vertical schedule columns.',
          zh: '一线测试者普遍误读“投诉占比饼图”且在竖排时间表中扫描耗时较长。',
        },
        images: [
          { src: '/images/projects/cleanzone/iter-testing-summary.webp', captionEn: 'Summary of 8 key UI & visualization revisions driven by role-play testing', captionZh: '角色扮演测试驱动的 8 项界面与图表重构总览' },
          { src: '/images/projects/cleanzone/slice-1-landing.webp', captionEn: 'Pivot 01 · Split dedicated manager landing page from daily operations', captionZh: '改版 01 · 拆分管理决策落地页与每日清洁看板' },
          { src: '/images/projects/cleanzone/slice-2-modal-scroll.webp', captionEn: 'Pivot 02 · Removed redundant scenario block & enabled modal scrolling', captionZh: '改版 02 · 删除冗余场景块并修复弹窗滚动浏览' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · Chart Refinements & AI-Assisted Code Audits', zh: '03 · 核心图表代码重构与逻辑复核' },
        summary: {
          en: 'Pivoted the weekly schedule from vertical columns to a horizontal Mon–Fri heatmap, added a 4th green Cleaning Suitability curve, and replaced the misleading pie chart with raw counts.',
          zh: '将排班热力图重构为横向 Mon–Fri 时间轴、在趋势图中新增第 4 条绿色适宜度曲线，并用原始投诉次数直排取代误导性饼图。',
        },
        evidence: {
          en: 'Rewrote AI-suggested chart scaffolding to match real CSV timestamps and cleaner mental models.',
          zh: '在 AI 辅助调试中剔除不合理的百分比建议，确保每一行 D3/Plotly 逻辑严格贴合清洁员直觉。',
        },
        images: [
          { src: '/images/projects/cleanzone/slice-3-heatmap-horizontal.webp', captionEn: 'Pivot 03 · Horizontal heatmap layout + 4th Cleaning Suitability line', captionZh: '改版 03 · 排班改为横向热力图并新增第 4 条适宜度曲线' },
          { src: '/images/projects/cleanzone/slice-4-pie-removed.webp', captionEn: 'Pivot 04 · Removed misleading pie chart in favor of raw weekly counts', captionZh: '改版 04 · 移除误导性饼图，改为清晰周频次计数' },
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
      en: 'A stigma-free digital co-care companion helping people with PMDD express cyclical mood shifts gently—with zero streak pressure and healthy AI boundaries.',
      zh: '面向 PMDD 群体的去污名数字共护平台，以温和情绪表达、极简无障碍关怀与健康 AI 边界替代冰冷的医疗打卡。',
    },
    category: {
      en: 'Ethical Product & Co-Care UX',
      zh: '伦理关怀产品与共护体验',
    },
    year: '2025',
    heroImage: '/images/projects/moonphase/cover-lune.webp',
    cardImage: '/images/projects/moonphase/cover-lune.webp',
    secondaryPreview: '/images/projects/moonphase/popup-vote-board.webp',
    heroOrientation: 'landscape',
    heroAlt: 'MoonPhase LUNE emotion tracking interface and lavender mood palette',
    role: {
      en: 'Ethical Experience Designer & Co-Design Facilitator',
      zh: '伦理体验设计师与参与式共创引导师',
    },
    timeline: 'Mar – Jun 2025',
    deliverables: {
      en: 'LUNE Co-Care App Concept, Simplified Care Mode, Ethical Guardrail System',
      zh: 'LUNE 共护应用方案、极简关怀模式、AI 伦理边界系统',
    },
    tools: ['Ethical UX', 'Inclusive Design', 'Co-Design', 'Figma'],
    problem: {
      en: 'PMDD triggers intense cyclical distress often dismissed as "moodiness," yet existing health apps feel clinical, push daily streak guilt, and overlook supporters and marginalized voices.',
      zh: 'PMDD 带来剧烈的周期性情绪波动却常被误解为“矫情”；现有健康应用往往医疗感过重、堆砌打卡积分压力，也忽略了支持者与边缘群体的表达需求。',
    },
    approach: {
      en: 'Centers emotional safety across four gentle pillars: inclusive identity & voice-assisted Simplified Mode, bounded AI listening, an anti-algorithmic Co-Caring Community, and opt-in real-world connection cards.',
      zh: '围绕「多元身份与语音极简模式、有边界的温和 AI 倾听、去点赞竞争的共护社区、非强制现实微联结任务卡」四大支柱，打造零评判的安心陪伴空间。',
    },
    outcome: {
      en: 'Delivered the stigma-free LUNE co-care system uniting inclusive voice-reading Simplified Mode, anti-algorithmic peer support, and explicit AI rest boundaries.',
      zh: '交付去打卡压力的 LUNE 四支柱共护方案，内置语音朗读极简模式、去流量竞争社区与清晰的 AI 健康边界规范。',
    },
    metrics: [
      { value: '4 Pillars', label: { en: 'Identity · AI Care · Community · Reality Cards', zh: '四大核心温和共护支柱' } },
      { value: 'Zero Streaks', label: { en: 'No Gamified Guilt or Popularity Likes', zh: '彻底消除打卡与流量点赞压力' } },
      { value: 'Inclusive', label: { en: 'Voice Reading & Simplified Care Mode', zh: '内置语音朗读与极简无障碍模式' } },
    ],
    processIntro: {
      en: 'From campus cardboard pop-up (25 visitors) and two co-design workshops (n=7) to full ethical risk auditing and v1 → v2 redesign.',
      zh: '完整记录从 25 人次校园纸板快闪、两轮共创工作坊（n=7）、主题编码到伦理风险审计与 v1→v2 重设计的演进全貌。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Campus Pop-Up (25) & Co-Design Workshops (n=7)', zh: '01 · 校园快闪投票墙（25 人）与两轮共创工坊（n=7）' },
        summary: {
          en: 'Set up an outdoor cardboard Read & Vote + High-Five pop-up on campus and co-facilitated two workshops (Word Cards, Metaphor Drawing, and Ideation) as Facilitator A.',
          zh: '在悉尼大学广场搭建纸板故事投票墙与击掌留言板，并作为 Facilitator A 引导两轮共创工作坊（词卡叙事、隐喻绘画与共创发散）。',
        },
        evidence: {
          en: 'Participants rejected clinical symptom forms and painted vivid metaphors—a pulled-ear rabbit, rollercoaster, and protective hedgehog.',
          zh: '参与者普遍排斥冰冷症状表，用被揪耳朵的兔子、过山车与小刺猬生动描绘真实处境。',
        },
        images: [
          { src: '/images/projects/moonphase/popup-vote-board.webp', captionEn: 'Campus Pop-Up: Read & Vote cardboard wall with real PMDD quotes', captionZh: '校园快闪：纸板故事投票墙' },
          { src: '/images/projects/moonphase/popup-campus-crowd.webp', captionEn: '25 passersby engaging and sharing support on campus', captionZh: '25 人次悉大校园快闪现场互动' },
          { src: '/images/projects/moonphase/field-hands-drawing.webp', captionEn: 'Workshop 1: Participants sketching cyclical emotion scales on cardboard', captionZh: '工作坊一：参与者手绘周期情绪刻度' },
          { src: '/images/projects/moonphase/iter-ideation-ws.webp', captionEn: 'Workshop 2: Co-design ideation & feature voting session', captionZh: '工作坊二：共创功能发散与投票现场' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · Thematic Coding & LUNE v1.0 Initial Prototype', zh: '02 · 主题编码洞察与 LUNE v1.0 初版原型' },
        summary: {
          en: 'Reflexive thematic analysis surfaced fear of stigma and need for quiet empathy, shaping our first v1.0 concept across Mood Calendar, Community, and AI Chat.',
          zh: '通过反思性主题编码提炼出“害怕被贴标签”与“渴望被安静理解”的核心洞察，构建出包含周期日历、社区与 AI 聊天的 v1.0 初版方案。',
        },
        evidence: {
          en: 'Mapped both PMDD users and supporters side-by-side to uncover communication blind spots.',
          zh: '同步梳理体验者与亲友支持者双方痛点，定位沟通错位环节。',
        },
        images: [
          { src: '/images/projects/moonphase/research-themes-1.webp', captionEn: 'Thematic coding Theme 1: Masking distress & fear of stigma', captionZh: '主题编码 Theme 1：隐藏痛苦与害怕污名化' },
          { src: '/images/projects/moonphase/research-themes-2.webp', captionEn: 'Thematic coding Theme 4: Seeking genuine, low-pressure support', captionZh: '主题编码 Theme 4：渴望真实温和的支持' },
          { src: '/images/projects/moonphase/iter-v1-calendar.webp', captionEn: 'LUNE v1.0 early feature architecture: Mood Calendar & Check-In', captionZh: 'LUNE v1.0 初版功能方案：情绪日历与记录原型' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · Ethical Risk Audit & v1 → v2.0 Redesign', zh: '03 · 伦理风险审计与 v1→v2.0 全面重设计' },
        summary: {
          en: 'Audited v1.0 across individual, community, and societal harms—exposing like-driven emotional performance, AI over-reliance, and exclusion of older or non-binary users.',
          zh: '从个体、社区与社会三层对 v1.0 进行严格伦理自查，揪出点赞引发的情绪表演、AI 过度依赖及边缘群体排斥风险，并在 v2.0 中系统性重设计。',
        },
        evidence: {
          en: 'Replaced share-for-points with opt-in Reality Support Task Cards, added Simplified Mode + voice reading, rest prompts, and user-created identity tags.',
          zh: '移除转发积分机制，新增多元身份与极简朗读模式、AI 休息边界提醒、现实微联结任务卡与「今日共鸣之声」。',
        },
        images: [
          { src: '/images/projects/moonphase/iter-ethics-journey.webp', captionEn: 'Ethical journey audit: Mapping consent, AI reliance & stigma risks', captionZh: '伦理旅程审计：定位知情同意、AI 依赖与污名风险点' },
          { src: '/images/projects/moonphase/iter-ethics-risks.webp', captionEn: 'Stakeholder harm matrix: User vs. Supporter & marginalized groups', captionZh: '利益相关者风险矩阵：体验者、支持者与弱表达群体隐患' },
          { src: '/images/projects/moonphase/v2-reiterate-1.webp', captionEn: 'v2.0 Redesign Part 1: Inclusive identity options & Simplified Mode', captionZh: 'v2.0 改版上篇：多元身份选项与语音极简模式' },
          { src: '/images/projects/moonphase/v2-reiterate-2.webp', captionEn: 'v2.0 Redesign Part 2: Reality Task Cards, AI rest cues & Voices of Resonance', captionZh: 'v2.0 改版下篇：现实联结卡、休息提示与今日共鸣之声' },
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
      en: 'WCAG AAA Figma Design System, Privacy-First AR UX, Live HTML Prototype',
      zh: 'WCAG AAA 设计系统、前置隐私 AR 体验、可交互 HTML 原型',
    },
    tools: ['Figma Variables', 'WCAG AAA', 'AR Try-On UX', 'HTML / CSS Prototype'],
    problem: {
      en: 'Online apparel return rates run three times higher than brick-and-mortar retail due to inconsistent brand sizing, while abrupt AR camera prompts erode shopper trust before try-on even begins.',
      zh: '跨品牌尺码不统一导致网购服饰退货率高达线下三倍，而传统 AR 试衣应用突兀的相机授权弹窗常在试穿开始前就劝退用户。',
    },
    approach: {
      en: 'Pairs transparent upfront camera consent and visual Do’s & Don’ts body-upload guides with a calm 60/30/10 cool-tone WCAG AAA palette (up to 16.02:1 contrast) and an interactive 8-flow HTML prototype.',
      zh: '将前置相机隐私告知、正反拍照指引与既往模型管理融入克制的 60/30/10 冷调紫灰 WCAG AAA 体系（最高 16.02:1 对比度），并同步落地 8 屏可交互 HTML 原型。',
    },
    outcome: {
      en: 'Verified WCAG AAA contrast ratios (7.19–16.02:1) across the entire 60/30/10 design system and shipped a playable 8-screen HTML virtual try-on prototype.',
      zh: '全套 60/30/10 冷调设计系统通过 7.19–16.02:1 WCAG AAA 无障碍实测，并同步交付 8 屏可交互 HTML 虚拟试衣原型。',
    },
    metrics: [
      { value: 'WCAG AAA', label: { en: '60/30/10 Cool-Tone Contrast (16.02:1)', zh: '60/30/10 官方高对比色板' } },
      { value: '8 Flows', label: { en: 'Live Interactive AR Try-On HTML App', zh: '8 屏完整可交互试衣原型' } },
      { value: 'Privacy-First', label: { en: 'Upfront Consent & Guided Body Capture', zh: '前置隐私授权与拍照引导' } },
    ],
    figmaUrl:
      'https://www.figma.com/proto/gAn5kZ4JSWAguKL7huuwox/FitRealm-%E2%80%94-Mobile-AR-Try-On--Final-?node-id=53-827&t=OfJGGbDdLupApLx0-1&scaling=scale-down&content-scaling=fixed&page-id=53%3A767&starting-point-node-id=53%3A827',
    figmaLabel: { en: 'Play Figma Prototype', zh: '体验 Figma 交互原型' },
    processIntro: {
      en: 'From lo-fi wireframes and Heuristic Evaluation (H1/H3/H5) to n=4 Think-Aloud testing (SUS 71.9), multi-round UI fixes, and WCAG AAA verification.',
      zh: '记录从低保真线框与启发式评估、4 人出声思考测试（SUS 71.9）、三轮界面反馈改版到 WCAG AAA 对比度重构的全过程。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Lo-Fi Wireframes, User Flow & Heuristic Evaluation', zh: '01 · 低保真线框、用户流程与启发式评估（HE）' },
        summary: {
          en: 'Scoped sizing uncertainty via 33 surveys and 4 interviews, mapped the complete 5-section user flow, and applied Heuristic Evaluation (H1/H3/H5) to move privacy warnings ahead of camera capture.',
          zh: '经 33 份问卷与 4 位深访锁定尺码盲猜痛点，绘制全链路用户流程图，并依据启发式评估（H1/H3/H5）将隐私授权提示前移至拍照之前。',
        },
        evidence: {
          en: 'Added explicit Continue / Back controls and separated browsing from camera upload.',
          zh: '补齐清晰的继续/返回控制，厘清衣橱浏览与相机建档的边界。',
        },
        images: [
          { src: '/images/projects/fitrealm/iter-a5-wireframes-he.webp', captionEn: 'Wireframes & Heuristic Evaluation: Moving privacy alert ahead of capture (H1/H3/H5)', captionZh: '线框与启发式评估：前置隐私告知与明确导航按钮（H1/H3/H5）' },
          { src: '/images/projects/fitrealm/iter-a5-userflow.webp', captionEn: 'Complete 5-module FitRealm user flow & delete confirmation paths', captionZh: '完整五模块用户流程与删除二次确认路径' },
          { src: '/images/projects/fitrealm/sketches-lofi.webp', captionEn: 'Initial hand-drawn lo-fi wireframes', captionZh: '早期手绘低保真线框手稿' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · Think-Aloud Testing (n=4, SUS 71.9) & 3-Round Revisions', zh: '02 · 出声思考测试（n=4 · SUS 71.9）与三轮反馈迭代' },
        summary: {
          en: '4-peer Think-Aloud evaluation (SUS 71.9) surfaced crowded AR screens, inconsistent heart icons, hidden saved-model entries, and confusing separate Unlike/Delete actions.',
          zh: '4 人出声思考测试（SUS 71.9）暴露出界面拥挤、收藏心形图标不统一、既往模型入口隐蔽及取消收藏/删除操作重复等问题，据此完成 3 轮逐屏迭代。',
        },
        evidence: {
          en: 'Unified icons, simplified AR controls, merged Unlike/Delete cleanly, and added body-shape selection feedback.',
          zh: '统一图标规范、精简 AR 操作栏、合并删除流程并强化体型参数选中反馈。',
        },
        images: [
          { src: '/images/projects/fitrealm/task-success-chart.webp', captionEn: 'Think-Aloud task completion & SUS 71.9 usability diagnostic', captionZh: '出声思考任务完成率与 SUS 71.9 可用性诊断' },
          { src: '/images/projects/fitrealm/iter-a5-iter-1.webp', captionEn: 'Iteration 1→2→3: Decluttering AR entry, unifying icons & adding privacy settings', captionZh: '第 1→2→3 轮迭代：精简拥挤界面、统一收藏图标与强化隐私设置' },
          { src: '/images/projects/fitrealm/iter-a5-iter-2.webp', captionEn: 'Iteration 1→2: Simplifying navigation & merging Unlike/Delete actions', captionZh: '第 1→2 轮迭代：简化界面复杂度并合并取消收藏/删除操作' },
          { src: '/images/projects/fitrealm/iter-body-shape.webp', captionEn: 'Body-shape calibration & button selection state refinement', captionZh: '体型参数校准与按钮选中态反馈迭代' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · WCAG AAA 60/30/10 Palette & Privacy Screen Polish', zh: '03 · WCAG AAA 60/30/10 对比度重构与隐私界面定稿' },
        summary: {
          en: 'Replaced low-contrast pastel buttons with the verified 60% #F5F5FA / 30% #8C95C4–#4F4F71 / 10% #1A1A1A system reaching 7.19–16.02:1 AAA ratios.',
          zh: '弃用对比度不足的浅色按钮，全面落地 60/30/10 冷调紫灰高对比色板（实测达 7.19–16.02:1 AAA 级）。',
        },
        evidence: {
          en: 'Verified final Home & Privacy/AR flows before building the interactive HTML prototype.',
          zh: '完成首页入口与前置隐私 AR 界面的最终对比度校对并落地 HTML 原型。',
        },
        images: [
          { src: '/images/projects/fitrealm/wcag-golden-ratio.webp', captionEn: 'Official 60/30/10 WCAG AAA contrast ratio verification', captionZh: '官方 60/30/10 无障碍对比度实测验证' },
          { src: '/images/projects/fitrealm/iter-home.webp', captionEn: 'Home & saved-model entry clarity comparison', captionZh: '首页与既往模型入口改版前后对照' },
          { src: '/images/projects/fitrealm/iter-privacy-ar.webp', captionEn: 'Upfront privacy consent & AR Studio refinement', captionZh: '前置隐私授权与 AR 试衣间改版对照' },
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
      en: 'Rhino 3D Spatial Shelter, 6 Interactive Modules, High-Contrast Transit System',
      zh: 'Rhino 3D 空间站台设计、6 大交互模块、高对比度导视配色系统',
    },
    tools: ['Rhino 3D', 'Spatial UX', 'Physical Interaction', 'Color Psychology'],
    problem: {
      en: 'With TfNSW bus on-time performance at 69.9%, 90.7% of surveyed Sydney commuters felt impatient during delays and 95.3% defaulted to anxious phone scrolling.',
      zh: '在悉尼公交准点率 69.9% 的背景下，90.7% 的通勤者因信息不透明而候车焦躁，95.3% 只能靠反复刷手机消磨时间。',
    },
    approach: {
      en: 'Splits the shelter into a lively Front Social Arena (dual-pump balloon racing, cushioned "kick me" pad, Smile Cartoon Printer, audio-visual arrival totem) and a quiet Side Sanctuary stocked with reusable tactile toys for introverted commuters.',
      zh: '将公交站台划分为正面活跃互动区（双人气球对战、高回弹发泄踢垫、微笑卡通打印机与声画到站播报）与侧面内向者静谧触觉角（可循环环保捏捏乐、按压气泡与单手陀螺），兼顾不同性格通勤者的情绪安抚需求。',
    },
    outcome: {
      en: 'Delivered a complete Rhino 3D dual-personality transit shelter spanning 6 interactive modules and an outdoor-verified 11.10:1 amber-and-charcoal contrast system.',
      zh: '交付完整 Rhino 3D 双人格候车空间方案，集成六大触觉交互模块与实测 11.10:1 户外高对比度导视配色体系。',
    },
    metrics: [
      { value: '6 Modules', label: { en: 'Voice Totem · LED · Printer · Kick · Balloons · Fidgets', zh: '六大实体触觉与数字模块' } },
      { value: '90.7%', label: { en: 'Sydney Commuters Reporting Wait Impatience', zh: '悉尼通勤者候车焦躁比例' } },
      { value: '11.10:1', label: { en: 'Amber #FFB400 / Charcoal #22211F Contrast', zh: '琥珀黄与炭黑导视对比度' } },
    ],
    processIntro: {
      en: 'From commuter surveys & 3 competing concepts to Week 10 full-scale cardboard testing (n=6, SUS 81.25), heuristic fixes, and 4-stage Rhino 3D color evolution.',
      zh: '完整记录从通勤问卷调研与三方案比选、第 10 周 1:1 纸板实测（n=6，SUS 81.25）、启发式改版到 Rhino 3D 四轮体块与配色演进的全过程。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Commuter Field Research & 3-Concept Selection', zh: '01 · 通勤调研数据与三套备选概念比选' },
        summary: {
          en: 'Synthesized 43 surveys, 9 interviews, and Yue’s rainy waiting journey map, then compared three spatial concepts (Artist Screen, Emotional First Aid Kit, and Music Chair).',
          zh: '综合 43 份问卷、9 位访谈与雨天候车旅程图，对比“艺术涂鸦墙、情绪急救站、音乐放松椅”三套备选方案，最终以 63.3% 缓解率锁定情绪急救站。',
        },
        evidence: {
          en: 'Combined physical stress release, live bus arrival cues, and quiet side fidgets in one unified shelter concept.',
          zh: '确立“肢体释压 + 实时到站安心提示 + 侧面静谧解压”的综合空间方向。',
        },
        images: [
          { src: '/images/projects/bus-station/iter-a1-survey.webp', captionEn: 'Field survey (n=43): Waiting duration distribution & commuter impatience', captionZh: '通勤问卷洞察（n=43）：候车时长分布与焦躁痛点' },
          { src: '/images/projects/bus-station/journey-yue.webp', captionEn: 'Yue commuter waiting journey map under Sydney bus delays', captionZh: '通勤者 Yue 雨天候车焦虑旅程图' },
          { src: '/images/projects/bus-station/iter-a3-concept-artist.webp', captionEn: 'Concept 1 (Rejected): Public Artist Interactive Screen', captionZh: '备选方案 1（未选用）：公共艺术涂鸦互动屏' },
          { src: '/images/projects/bus-station/iter-a3-concept-kit.webp', captionEn: 'Concept 2 (Selected): Emotional First Aid Kit shelter catharsis area', captionZh: '胜出方案 2：情绪急救站候车减压装置' },
          { src: '/images/projects/bus-station/iter-a3-concept-chair.webp', captionEn: 'Concept 3 (Rejected): Auto-sensing Musical Chair', captionZh: '备选方案 3（未选用）：自动感应音乐放松椅' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · Week 10 Cardboard Test (n=6, SUS 81.25) & Heuristic Audit', zh: '02 · 第 10 周 1:1 纸板实测（n=6 · SUS 81.25）与启发式改版' },
        summary: {
          en: 'Built a full-scale cardboard shelter tested live with 6 peers (SUS 81.25 GOOD) plus a named heuristic evaluation that drove four crucial structural upgrades.',
          zh: '搭建 1:1 等比纸板站台完成 6 人现场实测（SUS 81.25 分），结合启发式评估落地四项关键改版：新增双人打气互动、增设 LED 与语音到站播报防误车、淘汰一次性气泡膜改环保玩具。',
        },
        evidence: {
          en: 'Participants worried they might miss the bus while playing—directly prompting the audio-visual arrival totem.',
          zh: '受试者反馈玩得投入时担心错过公交，直接催生了声画同步到站播报灯柱。',
        },
        images: [
          { src: '/images/projects/bus-station/cardboard-front.webp', captionEn: 'Week 10 full-scale cardboard mid-fi front elevation', captionZh: '第 10 周 1:1 等比纸板正面实测原型' },
          { src: '/images/projects/bus-station/testing-balloons.webp', captionEn: 'Live testing: Participant inflating smiley stress balloons', captionZh: '现场测试：受试者按压充气笑脸气球' },
          { src: '/images/projects/bus-station/cardboard-side-fidgets.webp', captionEn: 'Cardboard side panel prototype testing tactile fidgets', captionZh: '纸板侧面解压区原型触觉测试' },
          { src: '/images/projects/bus-station/iter-a4-heuristic.webp', captionEn: 'Named Heuristic Evaluation diagnostic table', captionZh: '启发式可用性专家评估记录表' },
          { src: '/images/projects/bus-station/iter-a4-broadcast-fix.webp', captionEn: 'Post-testing upgrade: Adding voice broadcast & LED countdown strip', captionZh: '测试后改版：增设语音播报与 LED 到站滚动屏防误车' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · Rhino 3D Modeling & Outdoor Contrast Verification', zh: '03 · Rhino 3D 体块迭代与户外对比度验证（见下方交互切换台）' },
        summary: {
          en: 'Iterated across four Rhino 3D passes—starting from the monochrome white shell, trialing mint green and amber trim, before locking #FFB400 Amber & #22211F Charcoal.',
          zh: '在 Rhino 3D 中历经四轮建模与配色迭代——从纯白初模起步，经薄荷绿与琥珀镶边试色，最终定稿 11.10:1 户外高对比度琥珀黄与暖炭黑。',
        },
        evidence: {
          en: 'Inspect all 4 Rhino 3D stages interactively below (starting from Stage 01 Pure White).',
          zh: '下方可交互点击切换全部四轮 Rhino 3D 体块与配色演进（默认从纯白体块开始）。',
        },
        images: [
          { src: '/images/projects/bus-station/color-spec.webp', captionEn: 'Verified 11.10:1 outdoor contrast audit (#FFB400 on #22211F)', captionZh: '户外高对比度配色验证（11.10:1 AAA）' },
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
      en: 'Interactive Figma Prototype, 3-Surface Design System, CarPlay Handoff',
      zh: 'Figma 交互原型、三端统一设计系统、CarPlay 语音接力',
    },
    tools: ['Figma', 'Multi-Device UX', 'Automotive HUD', 'Motion Specs'],
    problem: {
      en: 'Australian urban drivers face the world’s highest daily parking fees alongside opaque availability and confusing street signs, while NSW L/P licence laws strictly forbid handheld phone touches while driving.',
      zh: '澳洲城市通勤司机面临高昂停车费、车位空置不透明与复杂路牌困扰，同时新州 L/P 牌驾照严禁行车途中使用手持手机。',
    },
    approach: {
      en: 'Connects pre-trip iPhone discovery, a 1194×834 landscape in-car iPad bay-booking cockpit, and hands-free CarPlay voice guidance—anchored by a live liquid-wave session timer and transparent hourly rates.',
      zh: '无缝衔接手机端出发前比价寻位、1194×834 横屏车载 iPad 预约中控与 CarPlay 零触碰语音引导，以液位环形计时器直观呈现剩余泊车时长。',
    },
    outcome: {
      en: 'Delivered a unified 3-surface design system (iPhone, 1194×834 Landscape iPad, and CarPlay) with full interactive Figma flows aligned to NSW L/P driver laws.',
      zh: '交付符合新州 L/P 牌交规约束的 iPhone / 1194×834 横屏 iPad / CarPlay 三端统一设计系统与可玩 Figma 原型。',
    },
    metrics: [
      { value: '3 Surfaces', label: { en: 'iPhone · 1194×834 iPad · CarPlay', zh: '三端比例无缝协同' } },
      { value: 'NSW Law', label: { en: 'L/P Driver Hands-Free Compliance', zh: '符合新州 L/P 牌驾驶法规' } },
      { value: 'Liquid HUD', label: { en: 'Real-Time Circular Wave Timer', zh: '实时液位环形倒计时动效' } },
    ],
    figmaUrl:
      'https://www.figma.com/proto/CCUTJtK5qL3hbOL6wpR6F8/2200-CAR?node-id=1-20701&t=H8AweLk0oUWalfBr-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A25914&show-proto-sidebar=1',
    figmaLabel: { en: 'Play Figma Prototype', zh: '体验 Figma 交互原型' },
    processIntro: {
      en: 'Chronological evolution from concept decision matrix and storyboards to 6-expert heuristic reviews, iPad landscape pivot, and V1–V3 usability refinements.',
      zh: '按时间顺序梳理从概念决策矩阵、故事板、6 位专家启发式评审、iPad 竖转横架构重构到 V1–V3 测试迭代的完整脉络。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Concept Mindmap, Crazy 8s & Decision Matrix', zh: '01 · 概念发散、Crazy 8s 与决策矩阵评分' },
        summary: {
          en: 'Evaluated three parking concepts (Smart Parking App 54 pts vs. AR Parking 50 pts vs. Parking Share 40 pts) alongside affinity mapping, commuter storyboards, and lo-fi flows.',
          zh: '通过思维导图、Crazy 8s 与决策矩阵对比三套方案（Smart Parking 54 分胜出），并完成亲和图、通勤故事板与多端低保真线框。',
        },
        evidence: {
          en: 'Surfaced price transparency, live bay counts, and NSW permit rules as top driver priorities.',
          zh: '明确将价格对比、实时空位与交规提示确立为首屏核心信息。',
        },
        images: [
          { src: '/images/projects/parkio/iter-a4-decision-matrix.webp', captionEn: 'Decision Matrix scoring: Smart Parking App (54) vs. AR (50) vs. Share (40)', captionZh: '概念决策矩阵评分：智慧停车（54）vs. AR（50）vs. 共享（40）' },
          { src: '/images/projects/parkio/a1-affinity.webp', captionEn: 'Driver pain-point Affinity Diagram', captionZh: '司机寻位痛点亲和图' },
          { src: '/images/projects/parkio/a1-storyboard.webp', captionEn: 'Commuter & tourist parking scenario storyboard', captionZh: '通勤与游客场景故事板' },
          { src: '/images/projects/parkio/process-1-userflow.webp', captionEn: 'Multi-device task flow across Phone, iPad & CarPlay', captionZh: '多端协同任务流程图' },
          { src: '/images/projects/parkio/process-2-lofi.webp', captionEn: 'Initial low-fidelity wireframes', captionZh: '低保真线框草图' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · 6-Expert Heuristic Review & V1→V2 Pivot (iPad Landscape)', zh: '02 · 6 位专家启发式评审与 V1→V2 重构（含 iPad 竖转横）' },
        summary: {
          en: '6 expert heuristic reviews exposed portrait iPad sightline blocks, hidden favorites, and personal name privacy gaps—driving the 1194×834 landscape pivot and V2 overhauls.',
          zh: '6 位专家启发式评估（H1/H4/H6/H8/H9）指出竖屏 iPad 遮挡视野、收藏位隐蔽及昵称隐私问题，推动 iPad 全面转向 1194×834 横屏双栏与 V2 全面改版。',
        },
        evidence: {
          en: 'Introduced the liquid-wave rising timer, "Your Location" map pin, and neutral "User" privacy defaults.',
          zh: '新增液位上升计时器、地图“当前位置”标点与匿名化个人资料设定。',
        },
        images: [
          { src: '/images/projects/parkio/iter-a4-heuristics.webp', captionEn: '6-Expert Heuristic Evaluation findings (H1, H4, H6, H8, H9)', captionZh: '6 位专家启发式评估问题汇总（H1/H4/H6/H8/H9）' },
          { src: '/images/projects/parkio/iter-a4-ipad-pivot.webp', captionEn: 'iPad V1 portrait scale-up vs. redesigned 1194×834 landscape cockpit', captionZh: 'iPad 竖屏放大初版 vs. 1194×834 横屏中控架构重构' },
          { src: '/images/projects/parkio/v1-v2-home.webp', captionEn: 'V1 to V2 home hierarchy comparison', captionZh: 'V1 至 V2 首页信息层级对照' },
          { src: '/images/projects/parkio/iter-v2-booking.webp', captionEn: 'V2 Booking & elevated Favorites accessibility', captionZh: 'V2 预约页与收藏入口位置优化' },
          { src: '/images/projects/parkio/iter-v2-order.webp', captionEn: 'V2 Order Page: Introducing the liquid-wave parking timer', captionZh: 'V2 订单页：新增液位环形倒计时动效' },
          { src: '/images/projects/parkio/iter-v2-maps.webp', captionEn: 'V2 Maps: Adding real-time "Your Location" pin', captionZh: 'V2 地图页：补齐实时“当前位置”标点' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · 7-User SUS Testing (70.25%) & V2→V3 Refinements', zh: '03 · 7 人 SUS 测试（70.25%）与 V2→V3 终版打磨' },
        summary: {
          en: '7 user SUS & Think-Aloud evaluations drove final V3 upgrades: faster duration picking, high-contrast black pill navbar with lime active ring, and unified parking alerts.',
          zh: '经 7 人 SUS（70.25%）与出声思考测试完成 V3 终版精修：简化时长选择、强化纯黑胶囊底栏亮柠绿激活态并新增消息通知中心。',
        },
        evidence: {
          en: 'Consolidated all cross-device states into the official UI Guideline component library.',
          zh: '同步沉淀完整的跨端组件交互与动效设计规范。',
        },
        images: [
          { src: '/images/projects/parkio/iter-user-sus.webp', captionEn: '7-User SUS (70.25%) & Think-Aloud evaluation summary', captionZh: '7 人 SUS（70.25%）与出声思考测试结果汇总' },
          { src: '/images/projects/parkio/iter-v3-time.webp', captionEn: 'V3 Time-selection workflow simplification', captionZh: 'V3 时段选择页面流程精简' },
          { src: '/images/projects/parkio/v3-navbar.webp', captionEn: 'V3 high-contrast obsidian navbar & lime active state', captionZh: 'V3 纯黑胶囊导航与亮柠绿高亮态定稿' },
          { src: '/images/projects/parkio/iter-v3-notifications.webp', captionEn: 'V3 Notification alert center addition', captionZh: 'V3 泊车消息通知中心新增' },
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
      en: 'Playable Windows SteamVR Build, Dual-Mode Training Architecture, 4 Campus Scenarios',
      zh: '可运行 Windows SteamVR 实训包、双模式学习架构、四大校园火场场景',
    },
    tools: ['Unity 3D', 'SteamVR', 'C#', 'Spatial Interaction'],
    problem: {
      en: 'Campus surveys reveal that 64.9% of university students do not know optimal campus escape routes and 54.1% struggle to judge fire size—yet throwing beginners straight into a timed fire triggers panic rather than learning.',
      zh: '调研显示 64.9% 的大学生不清楚教学楼与宿舍最佳逃生路线、54.1% 难以判断火势大小，但让新手直接面对限时火场极易引发恐慌与挫败。',
    },
    approach: {
      en: 'Decouples an untimed Study Model (equipment tutorials, videos, quizzes) from four timed Unity + SteamVR campus scenarios (Classroom, Lab, Library, Dormitory) equipped with guided exit cues, wet-towel crafting, and landline emergency calling.',
      zh: '将零压力教学区（消防器材教程、视频与测验）与四大限时校园实训场景（教室、实验室、图书馆、宿舍）解耦，内置清晰出口时间指引、湿毛巾合成与座机报警交互。',
    },
    outcome: {
      en: 'Packaged as a standalone downloadable Windows + SteamVR executable uniting the untimed Study Model with all four interactive campus fire-escape environments.',
      zh: '独立打包可下载运行的 Windows + SteamVR 实训程序，完整打通零压力教学区与四大校园火场自救交互场景。',
    },
    metrics: [
      { value: '2 Modes', label: { en: 'Untimed Study vs. Timed Rescue Ops', zh: '零压力教学与限时实战双模式' } },
      { value: '4 Zones', label: { en: 'Classroom · Lab · Library · Dormitory', zh: '四大校园高频建筑实训场景' } },
      { value: 'SteamVR', label: { en: 'Downloadable Unity 3D Windows Build', zh: '可下载运行的 Unity VR 实训包' } },
    ],
    downloadUrl:
      'https://github.com/Miaouo/miaouo.github.io/releases/download/v1.0-vr-demo/Campus-Fire-VR-Windows-Demo.zip',
    downloadLabel: { en: 'Download Windows VR (.zip)', zh: '下载 Windows 实训包 (.zip)' },
    processIntro: {
      en: 'Pre-design campus fire survey (n=37), hand-drawn branching storyboards, Body Morphing walkthroughs, n=9 A/B guidance test, and Unity physics debugging.',
      zh: '收录 37 人校园消防调研、手绘分支故事板、多结局走查、9 人 A/B 引导对比测试与 Unity 碰撞体修复全记录。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · Campus Fire Survey (n=37), Storyboards & Body Morphing', zh: '01 · 37 人调研、手绘决策分镜与多结局走查' },
        summary: {
          en: 'Surveyed 37 university students on fire-safety gaps, sketched branching classroom escape storyboards, and walked through three Body Morphing outcomes (Fail / Timeout / Safe Escape).',
          zh: '完成 37 份大学生消防认知问卷，手绘教室起火防烟决策分镜，并通过 Body Morphing 走查失败、超时与成功逃生三条结局分支。',
        },
        evidence: {
          en: 'Established the untimed Study Model before timed rescue levels so novices build confidence first.',
          zh: '确立“先学后练”的双模式解耦架构，避免新手盲目试错。',
        },
        images: [
          { src: '/images/projects/campus-fire-vr/iter-a1-survey.webp', captionEn: 'Campus fire-safety survey & interview findings (n=37)', captionZh: '校园消防安全问卷与访谈统计（n=37）' },
          { src: '/images/projects/campus-fire-vr/a1-storyboard-1.webp', captionEn: 'Hand-drawn classroom fire decision tree & wet-towel crafting', captionZh: '教室起火决策分镜与湿毛巾合成交互手稿' },
          { src: '/images/projects/campus-fire-vr/iter-a1-bodymorph.webp', captionEn: 'Body Morphing walkthrough: Bad Ending, Timeout & Safe Escape branches', captionZh: 'Body Morphing 三结局走查：失败 / 超时 / 安全逃生' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · A/B Testing Choice Guidance (n=9, 7/9 Win)', zh: '02 · 9 人 A/B 对比测试：带时间与出口指引的选项（7/9 胜出）' },
        summary: {
          en: 'Tested bare choice buttons (Fig. 11) against explicit time-penalty & stair/elevator cues (Fig. 12) with 9 participants—7 of 9 preferred guided cues for faster crisis learning.',
          zh: '邀请 9 位受试者对比无提示纯选项（图 11）与标注时间消耗及楼梯/电梯方向的引导选项（图 12），7/9 认为带指引版本能更快学会正确逃生判断。',
        },
        evidence: {
          en: 'Also iterated settings, difficulty levels, brightness, and 3-2-1 countdown prompts in hand sketches.',
          zh: '同步迭代难度分级、亮度调节与 3-2-1 倒计时提示草图。',
        },
        images: [
          { src: '/images/projects/campus-fire-vr/iter-a1-ab-compare.webp', captionEn: 'A/B Test (n=9): Unguided options (Fig. 11) vs. time & exit cues (Fig. 12)', captionZh: 'A/B 测试（n=9）：无提示选项（图 11）vs. 带时间出口提示（图 12）' },
          { src: '/images/projects/campus-fire-vr/a1-sketch-settings.webp', captionEn: 'Iterated settings, difficulty & 3-2-1 countdown interface sketch', captionZh: '难度分级、亮度与 3-2-1 倒计时手绘迭代' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · Unity Collider & Trigger Zone Debugging', zh: '03 · Unity 高速穿墙碰撞体与火区触发器调试' },
        summary: {
          en: 'Diagnosed and fixed two critical VR locomotion bugs: high-speed wall-clipping through classroom colliders and missed danger-zone alarm triggers.',
          zh: '在 Unity 实机测试中定位并修复两大核心交互 Bug：角色高速移动穿墙与临近火源时警报触发器漏检。',
        },
        evidence: {
          en: 'Tuned capsule colliders, capped locomotion velocity, and packaged the final Windows + SteamVR build.',
          zh: '重调胶囊碰撞体与最高移速阈值后，稳定打包独立可运行的 Windows SteamVR 版本。',
        },
        images: [
          { src: '/images/projects/campus-fire-vr/cover-screens.webp', captionEn: 'Verified classroom alarm trigger & fire interaction in Unity', captionZh: '修复后的 Unity 教室火情与座机报警触发验证' },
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
      en: 'An avant-garde luxury confectionery concept uniting Blender studio imagery, glue-free traditional mortise-and-tenon birch joinery, and sculptural Double-B dark chocolate.',
      zh: '融合 Blender 先锋概念海报、传统无胶榫卯桦木盒与七边形 Double-B 雕塑黑巧的跨界包装作品。',
    },
    category: {
      en: '3D Modeling & Physical Craft',
      zh: '3D 建模与实体造物',
    },
    year: '2024',
    heroImage: '/images/projects/balenciaga-cacao/poster-final.webp',
    cardImage: '/images/projects/balenciaga-cacao/cover-cacao.webp',
    secondaryPreview: '/images/projects/balenciaga-cacao/physical-wood.webp',
    heroOrientation: 'landscape',
    heroAlt: 'Balenciaga Cacao studio showcase combining concept poster, mortise wood box, and sculptural chocolate',
    role: {
      en: 'Solo Industrial & 3D Designer (Fusion 360, Blender, Laser Cutting)',
      zh: '独立 3D 与实体包装设计（Fusion 360 / Blender / 激光切割）',
    },
    timeline: 'Mar – Jun 2024',
    deliverables: {
      en: 'Blender Studio Poster, Glue-Free Mortise Birch Box, Sculptural Cast Chocolate',
      zh: 'Blender 概念海报、无胶榫卯桦木盒、雕塑感翻模黑巧',
    },
    tools: ['Fusion 360', 'Blender', 'Laser Cutting', '3D Print + Vacuum Mold'],
    problem: {
      en: 'Translating Balenciaga’s futuristic, rebellious couture language into edible confectionery calls for a deliberate tension—staging High-Tech Couture against Low-Tech Craft to move beyond flat foil wrappers into a sculptural unboxing object.',
      zh: '如何把 Balenciaga 冷峻前卫的高定语言转译为可食用体验？本作品有意制造「未来感高定美学 × 传统手工造物」的跨界碰撞，跳出传统糖纸与方盒范式，以雕塑几何重塑巧克力与包装。',
    },
    approach: {
      en: 'Pairs High-Tech Couture aesthetics (Blender holographic chrome & Hourglass-inspired heptagonal Double-B cacao) with Low-Tech Craft (traditional Chinese glue-free mortise-and-tenon laser-cut birch joinery and real vacuum-cast dark chocolate).',
      zh: '以「高科技高定视觉 × 传统木构手艺」为主线：用 Blender 液态铬金属与 Hourglass 沙漏包微曲七边形构筑先锋外观，同时以中国传统无胶榫卯激光桦木盒与真实翻模黑巧完成落地。',
    },
    outcome: {
      en: 'Completed a full digital-to-physical craft loop spanning a Blender studio poster, glue-free laser-cut mortise birch box, and real edible cast dark chocolate.',
      zh: '横跨 Blender 影棚概念海报、激光切割无胶榫卯桦木盒与食品级翻模黑巧，完成从数字渲染到真实可触成品的完整闭环。',
    },
    metrics: [
      { value: 'Poster', label: { en: 'Blender Liquid-Chrome Studio Render', zh: 'Blender 全息金属概念海报' } },
      { value: 'Wood Box', label: { en: 'Glue-Free Traditional Mortise Joinery', zh: '传统无胶榫卯激光木盒' } },
      { value: 'Cacao 3D', label: { en: 'Fusion 360 CAD + Edible Cast Praline', zh: '七边形棱纹建模与真黑巧成品' } },
    ],
    processIntro: {
      en: 'Complete digital-to-physical journey: AI poster exploration & packaging structure evolution (from abandoned mag-lev concept to base white model and physical mortise joinery), Balenciaga bag-inspired chocolate fabrication, and Blender peer-critique poster revisions.',
      zh: '完整记录从 AI 概念海报与包装结构演进（磁悬浮废案 → 基础白模视频 → 榫卯实体拼装）、基于巴黎世家包袋灵感的巧克力草图到翻模制作，以及 Blender 渲染与同学评审海报改版的全过程。',
    },
    iterations: [
      {
        stage: 'early',
        label: { en: '01 · AI Concept Posters → Abandoned Mag-Lev Photo → Base White Model & Mortise Joinery', zh: '01 · AI 海报构思 → 磁悬浮白模废案 → 基础白模视频与榫卯实拼' },
        summary: {
          en: 'Started with 6 rounds of AI concept posters, then designed a magnetic-levitation white model—abandoned because the diamond-shaped base had insufficient surface contact area to levitate stably. Built the base diamond white-model CAD video as the structural foundation, then introduced glue-free mortise-and-tenon joinery and verified real laser-cut wooden interlocks.',
          zh: '先通过 6 轮 AI 制作先锋金属概念海报，随后构思了用磁铁实现悬浮展示的白模方案；但评估发现菱形底座接触面积不够大、无法稳定悬浮而放弃。据此制作基础版白色菱形开合视频确立结构基线，继而想到用传统无胶榫卯连接木板，并完成激光切割木件的实物拼接验证。',
        },
        evidence: {
          en: 'Iterated panel thickness and slot kerf in Fusion 360 so symmetrical birch panels dry-join cleanly without magnets or glue.',
          zh: '放弃磁悬浮与胶水粘接后，在 Fusion 360 中逐轮微调板厚与卡槽公差，实现零胶水干式严密咬合。',
        },
        videos: [
          { src: '/videos/cacao-whitemodel-cad.mp4', captionEn: 'Base Structural White-Model CAD — Established after dropping magnetic levitation (foundation for the mortise shell)', captionZh: '基础版白模结构视频 —— 放弃磁悬浮后确立的菱形开合基线，后续由此演化出榫卯木盒' },
        ],
        images: [
          { src: '/images/projects/balenciaga-cacao/iter-a2-ai-grid.webp', captionEn: '01 · 6-round AI concept posters exploring metallic sculptural geometry', captionZh: '01 · 6 轮 AI 先锋金属概念海报与形态构思' },
          { src: '/images/projects/balenciaga-cacao/early-v1-stand.webp', captionEn: '02 · Abandoned magnetic-levitation white-model concept (diamond base lacked contact area to levitate stably)', captionZh: '02 · 已废弃的磁悬浮白模方案（菱形底座接触面积不足，磁铁无法稳定悬浮）' },
          { src: '/images/projects/balenciaga-cacao/iter-pack-lasercut-desk.webp', captionEn: '03 · Fusion 360 mortise CAD paired with laser-cut wooden test pieces', captionZh: '03 · Fusion 360 榫卯图纸与激光切割木片试拼实拍' },
          { src: '/images/projects/balenciaga-cacao/iter-mortise-grid.webp', captionEn: '04 · Physical laser-cut plywood pieces showing stepped tenons & interior slots', captionZh: '04 · 激光切割桦木板件与内外榫卯卡槽实拍' },
          { src: '/images/projects/balenciaga-cacao/iter-mortise-seam.webp', captionEn: '05 · Two glue-free mortise halves interlocked cleanly along the center seam', captionZh: '05 · 无胶榫卯木盒双半严密拼接实拍' },
        ],
      },
      {
        stage: 'testing',
        label: { en: '02 · Chocolate Design: Balenciaga Bag References & Sketches → 3D CAD / Print → Real Cast', zh: '02 · 巧克力设计：巴黎世家包袋参考与草图 → 3D 建模打印 → 实物倒模' },
        summary: {
          en: 'Grounded the chocolate silhouette in Balenciaga’s Hourglass bag curves and diagonal-quilted leather goods, progressing from graphite facet sketches and Fusion 360 CAD to an FDM 3D-printed master and vacuum-cast physical chocolate.',
          zh: '围绕 Balenciaga 经典 Hourglass 沙漏包的微曲轮廓与斜纹压花钱夹展开巧克力造型推演：从手绘切面草图与包袋参考起步，经 Fusion 360 建模与 3D 打印母模验证拔模斜度，最终完成透明吸塑倒模与实体巧克力制作。',
        },
        evidence: {
          en: 'Tuned radial ridge depth and chamfer angles in CAD so cast chocolate releases crisply from the clear food-safe mold.',
          zh: '反复调校放射状棱纹深度与倒角角度，使实体巧克力脱模后仍保留锋利清晰的 Double-B 浮雕。',
        },
        images: [
          { src: '/images/projects/balenciaga-cacao/iter-bag-reference.webp', captionEn: '01 · Form references: Balenciaga Hourglass curved silhouette & diagonal-quilted wallets', captionZh: '01 · 造型参考：Balenciaga Hourglass 沙漏包弧线与斜纹钱夹肌理' },
          { src: '/images/projects/balenciaga-cacao/iter-model-sketch.webp', captionEn: '02 · Hand-drawn graphite sketch of faceted heptagonal geometry & ridges', captionZh: '02 · 巧克力铅笔手绘草图：多面体切面与放射棱纹推演' },
          { src: '/images/projects/balenciaga-cacao/iter-model-cad-bb.webp', captionEn: '03 · Fusion 360 3D CAD sculpting the ribbed Double-B heptagonal piece', captionZh: '03 · Fusion 360 七边形 Double-B 浮雕与棱纹 3D 建模' },
          { src: '/images/projects/balenciaga-cacao/iter-model-3dprint.webp', captionEn: '04 · FDM 3D-printed black master mold verifying draft & ridge clarity', captionZh: '04 · 3D 打印黑色实体母模验证拔模斜度与纹路清晰度' },
          { src: '/images/projects/balenciaga-cacao/iter-model-casting.webp', captionEn: '05 · 3D-printed master paired with chocolate baking melts before molding', captionZh: '05 · 母模与巧克力烘焙原料倒模浇筑准备' },
          { src: '/images/projects/balenciaga-cacao/iter-chocolate-mold.webp', captionEn: '06 · Clear vacuum-formed mold & demolded physical chocolate pieces', captionZh: '06 · 透明真空吸塑模具与脱模后的实体巧克力成品' },
        ],
      },
      {
        stage: 'final',
        label: { en: '03 · Blender Shader/Lighting Trials & Peer-Critique Poster Revisions', zh: '03 · Blender 材质灯光试错与同学评审海报改版' },
        summary: {
          en: 'Tested warm vs. cool studio lighting and procedural cocoa/holographic shaders in Blender, then incorporated critiques from 5 peers (Shiwei Hu, Xinhui Ye, Jana Plumm, Jalyn Li, Heyi Ma).',
          zh: '在 Blender 中反复试错暖色与冷色环境光、可可颗粒与全息金属节点，并吸纳 5 位同学评审意见完成海报终版改版。',
        },
        evidence: {
          en: 'Switched to a solid dark backdrop, enlarged the central chocolate, removed redundant "2024" text, and deepened shadows for dramatic luxury contrast.',
          zh: '按评审反馈将背景改为深色纯底、放大中央巧克力比例、删去多余 2024 字样并强化光影层次。',
        },
        images: [
          { src: '/images/projects/balenciaga-cacao/blender-nodes.webp', captionEn: 'Blender procedural cocoa & holographic metal shader nodes', captionZh: 'Blender 可可与全息金属程序化材质节点' },
          { src: '/images/projects/balenciaga-cacao/iter-a5-lighting.webp', captionEn: 'Environment lighting trials: Warm vs. cool metallic contrast', captionZh: 'Blender 环境光冷暖与背景对比试错记录' },
          { src: '/images/projects/balenciaga-cacao/iter-a5-critique-1.webp', captionEn: 'Peer critique round 1: Switching to solid high-contrast backdrop', captionZh: '同学评审改版 1：背景改为高对比纯色突出包装质感' },
          { src: '/images/projects/balenciaga-cacao/iter-a5-critique-2.webp', captionEn: 'Peer critique round 2: Enlarging chocolate, deepening shadows & typography cleanup', captionZh: '同学评审改版 2：放大巧克力主体、加深投影与精简字标' },
        ],
      },
    ],
    processGallery: [],
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
