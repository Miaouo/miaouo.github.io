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
  span?: 'wide' | 'normal' | 'tall' | 'phone';
}

export interface ExhibitionInfo {
  title: BiText;
  subtitle: BiText;
  description: BiText;
  team: string;
  url: string;
}

export interface ArtisticVoice {
  quote: BiText;
  context: BiText;
  img: string;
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
  cardImage?: string;
  heroOrientation?: 'landscape' | 'portrait';
  heroAlt: string;
  role: BiText;
  timeline: string;
  deliverables: BiText;
  tools: string[];
  problem: BiText;
  metrics: ProjectMetric[];
  liveDemoUrl?: string;
  liveDemoDashboardUrl?: string;
  figmaUrl?: string;
  figmaLabel?: BiText;
  downloadUrl?: string;
  downloadLabel?: BiText;
  downloadNote?: BiText;
  exhibition?: ExhibitionInfo;
  videoUrl?: string;
  videoPoster?: string;
  insights: { title: BiText; detail: BiText }[];
  artisticVoices?: ArtisticVoice[];
  features: { title: BiText; detail: BiText }[];
  showcase: GalleryItem[];
  processTitle?: BiText;
  processIntro?: BiText;
  iterations: ProjectIteration[];
  processGallery: GalleryItem[];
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
      en: 'Simplifying solo-parenting budgeting into guided workflows and privacy-first onboarding.',
      zh: '将单亲妈妈转型期的家庭记账简化为清晰引导流程，并强化前置隐私信任建立。',
    },
    category: {
      en: 'Mobile Product · Grad Show 2025',
      zh: '移动端产品 · 2025 毕业展作品',
    },
    year: '2025',
    heroImage: '/images/projects/mumate/poster-3.webp',
    cardImage: '/images/projects/mumate/card-cover.webp',
    heroOrientation: 'portrait',
    heroAlt: 'MuMate exhibition poster showcasing three core mobile screens for solo-parenting financial transition',
    role: {
      en: 'UX Research & Narrative Lead',
      zh: '用研负责人与方案主述',
    },
    timeline: 'Aug – Nov 2025',
    deliverables: {
      en: 'Interactive Figma Prototype, Research Synthesis, ADP Grad Show Showcase',
      zh: 'Figma 交互原型、ABS 数据调研综合、ADP 毕业展展示物料',
    },
    tools: ['Figma', 'Think-Aloud Testing', 'Decision Matrix', 'Grad Show Pitch'],
    problem: {
      en: 'Sudden transitions into single motherhood—across ~1.23M Australian single-parent families (79.8% headed by mothers, facing 22% housing stress vs. 6.9% in two-parent homes)—amplify time poverty and financial strain. Standard finance apps either overwhelm beginners with dense percentages or request bank uploads without clear privacy assurances.',
      zh: '突如其来的单亲身份转变带来了经济与时间双重挤压（澳洲约 123 万单亲家庭中近 79.8% 由母亲抚养，住房压力达双亲家庭的近三倍）。现有理财软件往往充斥复杂百分比图表，并在缺乏隐私解释的情况下直接索取银行流水。',
    },
    metrics: [
      { value: 'Grad Show', label: { en: '2025 ADP Exhibition ("New Ground")', zh: '入选 2025 ADP "New Ground" 毕业展' } },
      { value: '79.8%', label: { en: 'Single-Parent Households Led by Mothers (ABS)', zh: '澳洲统计局单亲家庭中女性占比' } },
      { value: '3 Flows', label: { en: 'Budget Overview, Child Goals & Reflection', zh: '预算概览、子女目标与月度复盘三核心流' } },
    ],
    figmaUrl:
      'https://www.figma.com/proto/EQpfY7KowL6Ldi8EEs1kQd/DECO3200-Prototype?node-id=5789-10784&t=vQRR7LQoiZdARVjx-1&scaling=min-zoom&content-scaling=fixed&page-id=5789%3A2960&starting-point-node-id=5789%3A10784&show-proto-sidebar=1',
    figmaLabel: { en: 'Play Figma Prototype', zh: '体验 Figma 交互原型' },
    exhibition: {
      title: {
        en: 'USyd ADP Graduate Exhibition 2025 — "New Ground"',
        zh: '悉尼大学 ADP 2025 年度毕业展 · "New Ground"',
      },
      subtitle: {
        en: 'Sydney School of Architecture, Design and Planning · Featured Capstone Project',
        zh: '悉尼大学建筑、设计与规划学院年度毕业生设计展入选作品',
      },
      description: {
        en: 'MuMate is a financial planning app designed for single mothers during solo-parenting transition, featuring Budget Analysis, Reflection Report, and Goals with child profiles, bill reminders, and privacy-first support.',
        zh: 'MuMate 在毕业展中完整呈现：围绕预算分析（Budget Analysis）、月度复盘报告（Reflection Report）、储蓄目标（Goals）与子女档案构建低压力体验，并突出隐私保护与情感关怀。',
      },
      team: 'Mabel Chi · Hellen Hu · Mia Wang · Kevin Huang · Daisy Ding',
      url: 'https://2025.adpgradshow.com/project/R_9wt5k53mtSbPIWx',
    },
    videoUrl: '/videos/mumate-promo.mp4',
    videoPoster: '/images/projects/mumate/card-cover.webp',
    insights: [
      {
        title: { en: 'Time Poverty Demands Simplicity', zh: '时间匮乏要求极简结构' },
        detail: {
          en: 'Target mothers like our persona Kathryn Darcy (27, Store Assistant, $2,700/mo raising two kids) need overdue-bill clarity rather than cluttered modules.',
          zh: '目标用户（如独抚两孩、月入 $2,700 的门店助理）最需要迅速掌握待缴账单与可用余钱，无法应付臃肿模块。',
        },
      },
      {
        title: { en: 'Onboarding Needs Clear "Why We Ask"', zh: '授权前必须先解释“为何索取流水”' },
        detail: {
          en: 'Asking for bank statements without upfront context triggers hesitation; transparent consent ("Why Bank Statement") restores trust before setup.',
          zh: '直接要求上传财务流水会引发强烈的隐私不安全感；前置“Why Bank Statement”与权限页可打消顾虑。',
        },
      },
      {
        title: { en: 'Concrete Dollars Over Abstract Ratios', zh: '具象金额数字优于抽象百分比' },
        detail: {
          en: 'Displaying exact remaining dollars ("Left to Spend: $160.50 / $2,000") and dedicated child budgets lowers everyday decision fatigue.',
          zh: '直接给出“剩余可用金额”与分别追踪各子女开销的视觉条，有效缓解疲劳状态下的心算压迫。',
        },
      },
    ],
    features: [
      {
        title: { en: 'Budget Overview & Child Profiles', zh: '家庭预算概览与子女专项档案' },
        detail: {
          en: 'Pairs Total Available income and upcoming bill reminders with per-child spending bars (tuition, groceries, essentials) on the main Home view.',
          zh: '将总可用余额、临近账单提醒及不同孩子的日常与教育预算整合于首屏。',
        },
      },
      {
        title: { en: 'Goals & Reflection Report', zh: '阶梯储蓄目标与温和月度复盘' },
        detail: {
          en: 'Separates emergency savings from tuition goals, celebrating milestones ("You’ve completed 80% of your tuition goal") in calm, plain language.',
          zh: '区分应急储备金与教育长期储蓄，并以正向鼓励式月度总结替代高压红色警告。',
        },
      },
      {
        title: { en: '"Why Bank Statement" & Privacy Hub', zh: '“为何需要银行流水”与隐私控制中心' },
        detail: {
          en: 'Dedicated onboarding explainers and profile-level privacy switches clarifying encrypted parsing and user control over financial records.',
          zh: '独立引导页清晰解释数据加密范围与可随时撤销的同步权限，将隐私控制交回用户手中。',
        },
      },
    ],
    showcase: [
      {
        src: '/images/projects/mumate/poster-1.webp',
        caption: {
          en: 'Exhibition Poster 1 — Problem framing, ABS family statistics & Persona Kathryn Darcy',
          zh: '毕业展海报 1 — ABS 统计洞察与核心用户画像 Kathryn Darcy',
        },
      },
      {
        src: '/images/projects/mumate/poster-2.webp',
        caption: {
          en: 'Exhibition Poster 2 — Complete UI architecture and mobile system displays',
          zh: '毕业展海报 2 — 完整信息架构与高保真核心页面一览',
        },
      },
      {
        src: '/images/projects/mumate/screen-home.webp',
        caption: {
          en: 'Home — Family budget overview, upcoming bill alert & child profiles',
          zh: '首页仪表盘 — 可用预算、待办账单与子女开支概览',
        },
        span: 'phone',
      },
      {
        src: '/images/projects/mumate/screen-analysis.webp',
        caption: {
          en: 'Budget Analysis — Dollar-anchored category breakdown',
          zh: '收支分析 — 基于具体金额的分类预算统计',
        },
        span: 'phone',
      },
      {
        src: '/images/projects/mumate/screen-goal.webp',
        caption: {
          en: 'Goals — Emergency buffer and children’s tuition progress tracking',
          zh: '储蓄目标 — 应急储蓄与子女学费进度追踪',
        },
        span: 'phone',
      },
      {
        src: '/images/projects/mumate/screen-report.webp',
        caption: {
          en: 'Reflection Report — Supportive monthly progress summary',
          zh: '月度复盘 — 温和正向的储蓄进度反馈总结',
        },
        span: 'phone',
      },
      {
        src: '/images/projects/mumate/screen-why-bank-statement.webp',
        caption: {
          en: 'Transparent Consent — "Why Bank Statement" onboarding explanation',
          zh: '透明引导 — 上传银行流水前的安全用途说明页',
        },
        span: 'phone',
      },
      {
        src: '/images/projects/mumate/screen-privacy.webp',
        caption: {
          en: 'Privacy Controls — Direct user permissions inside Profile settings',
          zh: '隐私控制 — 个人中心内可自由调整的数据权限管理',
        },
        span: 'phone',
      },
    ],
    processTitle: {
      en: 'Wireframes, Mid-to-High Fidelity & Before / After',
      zh: '中期测试洞察、中至高保真演进与前后改版对比',
    },
    processIntro: {
      en: 'How mid-fidelity user testing, onboarding trust findings, and before/after UI consolidation shaped the final Grad Show build.',
      zh: '展示从早期线框测试问题、隐私引导补全，到中保真（Mid-High Fidelity）至高保真界面收敛的完整过程记录。',
    },
    iterations: [
      {
        label: { en: '01 · Consolidating Mid-Fi Budgets & Removing Community Overload', zh: '01 · 收敛中保真繁杂模块并合并家庭/个人预算卡' },
        problem: {
          en: 'Mid-fi wireframes mixed peer group-buying hubs and separated household vs. personal budgets, slowing down users during core budgeting tasks.',
          zh: '中保真阶段并存社区拼团和拆分的家庭/个人预算入口，导致新手妈妈在做日预算决策时精力分散。',
        },
        solution: {
          en: 'Removed peripheral community bloat, integrated child-specific budgets directly into Goals, and replaced vague calendars with actionable Upcoming Bills.',
          zh: '果断砍掉多余社交模块，将紧急储蓄挪入分类统计，并用待缴账单列表替代笼统日历视图。',
        },
      },
      {
        label: { en: '02 · Adding "Why Bank Statement" & Caregiver Onboarding Clarification', zh: '02 · 增设“为何索取银行流水”与照护者身份确认引导' },
        problem: {
          en: 'First-time testers hesitated at bank connection screens and lacked guidance on sole-caregiver tailoring.',
          zh: '首次导入财务流水的测试中，用户因不了解安全用途产生退缩，且初始设置缺少单亲身份情境引导。',
        },
        solution: {
          en: 'Inserted dedicated privacy-transparency explainers ("Why Bank Statement", "Your Data, Your Control") and sole-caregiver onboarding confirmation.',
          zh: '补入独立的银行流水说明页、隐私承诺中心与照护者身份确认流程，全面建立信任基线。',
        },
      },
    ],
    processGallery: [
      {
        src: '/images/projects/mumate/process-1-insights.webp',
        caption: {
          en: 'Mid-Fi Testing Insights (01 & 02) — Cutting group-buying bloat to focus on core budgeting',
          zh: '测试洞察（01 & 02）— 聚焦个人财务赋能并砍掉偏离主线的社区拼团模块',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/mumate/process-2-onboarding.webp',
        caption: {
          en: 'Mid-Fi Testing Insights (03 & 04) — Adding upfront privacy transparency & sole-caregiver onboarding',
          zh: '测试洞察（03 & 04）— 增加数据隐私透明度与单亲照护身份引导页',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/mumate/process-3-mid-high.webp',
        caption: {
          en: 'Mid-to-High Fidelity Evolution — Goal feature refinement, personalised child profiles & contextual reminders',
          zh: '中保真至高保真演进逻辑 — 目标颗粒度细化、子女档案个性化与情境提醒',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/mumate/process-4-before-after.webp',
        caption: {
          en: 'Before & After UI Consolidation — Merging split budgets, adding child cards & replacing generic calendars with Upcoming Bills',
          zh: '改版前后直观对比 — 合并分散预算、补全子女专项卡片并将日历重构为临期账单清单',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/mumate/process-5-new-features.webp',
        caption: {
          en: 'Refined Feature Suite — Detailed category analysis, child-related goals & monthly reflection reports',
          zh: '迭代新增与深化的功能体系 — 细分账目分析、子女专属目标与月度温和复盘',
        },
        span: 'wide',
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
      zh: 'CleanZone Insight — 建筑环境传感器与清洁排班看板',
    },
    shortTitle: 'CleanZone Insight',
    tagline: {
      en: 'Converting CO₂, noise, and light logs into role-specific cleaning decisions—verified live with D3.js & Chart.js.',
      zh: '将办公区 CO₂、噪声与光照传感器日志转化为直观排班决策，并配有可在线运行的 D3.js + Chart.js 应用。',
    },
    category: {
      en: 'Web Application · Data Visualisation',
      zh: 'Web 数据可视化应用 · 交互开发',
    },
    year: '2025',
    heroImage: '/images/projects/cleanzone/cover-hero.webp',
    heroAlt: 'CleanZone Insight modern light-mode environmental dashboard mockup over cool porcelain backdrop',
    role: {
      en: 'Solo Designer & Front-End Developer',
      zh: '独立设计与前端开发',
    },
    timeline: 'Mar – Jun 2025',
    deliverables: {
      en: 'Client-Side D3.js + Chart.js App, Manager Landing Page',
      zh: 'D3.js + Chart.js 交互看板、设施经理决策主页',
    },
    tools: ['D3.js v7', 'Chart.js', 'HTML / CSS / JS', 'Usability Testing (n=10)'],
    problem: {
      en: 'Office cleaners follow fixed schedules that interrupt focused work and meetings while missing high-complaint rooms, even when smart buildings already log 5-minute CO₂, sound (SPL), and illuminance (Lux) telemetry. Early generic air-quality dashboards failed to tell cleaners when to act or help managers judge service gaps.',
      zh: '写字楼往往已部署高频 CO₂、声压（SPL）与光照传感器，但保洁仍按固定时刻表进场打扰办公；而常规空气质量监控图只陈列环境指数，无法直接告诉清洁人员何时是无干扰最佳清理窗口。',
    },
    metrics: [
      { value: 'Live App', label: { en: 'Client-Side D3.js & Chart.js App', zh: '前端直读真实 CSV 数据并实时计算' } },
      { value: '10 Users', label: { en: 'Tested with 8 Cleaners & 2 Managers', zh: '8 位清洁员与 2 位经理出声测试' } },
      { value: '4 Zones', label: { en: 'Research Lab, Innovation Center, Hub & Collab', zh: '涵盖实验室、创新中心等四大办公区' } },
    ],
    liveDemoUrl: '/demos/cleanzone/landing.html',
    liveDemoDashboardUrl: '/demos/cleanzone/index.html',
    insights: [
      {
        title: { en: 'Pie Percentages Misled Satisfaction', zh: '饼图百分比被误读为“高满意度”' },
        detail: {
          en: '10-user testing showed participants read high complaint percentage slices as positive satisfaction instead of trouble hotspots—prompting raw complaint counts.',
          zh: '实测中多名用户把投诉占比饼图误解为满意度高分，因此彻底移除百分比饼图，改用各区原始投诉总次数排序。',
        },
      },
      {
        title: { en: 'Missing Logs Look Like Zero Sensor Readings', zh: '周末缺失数据易被误看作“零问题”' },
        detail: {
          en: 'Partial-week gaps were mistaken for 0 Lux or 0 complaints until explicit missing-data notes and time-matching context were added.',
          zh: '无记录时段容易被当成零噪声/零投诉，必须在页面注明部分周期与模拟数据边界条件。',
        },
      },
      {
        title: { en: 'Cleaners and Managers Need Separate Entry Views', zh: '一线清洁与经理需要两套决策入口' },
        detail: {
          en: 'Managers needed strategic ROI value (landing page), whereas frontline staff needed instant weekday shift heatmaps without scrolling.',
          zh: '设施经理关注投入产出价值（Landing Page），而一线清洁员需要免滚动的周排班与实时进场建议看板。',
        },
      },
    ],
    features: [
      {
        title: { en: 'Smart Cleaning Recommendation Cards', zh: '实时环境匹配与进场建议卡片' },
        detail: {
          en: 'Matches the current weekday timestamp against historical CO₂, SPL, and Lux records to classify rooms (Morning Hours, Vacant, Just Left, Meeting) and highlight low-disruption targets.',
          zh: '自动匹配当前时刻对应的历史传感日志，判断区域处于空闲、刚离开或会议中，实时给出最佳清理房间建议。',
        },
      },
      {
        title: { en: 'Horizontal D3 Schedule Heatmap & 4th Suitability Line', zh: '横向 D3 周热力图与第四条适宜度曲线' },
        detail: {
          en: 'Scores every Monday–Friday hourly slot (07:00–19:00) on a zero-scroll grid and overlays a Cleaning Suitability curve onto Chart.js trends so users verify why windows score High, Medium, or Low.',
          zh: '将周一至周五 7–19 点的历史规律绘制成横向免滚动热力图，并在多轴趋势图中叠加清洁适宜度曲线揭示评分逻辑。',
        },
      },
      {
        title: { en: 'Ranked Complaint Analytics & Dual Manager Page', zh: '原始投诉排行与独立决策介绍页' },
        detail: {
          en: 'Displays weekly raw complaint counts per zone (Innovation Center, Research Lab, Training Hub, Collaboration Space) alongside a dedicated landing page introducing ROI outcomes.',
          zh: '清晰展示各区周投诉次数的原始排名与环比变化，并与展示系统价值的 Landing Page 解耦联动。',
        },
      },
    ],
    showcase: [
      {
        src: '/images/projects/cleanzone/smart-recommendations.webp',
        caption: {
          en: 'Smart Recommendations — Real-time weekday state matching CO₂ (ppm), Sound (dB) & Light (lux)',
          zh: '实时建议模块 — 按当前时刻匹配 CO₂、分贝与光照，推荐最佳低干扰清理区',
        },
      },
      {
        src: '/images/projects/cleanzone/cleaning-schedule.webp',
        caption: {
          en: 'D3.js Weekly Heatmap — Monday–Friday horizontal matrix replacing vertical scroll charts',
          zh: 'D3.js 周排班热力矩阵 — 横向呈现全周各时段清洁推荐度',
        },
      },
      {
        src: '/images/projects/cleanzone/historical-trends.webp',
        caption: {
          en: 'Chart.js Multi-Axis Trends — Added 4th Cleaning Suitability curve beside CO₂, noise & complaints',
          zh: 'Chart.js 历史趋势 — 新增第四条清洁适宜度曲线辅助核验数据依据',
        },
      },
      {
        src: '/images/projects/cleanzone/cleanliness-satisfaction.webp',
        caption: {
          en: 'Cleanliness Satisfaction — Ranked raw weekly complaint totals replacing misleading pie percentages',
          zh: '投诉分析排行 — 用各区真实投诉次数排名取代易误解的占比饼图',
        },
      },
    ],
    processTitle: {
      en: 'A1 Wireframes, AI Audit & A2 System Refactor',
      zh: 'A1 线框图、AI 代码人工审计与 A2 整体架构重构',
    },
    processIntro: {
      en: 'Transitioning from generic A1 environmental comfort charts to an actionable dual-role cleaning scheduler.',
      zh: '记录系统如何从泛环境监测草图演进至分离“经理决策主页 + 清洁排班看板”的完整依据。',
    },
    iterations: [
      {
        label: { en: '01 · Passive Air Monitor → Two-Surface Scheduling Tool', zh: '01 · 从泛空气监控面板聚焦到双入口排班系统' },
        problem: {
          en: 'The initial A1 wireframe plotted PPD/PMV air-comfort bubble charts for four broad audiences without telling cleaners when to enter rooms.',
          zh: '早期 A1 线框图偏重通用舒适度指数气泡图，清洁员测试时不知道该如何据此安排具体工作。',
        },
        solution: {
          en: 'Following studio critique and 10-user tests, refactored A2 into a separate Manager Landing Page plus horizontal calendar roster and complaint analytics.',
          zh: '重构为经理战略介绍页 + 横向日历排班视图 + 基于投诉反馈的满意度追踪模块。',
        },
      },
      {
        label: { en: '02 · Auditing 11 AI Code & Chart Issues', zh: '02 · 人工审计并修正 11 项 AI 生成代码偏差' },
        problem: {
          en: 'AI assistants suggested pie charts for complaints, hid scroll inside small modal popups, and omitted zero-vs-missing sensor distinctions.',
          zh: '开发阶段 AI 工具默认生成了容易误读的投诉饼图、不可滚动弹窗以及缺失值边界不清等逻辑瑕疵。',
        },
        solution: {
          en: 'Manually audited all 11 discrepancies—removing pie charts, converting layout horizontal, enabling modal scroll, and adding the 4th suitability curve.',
          zh: '对照用研证据逐一人工重构：删去误导饼图、横向展开视图、开启弹窗滚动并增加适宜度曲线。',
        },
      },
    ],
    processGallery: [
      {
        src: '/images/projects/cleanzone/wireframes-a1.webp',
        caption: {
          en: 'A1 Initial Wireframes — Early PPD/PMV zone exploration before pivoting toward complaint-driven cleaning',
          zh: 'A1 早期线框图 — 转向投诉与排班驱动前的环境舒适指标草图',
        },
        span: 'tall',
      },
      {
        src: '/images/projects/cleanzone/before-after-architecture.webp',
        caption: {
          en: 'A1 → A2 Full Refactor Architecture — Side-by-side log of deleted noise sections, horizontal grid & suitability overlays',
          zh: 'A1 → A2 架构重构对照全景 — 记录删去干扰区块、横向重构热力图与取消饼图的全过程',
        },
        span: 'tall',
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
      en: 'Uniting Mobile prep, 1194×834 Landscape iPad bay booking, and CarPlay routing around NSW L/P driver laws.',
      zh: '面向新州 L/P 牌驾驶法规，打造手机预规划、横屏 iPad 选位与车载 CarPlay 无缝协同方案。',
    },
    category: {
      en: 'Multi-Device UX · Mobile / iPad / CarPlay',
      zh: '多端协同体验 · 手机 / iPad / CarPlay',
    },
    year: '2023',
    heroImage: '/images/projects/parkio/ipad-onboarding.webp',
    heroAlt: 'PARKIO iPad Landscape multi-screen onboarding and vehicle selection flow',
    role: {
      en: 'iPad UX Designer, Narrative & Video Lead (30% Team Share)',
      zh: 'iPad 端架构、文案与原型动画负责人',
    },
    timeline: 'Aug – Nov 2023',
    deliverables: {
      en: 'iPhone + Landscape iPad + Apple CarPlay Figma Prototypes',
      zh: 'iPhone + 横屏 iPad + Apple CarPlay 多端联动原型',
    },
    tools: ['Figma (Multi-Device)', '6-Expert Heuristic Eval', 'SUS (70.25%)', 'Ethics Canvas'],
    problem: {
      en: 'Sydney’s CBD averages ~12.2 parking spaces per 100 workers at ~$34.42/day off-street, while complex multi-tiered street signs cause fines for over a third of motorists. Crucially, NSW road rules bar Learner and Provisional (L/P) drivers from touching mobile handsets while driving, making phone-only apps unsafe behind the wheel.',
      zh: '悉尼 CBD 车位极度稀缺且路牌规则复杂，更关键的是新州交规禁止 L/P 牌驾驶者在行驶中操作手机，导致单一手机端找车位应用在途中失效。',
    },
    metrics: [
      { value: '3 Surfaces', label: { en: 'iPhone + Landscape iPad + CarPlay', zh: 'iPhone + 横屏 iPad + CarPlay 三端协同' } },
      { value: '6 Experts', label: { en: 'Sequential Heuristic Evaluations', zh: '6 位设计专家启发式评估迭代' } },
      { value: '70.25%', label: { en: 'Mean SUS Across V3 Prototypes (n=7)', zh: 'V3 最终版本 SUS 测试均值 70.25%' } },
    ],
    figmaUrl:
      'https://www.figma.com/proto/CCUTJtK5qL3hbOL6wpR6F8/2200-CAR?node-id=1-20701&t=H8AweLk0oUWalfBr-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A25914&show-proto-sidebar=1',
    figmaLabel: { en: 'Play Figma Prototype', zh: '体验 Figma 交互原型' },
    insights: [
      {
        title: { en: 'Road Law Shapes Device Roles', zh: '驾驶法规界定多端分工边界' },
        detail: {
          en: 'Scored highest in our decision matrix (54 pts vs. 50 AR-only, 40 car-sharing) by delegating mobile prep, passenger iPad booking, and glanceable CarPlay navigation.',
          zh: '决策矩阵显示多端生态（54 分）优于纯 AR 或共享方案：出发前手机查位、行车交由车载屏与副驾平板衔接。',
        },
      },
      {
        title: { en: 'Fear of Accidental Trip Termination', zh: '单点误触提前结束计费的担忧' },
        detail: {
          en: 'Six expert walkthroughs and think-aloud tests revealed users feared a stray tap might end active parking—leading to a Slide-to-End safety bar.',
          zh: '实测发现用户非常担心误触按钮提前结束正在计时的车位，促成加入“右滑结束（Slide-to-End）”防误触控件。',
        },
      },
      {
        title: { en: 'Portrait Scale-Up Broke iPad Ergonomics', zh: '直接放大手机排版破坏平板手势舒适区' },
        detail: {
          en: 'Stretching portrait frames onto iPad created bloated bottom bars and forced awkward vertical scrolling during in-car mounting.',
          zh: '早期简单拉大手机界面使横放车载平板时底部栏过大且浪费横向视野，遂重构为左侧导航 + 分栏架构。',
        },
      },
    ],
    features: [
      {
        title: { en: 'Mobile Hub & Road-Sign Decoder', zh: '手机端停车场检索与澳洲路牌解码' },
        detail: {
          en: 'Shows nearby vacancy, hourly rates, favourites, and clear parking-sign rule breakdowns so drivers plan confidently before turning the key.',
          zh: '整合附近车位余量、透明费率与澳洲复杂限时路牌翻译，在出发前快速比对决策。',
        },
      },
      {
        title: { en: '1194×834 Landscape iPad Companion', zh: '我主导的 1194×834 横屏 iPad 交互架构' },
        detail: {
          en: 'Owned moving the scaled tablet layout into an ergonomic horizontal side-rail system with split map-and-bay booking synchronized with team updates.',
          zh: '负责重构横屏左侧导航栏与地图/车位并列预约流，并同步队友手机端的跨迭代视觉更新。',
        },
      },
      {
        title: { en: 'Liquid Ring Timer, Payment Format & CarPlay', zh: '液位计时动效、防错付款与 CarPlay 导航' },
        detail: {
          en: 'Built rising green liquid-fill countdowns, auto-formatted card input, Slide-to-End safeguards, and high-contrast CarPlay routing compliant with L/P laws.',
          zh: '实现随剩余时间上涨的液位倒计时动效、银行卡自动分组校验与低干扰 CarPlay 导航指引。',
        },
      },
    ],
    showcase: [
      {
        src: '/images/projects/parkio/screen-welcome.webp',
        caption: {
          en: 'V3 Mobile Onboarding — Concrete vehicle cards replacing abstract bubbles',
          zh: '移动端引导页 — 用清晰车辆卡片替代早期抽象气泡选择',
        },
      },
      {
        src: '/images/projects/parkio/screen-home.webp',
        caption: {
          en: 'V3 Home Hub — Nearby car parks, saved favourites, and street-sign decoder',
          zh: '移动端首页 — 附近停车场筛选与复杂路牌速查',
        },
      },
      {
        src: '/images/projects/parkio/screen-detail.webp',
        caption: {
          en: 'Car Park Detail — Pricing, security/EV amenities, reviews & Save toggle',
          zh: '停车场详情 — 实时费率、安防设施标注与收藏评价',
        },
      },
      {
        src: '/images/projects/parkio/screen-ongoing.webp',
        caption: {
          en: 'Ongoing Session — Dynamic liquid countdown timer, +10m extend & Slide-to-End safeguard',
          zh: '停车进行中 — 动态液位环形倒计时、延长时间与滑动防误结束',
        },
      },
      {
        src: '/images/projects/parkio/ipad-booking.webp',
        caption: {
          en: 'iPad Landscape Booking — Persistent left side rail with split bay map & schedule',
          zh: '横屏 iPad 预订视图 — 左侧导航栏搭配地图与时段分栏选择',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/parkio/carplay.webp',
        caption: {
          en: 'Apple CarPlay — High-contrast turn-by-turn guidance compliant with L/P rules',
          zh: 'Apple CarPlay 车载屏 — 高对比度安全行车引导界面',
        },
        span: 'wide',
      },
    ],
    processTitle: {
      en: 'User Flow, Lo-Fi Wireframes & V1 → V3 Iterations',
      zh: '用户流程、低保真线框、功能标注与多轮迭代过程',
    },
    processIntro: {
      en: 'Early hand-drawn user flows, paper-to-digital wireframes, annotated interaction specs, and expert-driven V1–V3 iterations.',
      zh: '完整呈现在前期构思阶段的手绘 User Flow、纸笔与灰阶线框图、页面交互标注及跨设备重构记录。',
    },
    iterations: [
      {
        label: { en: '01 · Scaled Portrait → 1194×834 Landscape iPad', zh: '01 · 手机竖屏拉伸版重构为车载横屏 iPad 系统' },
        problem: {
          en: 'Early Task 2 iPad mockups merely enlarged phone frames, leaving oversized bottom bars and poor spatial use.',
          zh: '初期方案只是把手机页等比例放大，平板横放时底部栏失衡且屏幕利用率低。',
        },
        solution: {
          en: 'Redesigned persistent left navigation, multi-pane vehicle selection, and horizontal booking flows for mountable car tablets.',
          zh: '按车载横屏手势习惯设计左侧边栏与并排预订卡片流。',
        },
      },
      {
        label: { en: '02 · Expert HE & First-Click Navigation Polish', zh: '02 · 基于 6 位专家走查与首点击测试的导航收敛' },
        problem: {
          en: 'First-click and expert tests caught fragmented vehicle pickers, generic "Welcome Back, Jack" privacy distrust, and ambiguous close targets.',
          zh: '专家评审指出开屏个性化姓名让人不安，独立选车页跳转混乱，且关闭热区偏小。',
        },
        solution: {
          en: 'Moved vehicle selection inside Profile, replaced "Jack" with neutral "User" greetings, and added dynamic navbar indicator pills.',
          zh: '将车辆管理并入个人中心、去掉隐私人名、并为底栏图标增加清晰的动态选中指示。',
        },
      },
    ],
    processGallery: [
      {
        src: '/images/projects/parkio/process-1-userflow.webp',
        caption: {
          en: 'Initial User Flow & Paper Sketches — Branching navigation across Login, Vehicle & Reservation states',
          zh: '初始用户流程图与手绘草图 — 梳理登录、车辆绑定、首页选场与预约分支路径',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/parkio/process-2-lofi.webp',
        caption: {
          en: 'Lo-Fi Sketch to Wireframe System — Mapping Sign In, Booking, History, Vehicle & Road-Sign flows',
          zh: '低保真草图向线框图演进 — 按六大核心功能块组织结构化灰阶原型',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/parkio/process-3-wireframes-profile.webp',
        caption: {
          en: 'Annotated Wireframes (Account & Vehicles) — Receipt download, vehicle cards & profile entry specs',
          zh: '标注版线框图（账单与车辆管理）— 界定 PDF 电子票据与车辆添加交互逻辑',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/parkio/process-4-wireframes-map.webp',
        caption: {
          en: 'Annotated Wireframes (Discovery & Parking Lot) — Map filtering, bay picker & route navigation',
          zh: '标注版线框图（车场检索与车位选区）— 列表滑动、日期时段与空余车位状态切换',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/parkio/process-5-overview.webp',
        caption: {
          en: 'First High-Fi Vision Overview — Full monochrome system before dark/emerald visual refinement & HE fixes',
          zh: '初版高保真全景流 — 进行色彩微调及 6 位专家启发式评审前的一体化界面梳理',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/parkio/ipad-landscape-pivot.webp',
        caption: {
          en: 'iPad Pivot Evidence — Converting Task 2 portrait frames into landscape multi-pane architecture',
          zh: 'iPad 横屏重构记录 — 将早期竖屏扩展为适应车内视野的横屏多栏方案',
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
      en: 'MoonPhase (LUNE) — Trauma-Informed Co-Design for PMDD',
      zh: 'MoonPhase (LUNE) — 经前烦躁障碍协同关怀共创设计',
    },
    shortTitle: 'MoonPhase',
    tagline: {
      en: 'Re-iterating from emotional metaphors and ethical boundaries into an empathetic, non-surveillant v2.0 concept.',
      zh: '从真实隐喻手绘与伦理反思出发，迭代为兼具自我调适、共助社区与自主边界的 MoonPhase 2.0 方案。',
    },
    category: {
      en: 'Participatory Co-Design · Health & Care',
      zh: '参与式共创 · 情绪关怀设计',
    },
    year: '2025',
    heroImage: '/images/projects/moonphase/cover-art.webp',
    heroAlt: 'Poetic cool-toned watercolor artwork of lunar crescent phases over serene porcelain horizons',
    role: {
      en: 'Lead Workshop Facilitator (Facilitator A) & Ethical Co-Designer',
      zh: '工作坊主引导师（Facilitator A）与伦理方案迭代',
    },
    timeline: 'Mar – Jun 2025',
    deliverables: {
      en: 'Campus Pop-Up Probe, 2 Co-Design Workshops, MoonPhase v2.0 Ethical Iteration',
      zh: '校园快闪调研、两轮共创工坊、MoonPhase 2.0 伦理重构设计',
    },
    tools: ['Metaphor Drawing', 'Ethical Cards ("The Siren")', 'Reflective Analysis', 'UI Iteration'],
    problem: {
      en: 'Premenstrual Dysphoric Disorder (PMDD) causes sudden depressive dips and relational isolation, yet conventional cycle apps feel clinical, judgmental, or overly intrusive. Even our own early v1 ideas risked gamified sharing pressure and passive monitoring until ethical card reflections sparked a deep v2.0 redesign.',
      zh: '经前烦躁障碍（PMDD）带来骤降的情绪低谷与人际疏离，但市面周期应用往往冰冷病理化或伴随侵入感；甚至我们初版共创方案也曾包含积分分享与高频提醒，经过深度伦理审视才彻底演化至 2.0 版本。',
    },
    metrics: [
      { value: '25 Visitors', label: { en: 'Campus Pop-Up Wall (20 Notes · 10 Interviews)', zh: '校园快闪墙（20 条便签·8 幅画·10 次访谈）' } },
      { value: '2 Workshops', label: { en: '7 Co-Designers (Lived PMDD & Caregivers)', zh: '两场共创工坊（患者与亲友照护者）' } },
      { value: 'v2.0 Ethics', label: { en: 'AI Healthy Boundaries & Anti-Stigma Defaults', zh: '建立 AI 倾诉健康边界与去标签个性化设置' } },
    ],
    insights: [
      {
        title: { en: 'AI Should Bridge Human Connection, Not Replace It', zh: 'AI 是陪伴的过渡桥，而非取代现实连结' },
        detail: {
          en: 'Triggered by "The Siren" ethics card, v2.0 added gentle chatbot limit prompts ("You talk a lot with Chatbot today... maybe ask a friend to talk?") and daily small connection tasks.',
          zh: '受“The Siren”伦理卡启发，2.0 新增 AI 过量依赖温和提醒（引导回归现实朋友倾诉），并搭配轻量“今日现实连结”微任务。',
        },
      },
      {
        title: { en: 'Anonymous Community Without Forced Labels', zh: '不贴标签、零炫耀压力的匿名共鸣社区' },
        detail: {
          en: 'Co-designers hated public sharing points that threatened stigma; Community v2.0 centers quiet anonymous storytelling and practical coping ideas ("How I Flow").',
          zh: '取消用“外部分享赚积分徽章”的社交绑架设计，聚焦匿名树洞共鸣与实用日常调适方法交流。',
        },
      },
      {
        title: { en: 'Full Agency Over Language, Pronouns & Gentle Modes', zh: '将称呼、偏好与低刺激退出权交还本人' },
        detail: {
          en: 'Replaced biased gender defaults and medical "patient" wording with customizable user pronouns, voice tone selectors, and opt-in Low Energy sleep calm.',
          zh: '在 Personalization Settings 中全面开放姓名/代词/关怀方式自选，并配套深夜低耗能无压力模式。',
        },
      },
    ],
    artisticVoices: [
      {
        quote: {
          en: '“On the surface, the rabbit looks like it’s smiling—but its ears are being pulled tight in pain, pretending it’s fine.”',
          zh: '“表面上看，这只兔子似乎在微笑——但其实它的耳朵正被紧紧拽着，痛苦却只能坐着假装没事。”',
        },
        context: {
          en: 'Workshop 1 Metaphor · Masking inner distress behind polite social expectations',
          zh: '工作坊 1 情绪隐喻画 · 戴着微笑面具承受激素与外界期待的双重拉扯',
        },
        img: '/images/projects/moonphase/metaphor-rabbit.webp',
      },
      {
        quote: {
          en: '“If I understand when my mood usually dips, I won’t be caught off guard by sudden plunges.”',
          zh: '“如果能提前知道情绪低谷大概什么时候来临，我至少不会在坠落时那么措手不及。”',
        },
        context: {
          en: 'Workshop Metaphor · Unstoppable emotional roller coaster leading to pattern awareness',
          zh: '工作坊情绪隐喻画 · 像刹车失灵的过山车，催生温柔的周期预警日历',
        },
        img: '/images/projects/moonphase/metaphor-rollercoaster.webp',
      },
      {
        quote: {
          en: '“I don’t want to be labeled—being treated differently is itself a form of bias for those with PMDD.”',
          zh: '“我不想被贴上特殊标签——有时看似特殊的照料，本身就是一种带着距离感的偏见。”',
        },
        context: {
          en: 'Workshop Metaphor · Hedgehog curled inside a maze, afraid of hurting loved ones',
          zh: '工作坊情绪隐喻画 · 躲在迷宫里的刺猬：竖起尖刺其实只因害怕伤害亲近之人',
        },
        img: '/images/projects/moonphase/metaphor-hedgehog.webp',
      },
    ],
    features: [
      {
        title: { en: 'Community v2.0 & "How I Flow"', zh: 'Community v2.0 共助社区与经验卡片' },
        detail: {
          en: 'Curates practical lived strategies (diet, light movement, quiet hobbies) alongside anonymous peer stories ("First time sharing my story here—it feels comforting knowing others get it").',
          zh: '支持按心情与标签筛选同路人的温和建议与匿名心声，彻底取消外部分享打卡积分压迫。',
        },
      },
      {
        title: { en: 'Chatbot Boundary Prompts & Daily Connection', zh: 'AI 过量对话提示与“今日连结微任务”' },
        detail: {
          en: 'Encourages gentle emotional venting while nudging users toward healthy offline rest and low-pressure human connection ("Say hello to a trusted friend or neighbor").',
          zh: '允许用户零负担倾诉，同时在连续依赖对话时温柔提示休息，并推荐轻松可控的现实微型连结任务。',
        },
      },
      {
        title: { en: 'Inclusive Personalization & Low-Energy Exit', zh: '去刻板印象个性化设置与低能耗开关' },
        detail: {
          en: 'Rebuilt personalization settings letting users choose gender identity, preferred nickname, trigger warnings, and calming low-energy night modes.',
          zh: '由内而外消除单一女性刻板设定与病理标签，允许随时切换极简低耗能安抚视图。',
        },
      },
    ],
    showcase: [
      {
        src: '/images/projects/moonphase/v2-personalization.webp',
        caption: {
          en: 'Personalization v2.0 — Inclusive pronoun/preference controls without clinical or pink stereotypes',
          zh: '个性化设置 v2.0 — 开放代词、称呼与关怀方式自主设定，告别刻板视觉预设',
        },
      },
      {
        src: '/images/projects/moonphase/v2-connection-task.webp',
        caption: {
          en: 'Today’s Connection Task — Low-pressure offline human touchpoints replacing isolated overuse',
          zh: '今日现实连结微任务 — 以轻柔无压力的微互动帮助用户温和走回现实支持圈',
        },
      },
      {
        src: '/images/projects/moonphase/v2-community.webp',
        caption: {
          en: 'Community v2.0 — Anonymous "Resonant Voices" safe space free of public stigma',
          zh: '匿名共鸣社区 v2.0 — 倾听真实同路人心声的安全角落',
        },
      },
      {
        src: '/images/projects/moonphase/v2-feed.webp',
        caption: {
          en: 'Community Feed — Topic discovery across mindfulness, shared experiences & practical self-care',
          zh: '社区信息流 — 围绕正念疏导、日常调适与同伴经验共享',
        },
      },
      {
        src: '/images/projects/moonphase/v2-ai-boundary.webp',
        caption: {
          en: 'Ethical AI Guardrail — Gentle reminder when chatbot turns replace real-world balance',
          zh: 'AI 健康边界提示 — 察觉用户过度依赖聊天机器人时，温柔提醒回归现实透气与沟通',
        },
      },
    ],
    processTitle: {
      en: 'PMDD Journey Mapping & Ethical Re-Iteration Archive',
      zh: 'PMDD 情绪旅程图与“The Siren”伦理重构全过程',
    },
    processIntro: {
      en: 'Translating tarot/ethics cards ("The Siren" & "The Forgotten") into concrete safeguards across MoonPhase v1 to v2.0.',
      zh: '依据伦理检视卡片（"The Siren" 警惕产品过量黏性、"The Forgotten" 检视被排斥边缘群体），从初版重塑至 2.0。',
    },
    iterations: [
      {
        label: { en: '01 · Gamified Sharing Badges → Quiet Anonymous Solidarity', zh: '01 · 移除“转发集赞赢徽章”，重塑无压力社区' },
        problem: {
          en: 'v1 prototypes incentivized users to share posts onto external social media for bonus badges—risking outing and privacy stress.',
          zh: '早期概念通过对外平台转发帖子奖励徽章点数，反而增加 PMDD 群体被公开误解的心理风险。',
        },
        solution: {
          en: 'Removed all external sharing rewards in v2.0, shifting focus to anonymous empathy ("Resonant Voices") and pressure-free daily connection prompts.',
          zh: '2.0 彻底剔除外部分享奖励机制，改为低门槛匿名共鸣墙与线下微小连结引导。',
        },
      },
      {
        label: { en: '02 · Unbounded AI Chat → Ethical Disconnect Nudges', zh: '02 · 从无上限 AI 陪聊进化到温柔自主退出机制' },
        problem: {
          en: '"The Siren" ethical audit revealed unlimited chatbot venting could accidentally trap lonely users inside emotional AI bubbles.',
          zh: '通过伦理自查反思，无限度共情对话可能造成情感替代与社交退缩。',
        },
        solution: {
          en: 'Designed empathetic gentle boundary cues ("Talk too much with Chatbot today?") alongside soft night calm and inclusive personalization.',
          zh: '在 AI 对话内增设不生硬的中断提醒，引导有节制地停下屏幕转向真实关怀。',
        },
      },
    ],
    processGallery: [
      {
        src: '/images/projects/moonphase/v2-journey.webp',
        caption: {
          en: 'Emotional Phase Journey — Contrast between Awareness Day calm vs. High-Emotion low-energy paths',
          zh: '双阶段使用旅程图 — 对比平稳认知日与高情绪波动期的低负荷引导差异',
        },
        span: 'tall',
      },
      {
        src: '/images/projects/moonphase/v2-reiterate-1.webp',
        caption: {
          en: 'Ethical Re-Iteration Matrix (Part 1) — Mapping Personalization & Connection modifications',
          zh: '伦理重构对比（上）— 个性化设置包容性重塑与现实连结任务拆解',
        },
        span: 'tall',
      },
      {
        src: '/images/projects/moonphase/v2-reiterate-2.webp',
        caption: {
          en: 'Ethical Re-Iteration Matrix (Part 2) — Community v2.0 moderation and AI boundary guardrails',
          zh: '伦理重构对比（下）— 社区去标签化规范与 AI 防沉迷安全护栏设计',
        },
        span: 'tall',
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
      en: 'Solving surprise-camera distrust and buried model management with a cool WCAG AAA redesign.',
      zh: '用前置相机授权弹窗、清晰身形模型库与冷调 WCAG AAA 视觉规范重构虚拟试衣体验。',
    },
    category: {
      en: 'AR Fashion · Solo UI Redesign',
      zh: 'AR 试衣 · 个人 UI 重构',
    },
    year: '2024–2026',
    heroImage: '/images/projects/fitrealm/mockup-home.webp',
    heroAlt: 'FitRealm smartphone mockup showcasing minimalist cool-toned e-commerce storefront and AR entry',
    role: {
      en: 'Solo Product Designer & Researcher',
      zh: '独立产品设计师与调研',
    },
    timeline: '2024 + 2026 Portfolio Polish',
    deliverables: {
      en: 'Survey Study (n=33), Usability Report (n=4), Auto-Layout Figma System',
      zh: '33 人消费问卷、出声思考评估报告与重构版 Figma 组件原型',
    },
    tools: ['Figma Variables & Auto Layout', 'WCAG Checker', 'Survey (n=33)', 'Think-Aloud (n=4)'],
    problem: {
      en: 'Online apparel faces a 15.2% return rate—triple physical stores—primarily because 50% of returned garments do not fit and 42% look different from expectations. However, AR try-on tools fail users when they launch device cameras unexpectedly or hide saved body-model controls.',
      zh: '线上购衣退货率高达 15.2%（线下实体店三倍），半数源于尺码不符。然而试衣应用若突兀打开摄像头或把“管理已上传模型”藏得过深，会让试穿中断。',
    },
    metrics: [
      { value: '33 + 4', label: { en: 'Surveys & In-Depth User Interviews', zh: '33 份调研问卷与 4 位深度访谈' } },
      { value: '71.9 SUS', label: { en: 'Usability Baseline Pinpointing 50% Bottleneck', zh: 'SUS 基线精准定位 50% 路径卡点' } },
      { value: 'WCAG AAA', label: { en: '60/30/10 Cool Periwinkle System (7.2–16.0)', zh: '通过高对比校验的 60/30/10 冷灰蓝系统' } },
    ],
    figmaUrl:
      'https://www.figma.com/proto/bxX1Luwh3IeEjKxXVKCbrt?node-id=2-13&starting-point-node-id=2%3A13&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1',
    figmaLabel: { en: 'Play Figma Prototype', zh: '体验 Figma 交互原型' },
    insights: [
      {
        title: { en: 'Sudden Camera Launch Felt Intrusive (H1 & H5)', zh: '未预告开启相机引发即时隐私不安' },
        detail: {
          en: 'Both test participants and heuristic evaluators flagged direct live-camera entry as startling, requesting upfront consent and manual sliders.',
          zh: '可用性测试和专家评审均指出，点击后直接拉起摄像头缺乏掌控感，用户希望先确认或手动填参数。',
        },
      },
      {
        title: { en: 'Manage Uploaded Models Dropped to 50% Success', zh: '管理既往身材模型任务成功率跌至 50%' },
        detail: {
          en: 'Creating a model reached 90% success, yet half of testers failed to locate saved body models hidden behind nested upload screens.',
          zh: '创建新模型成功率为 90%，但“查找并切换旧模型”因入口隐藏太深导致一半人失败（5 次操作失误）。',
        },
      },
      {
        title: { en: 'Bright Warm Accents Clashed with Garments', zh: '高饱和暖色界面干扰服饰真实观感' },
        detail: {
          en: 'Swapping warm orange buttons for a calm 60/30/10 cool slate-periwinkle hierarchy preserved apparel color accuracy and passed WCAG AAA.',
          zh: '采用浅雾紫灰与藏蓝 60/30/10 克制比例，既避免界面色彩抢夺衣物焦点，又达到 AAA 级可读标准。',
        },
      },
    ],
    features: [
      {
        title: { en: 'Upfront Camera Consent & Parametric Body Controls', zh: '前置知情弹窗与无相机身材自定义' },
        detail: {
          en: 'Inserts a "Hold on there!" privacy explainer before camera use alongside editable height, weight, skin tone, and labeled 5-silhouette controls.',
          zh: '进入 AR 前先阐明本地网格加密处理，并支持无摄像头手动调节身高、肤色及带文字注释的体型选择。',
        },
      },
      {
        title: { en: 'Side-by-Side Upload Guide + Dedicated Model Manager', zh: '正误拍照对比示范与独立模型管理卡' },
        detail: {
          en: 'Prevents blurry scans with clear "Good vs. Wrong" posture illustrations while promoting Saved Models to a prominent selection step.',
          zh: '上传前提供清晰的正反例姿态参考降低识别误差，并将已存模型提升至显眼的一级卡片。',
        },
      },
      {
        title: { en: 'Try-On History vs. Favourites with Undo Recovery', zh: '区分“试穿记录/收藏夹”与误删撤回提示' },
        detail: {
          en: 'Eliminates icon ambiguity between "unlike" hearts and permanent trash delete icons with tabbed views and explicit feedback banners.',
          zh: '解耦取消点赞与彻底删除两个混用按钮，为移除操作增加明确 Loading 与撤回恢复机制。',
        },
      },
    ],
    showcase: [
      {
        src: '/images/projects/fitrealm/mockup-home.webp',
        caption: {
          en: 'Storefront Mockup — Restrained cool slate-periwinkle palette spotlighting clothing items',
          zh: '重构商城首页效果 — 以高留白冷色调衬托服装饰物视觉',
        },
      },
      {
        src: '/images/projects/fitrealm/mockup-upload.webp',
        caption: {
          en: 'Model Creation Screen — Explicit Good vs. Wrong photo guidance minimizing scan failures',
          zh: '建模上传界面 — 正误示范并列呈现，从源头减少拍摄失误',
        },
      },
    ],
    processTitle: {
      en: 'Early Sketches, WCAG Palette & Heuristic Testing',
      zh: '早期草图、WCAG AAA 配色体系与启发式测试迭代',
    },
    processIntro: {
      en: 'From initial body-customization wireframes and quantitative task benchmarks to contrast-checked privacy improvements.',
      zh: '记录问卷洞察、任务成功率图表定位与针对试穿弹窗/模型入口的系统迭代。',
    },
    iterations: [
      {
        label: { en: '01 · Sudden Camera → Upfront Consent Modal & Search Clarity', zh: '01 · 由突兀拉起摄像头改版为前置授权引导' },
        problem: {
          en: 'Direct camera entry startled testers, while search pills and heart-unlike icons caused confusion.',
          zh: '原有首版缺少权限预告、首页检索与收藏态反馈模糊。',
        },
        solution: {
          en: 'Added explicit camera consent gates, unified typography scale (Inter), and responsive interaction states.',
          zh: '增加醒目前置隐私声明、统一字体阶梯与清晰选中微状态。',
        },
        beforeImg: '/images/projects/fitrealm/iter-privacy-ar.webp',
        afterImg: '/images/projects/fitrealm/iter-home.webp',
      },
      {
        label: { en: '02 · 50% Manage-Model Drop → Labeled Silhouettes & Manager Hub', zh: '02 · 解决 50% 失败率的模型入口与体型标注重构' },
        problem: {
          en: 'Task 2 (Manage Model) scored 50% success due to deep nesting and unlabeled body-shape graphics.',
          zh: 'Task 2 成功率显著低于其余流程（90%–95%），且身形剪影缺文字标签。',
        },
        solution: {
          en: 'Surfaced Saved Models directly and paired every body silhouette icon with clear labels and editable pills.',
          zh: '上提既往模型列表，并为五类身形图标补齐易懂文字说明。',
        },
        beforeImg: '/images/projects/fitrealm/task-success-chart.webp',
        afterImg: '/images/projects/fitrealm/iter-body-shape.webp',
      },
    ],
    processGallery: [
      {
        src: '/images/projects/fitrealm/sketches-lofi.webp',
        caption: {
          en: 'Early Paper Sketches — Exploring custom AI body sliders and favourites flows',
          zh: '早期手绘线框 — 构思体型参数滑动条与试穿对比流程',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/fitrealm/wcag-golden-ratio.webp',
        caption: {
          en: '60/30/10 Color Specification — Validated WCAG AAA contrast ratios (7.19 / 7.21 / 16.02)',
          zh: '色彩比例与可读性校验 — 经 WCAG AAA 测试的冷色调参数方案',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/fitrealm/task-success-chart.webp',
        caption: {
          en: 'Task Completion Benchmark — Empirical chart diagnosing the 50% Manage Model dip',
          zh: '各任务成功率统计图 — 定量定位 Task 2 寻路痛点',
        },
      },
      {
        src: '/images/projects/fitrealm/iter-body-shape.webp',
        caption: {
          en: 'Body Studio Iteration — Adding explicit labels under five silhouette states',
          zh: '身材选择迭代 — 为抽象体型剪影增加清晰标签与参数输入框',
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
      en: 'Campus Fire VR — Dual-Module Educational Rescue Sim',
      zh: '校园火场自救指南 — 双模式教育向 VR 逃生实训',
    },
    shortTitle: 'Campus Fire VR',
    tagline: {
      en: 'Playable Unity + SteamVR emergency escape prototype backed by a 37-student safety survey and A/B choice study.',
      zh: '基于 37 位大学生安全问卷与 A/B 实测开发的 Unity + SteamVR 可运行校园火场模拟程序。',
    },
    category: {
      en: 'Educational VR · Playable Build',
      zh: '教育虚拟现实 · 可下载运行原型',
    },
    year: '2023',
    heroImage: '/images/projects/campus-fire-vr/cover-vr.webp',
    heroAlt: 'Stylized 3D isometric cutaway illustration of a modern university classroom VR fire escape simulation',
    role: {
      en: 'Solo VR Designer & Unity Developer',
      zh: '独立 VR 设计与 Unity 开发',
    },
    timeline: 'Mar – May 2023',
    deliverables: {
      en: 'Downloadable Windows Unity/SteamVR Build (Demo.exe), Survey Study (n=37)',
      zh: '可下载 Windows Unity/SteamVR 程序包（Demo.exe）、37 人问卷与系统架构',
    },
    tools: ['Unity Engine', 'SteamVR / HTC Vive', 'Particle Physics', 'A/B Choice Study'],
    problem: {
      en: 'Surveying 37 university students revealed a dangerous confidence illusion: while 94.6% believed they knew self-protection steps and 70.3% claimed extinguisher familiarity, 54.1% could not judge fire size or location, ~64% did not know optimal campus escape routes, and 91.9% wanted practical simulation training.',
      zh: '面向 37 名高校学生的调研显示出危险的“虚假安全感”：尽管多数人熟知教科书条文，但 54.1% 不会判断火势大小与起火点、约 64% 不熟悉校园最佳逃生路径，高达 91.9% 期待交互式沉浸模拟训练。',
    },
    metrics: [
      { value: '91.9%', label: { en: 'Students Requesting Practical VR Training (n=37)', zh: '91.9% 受访大学生需要实践模拟训练' } },
      { value: '54.1%', label: { en: 'Lacked Skill Judging Fire Size & Origin', zh: '过半受访者难以准确判断火势与方位' } },
      { value: 'Demo.exe', label: { en: 'Playable Windows + SteamVR Build Included', zh: '提供完整 Windows + SteamVR 原型安装包' } },
    ],
    downloadUrl: 'https://github.com/Miaouo/miaouo.github.io/releases/download/v1.0-vr-demo/Campus-Fire-VR-Windows-Demo.zip',
    downloadLabel: { en: 'Download Playable Windows Build (.zip)', zh: '下载 Windows 可运行版本 (.zip)' },
    downloadNote: {
      en: 'Built as a standalone Windows Unity + SteamVR executable. Download, unzip all files into one folder, and launch Demo.exe on Windows.',
      zh: '为完整编译的 Unity + SteamVR Windows 桌面端程序：下载后完整解压至同一文件夹，双击运行 Demo.exe 即可体验。',
    },
    insights: [
      {
        title: { en: 'Untimed Learning Before High-Stress Panic', zh: '前置“零压力练习区”，消除新手挫败' },
        detail: {
          en: 'Dropping beginners directly into blazing countdowns caused blind failure; separating Study Model taught equipment use first.',
          zh: '如果直接将新手丢进带倒计时的火场往往盲目失分，拆出独立学习模式先练熟湿毛巾护口鼻与灭火器步骤后再进实战。',
        },
      },
      {
        title: { en: 'Time & Location Tags Preserved Urgency', zh: '“-10秒 / 楼层方位”标注加快高压抉择' },
        detail: {
          en: 'A/B testing proved annotating choices with time cost ("-10s") and exits ("near stairs (-5s)") improved speed without spoiling answers.',
          zh: 'A/B 测试表明选项补充时间损耗和出口空间位置提示（而非直接给答案）能加快慌乱时的判断并保留自主决策。',
        },
      },
      {
        title: { en: 'High-Speed Unity Movement Triggered Collider Bugs', zh: '修复高速移动导致穿墙与触发失效的物理 Bug' },
        detail: {
          en: 'Fast headset locomotion nudged avatar collision boxes through classroom walls and skipped danger triggers—resolved via velocity capping and collider tuning.',
          zh: '实机运行发现移动速度过快会挤开碰撞体并跳过警报触发区，在 Unity 中重构了碰撞盒大小并限制移动速率。',
        },
      },
    ],
    features: [
      {
        title: { en: 'Study Model (Video · Picture · Interactive Quiz)', zh: 'Study Model · 视频、图解与器材交互测验' },
        detail: {
          en: 'Covers fire fundamentals, extinguisher operation, campus escape route maps, safe peer-assistance postures, and fire-scale judgment.',
          zh: '不设时间倒计时，专注消防基础、灭火器操作、校园最佳疏散地图及火灾大小判定练习。',
        },
      },
      {
        title: { en: 'Timed Multi-Ending Fire Rescue Scenarios', zh: '四大校园场景限时实战与多结局反馈' },
        detail: {
          en: 'Spans Library, Laboratory, Classroom, and Dormitory scenarios with particle smoke escalation, a 3-2-1 reaction buffer, and post-run missed-action breakdowns.',
          zh: '提供图书馆、实验室、教室与宿舍四类模拟场景，配备烟雾粒子升温氛围、3-2-1 缓冲提示及结束后的遗漏最佳步骤清单。',
        },
      },
      {
        title: { en: 'VR Comfort, Sensitivity Warning & Multi-Language Hub', zh: 'VR 护眼亮度调节与场景预警机制' },
        detail: {
          en: 'Includes upfront smoke/fire sensitivity warnings, adjustable brightness sliders, and multi-language menu scaffolding built inside Unity + SteamVR.',
          zh: '考虑眩晕及敏感人群体验，加入开场预警、护眼亮度滑块与多语种入口设置。',
        },
      },
    ],
    showcase: [],
    processTitle: {
      en: 'System Architecture & Technical Build Notes',
      zh: '双模块系统架构与 Unity 物理碰撞修复记录',
    },
    processIntro: {
      en: 'Architectural split between Study Model and Fire Rescue Operation plus collider tuning from the playable A2 build.',
      zh: '保留核心功能模块架构与 Unity 实机物理优化说明（已移除粗糙早期手绘图）。',
    },
    iterations: [
      {
        label: { en: '01 · Single Fire Escape Game → Study Model + Rescue Split', zh: '01 · 单一逃生演练拆分为学习前序与实战逃生双模块' },
        problem: {
          en: 'Survey data showed over half of students could not judge fire size before facing panic countdowns.',
          zh: '前期调研揭示半数以上学生不会判别火情规模，直接进入限时关卡会导致高频失误。',
        },
        solution: {
          en: 'Separated equipment and route training into an unpressured Study Model feeding all four campus rescue stages.',
          zh: '剥离出学习模式前置训练基础判断力，使正式逃生更聚焦高压路线权衡。',
        },
      },
      {
        label: { en: '02 · Unity Collider Stabilization & Speed Capping', zh: '02 · 修复高速穿墙与危险区触发跳过问题' },
        problem: {
          en: 'In A2 builds, moving too quickly pushed avatar collision boxes past danger cues without triggering warnings.',
          zh: '实机测试中过快移动会撞开碰撞框，导致教室火情危险提示无法正常弹出。',
        },
        solution: {
          en: 'Adjusted avatar collision bounds and capped locomotion speed so fire triggers fire reliably at runtime.',
          zh: '重新调优人物碰撞体包围尺寸并限定最高行进速度，确保触发机制稳定工作。',
        },
      },
    ],
    processGallery: [
      {
        src: '/images/projects/campus-fire-vr/module-architecture.webp',
        caption: {
          en: 'System Architecture Diagram — Untimed Study Model feeding four campus fire-rescue scenarios',
          zh: '系统功能结构图 — 学习模式衔接图书馆、实验室、教室与宿舍四类救援场景',
        },
        span: 'wide',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
