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
  hmw: BiText;
  approach: BiText;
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
  painBridges: { userSays: BiText; response: BiText }[];
  features: { title: BiText; detail: BiText }[];
  decisions: { title: BiText; detail: BiText; tradeoff: BiText }[];
  reflection: { takeaway: BiText; differently: BiText };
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
      en: 'Interaction & Visual Designer (Profile & Privacy UX, Video)',
      zh: '交互与视觉设计师（个人页与隐私模块、宣传片）',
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
      { value: '4 Modules', label: { en: 'Home, Analysis, Goals & Profile (+ Reflection)', zh: '首页、分析、目标与个人隐私四大主模块' } },
    ],
    hmw: {
      en: 'Single mothers with limited income face high living costs, childcare fees, time poverty, and fragmented support. How can an interactive companion help visualise finances and goals calmly without adding cognitive overload?',
      zh: '低收入单亲妈妈同时面临育儿开销、时间匮乏与缺乏支持的重压。产品如何通过清晰简单的交互协助规划家庭预算与子女目标，同时不带来额外的信息负担？',
    },
    approach: {
      en: 'We grounded the problem in Australian single-parent data (ABS, 2024: ~78% of single-parent households are single mothers aged 25–44), compared existing apps (Snoop for budgeting vs. Frolo for community—neither combines both), and refined the mid-fidelity prototype through peer user testing interviews and Think-Aloud sessions.',
      zh: '团队基于澳洲统计局数据（2024 年单亲家庭约 78% 由母亲承担）并比对现有产品（Snoop 缺情感照料、Frolo 缺财务管理），先通过决策矩阵收束方向，再依据中期同伴用户测试与出声思考反馈迭代精简原型。',
    },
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
    painBridges: [
      {
        userSays: { en: '“Participants did not realise they were using Bulk-Buy, and saw the To-Do List as redundant alongside three main tabs.”', zh: '“多数测试者压根没反应过来拼团页怎么用，也觉得待办清单功能跟普通备忘录重复，放在一起很杂乱。”' },
        response: { en: 'Removed Bulk-Buy and To-Do List completely so the entire app focuses cleanly on budgeting and Set Goal tracking.', zh: '彻底删除拼团（Bulk-Buy）与待办清单模块，让整个应用回归预算管理与子女目标追踪主线。' },
      },
      {
        userSays: { en: '“In the Bills and Budget module, testers found it hard to distinguish between ‘remaining budget’ and ‘expenditure proportion’.”', zh: '“在账单与预算页，测试者很难分清‘剩余可用预算’和‘支出百分比’到底各自代表什么。”' },
        response: { en: 'Replaced dense ratios with plain remaining dollar amounts, child-specific profiles, and Upcoming Bills.', zh: '少用让人迷惑的比例推算，直接给出具体可用的美元余额、子女专项开销条与待缴账单。' },
      },
      {
        userSays: { en: '“Users wanted to understand why each financial question is asked and be able to skip bank card details.”', zh: '“首次登录就要问银行敏感信息，大家会担心隐私安不安全，希望能看懂为什么要填、甚至可以先跳过。”' },
        response: { en: 'Added guided onboarding slides explaining privacy first, collecting only income sources and main expenses instead of cards or PINs.', zh: '补充了步骤清晰的新手引导与“为何需要银行流水”说明页，前期仅收集收入来源和日常大类开销，不索要银行卡号或密码。' },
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
    decisions: [
      {
        title: { en: 'Cutting Bulk-Buy & To-Do List After Testing', zh: '测试后砍掉拼团（Bulk-Buy）与待办清单' },
        detail: {
          en: 'Our biggest mid-fi issue was trying to resolve every problem in one app, which created cognitive overload and duplicated generic tools.',
          zh: '初版贪多想把购物拼团、待办和理财全塞进来，结果测试反馈三个板块混在一起反而带来认知过载。',
        },
        tradeoff: {
          en: 'Giving up social/shopping breadth narrowed the value proposition strictly to everyday financial recovery.',
          zh: '舍弃社区拼团等扩展卖点，集中空间打磨单亲家庭预算与子女教育储蓄核心链路。',
        },
      },
      {
        title: { en: 'Transparent Onboarding Without Cards or PINs', zh: '透明化隐私引导，前期不要求银行卡与密码' },
        detail: {
          en: 'Interviewees hesitated at abrupt data prompts, so onboarding now asks only broad income and expenses alongside clear privacy toggles.',
          zh: '增加前序隐私说明页面与“可跳过”提示，明确告诉用户采集每项数据的真实用途。',
        },
        tradeoff: {
          en: 'Longer onboarding flow up front in exchange for emotional trust before financial syncing.',
          zh: '比直接跳过引导多出几步确认流程，但能先打消独抚妈妈面对陌生财务软件时的顾虑。',
        },
      },
      {
        title: { en: 'Pivoting From Two-Child Empathy to Single Mothers', zh: '从“二孩家庭”个人经验转回单亲妈妈现实需求' },
        detail: {
          en: 'Early on we wavered between two-child families and single mothers; weighting options in a Decision Matrix stopped me projecting personal bias.',
          zh: '早期我们曾在二孩家庭与单亲妈妈两个选题间犹豫，借助决策矩阵分析后修正了仅凭自身经验判断的偏差。',
        },
        tradeoff: {
          en: 'Required deeper secondary literature research on divorce transition stresses outside my own lived background.',
          zh: '需要花更多力气补课单亲家庭的经济与心理文献，设计不能只靠自我表达。',
        },
      },
    ],
    reflection: {
      takeaway: {
        en: 'This project taught me two things: first, design isn’t about self-expression or adding features—it’s about responding to reality and knowing what to discard. Second, confusing remaining budget with expenditure proportion wasn’t a UI drawing fault; we overestimated users’ familiarity with our internal logic. AI helped organize statistics, but real insights still came from manually listening through user recordings.',
        zh: '做完 MuMate 我最大的感受是：设计不是自我表达，也不是功能越多越好，而是回应现实并知道该舍弃什么。测试里大家分不清“剩余预算”和“支出比例”，其实是因为我们高估了用户对内部逻辑的默认理解，只能老老实实把视角切回用户这一边；虽然 AI 能很快帮着整理测试数据图，但真正有用的洞察还是靠我自己听录音、看行为细节抠出来的。',
      },
      differently: {
        en: 'Two clear limitations remain: usability testing relied on student peers rather than real single mothers, leaving real-context validity and formal data security unverified, and a few pages still carry dense copy. Next steps would run a real community pilot with single mothers, add a Guest Mode for low-friction trials, enforce progressive privacy disclosure with one-tap deletion, and explore eligible government support matching.',
        zh: '目前项目还有很明显的局限：测试找的主要是同龄同学而非真实单亲妈妈，所以隐私安全性与真实生活场景的适配还没经过实地检验，个别界面文字也还可以更精简。下一步想拉真实的单亲妈妈社区试点，加上免注册试用的访客模式（Guest Mode）、分步隐私告知与一键销毁数据开关，再摸索怎么接入对应的政府补助匹配信息。',
      },
    },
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
    heroImage: '/images/projects/cleanzone/cover-showcase.webp',
    heroAlt: 'CleanZone Insight browser mockup showcasing data-driven office cleaning landing page and real-time zone cards',
    role: {
      en: 'Solo Designer & Front-End Developer',
      zh: '独立设计与前端开发',
    },
    timeline: 'Mar – Jun 2025',
    deliverables: {
      en: 'Client-Side D3.js + Chart.js App, Manager Landing Page',
      zh: 'D3.js + Chart.js 交互看板、设施经理决策主页',
    },
    tools: ['JavaScript (D3.js & Chart.js)', 'HTML / CSS', 'Cursor / Claude / ChatGPT', 'Role-Play Testing (n=10)'],
    problem: {
      en: 'Office cleaners follow fixed schedules that interrupt focused work and meetings while missing high-complaint rooms, even when smart buildings already log 5-minute CO₂, sound (SPL), and illuminance (Lux) telemetry. Early generic air-quality dashboards failed to tell cleaners when to act or help managers judge service gaps.',
      zh: '写字楼往往已部署高频 CO₂、声压（SPL）与光照传感器，但保洁仍按固定时刻表进场打扰办公；而常规空气质量监控图只陈列环境指数，无法直接告诉清洁人员何时是无干扰最佳清理窗口。',
    },
    metrics: [
      { value: 'Live App', label: { en: 'Client-Side D3.js & Chart.js App', zh: '前端直读真实 CSV 数据并实时计算' } },
      { value: '10 Testers', label: { en: 'Peer Role-Play Testing (8 Cleaner, 2 Manager Roles)', zh: '10 位同伴角色扮演测试（8 清洁员 / 2 经理角色）' } },
      { value: '4 Zones', label: { en: 'Research Lab, Innovation Center, Hub & Collab', zh: '涵盖实验室、创新中心等四大办公区' } },
    ],
    hmw: {
      en: 'Course IEQ sensors log CO₂, sound (SPL), and light (Lux) every 5 minutes, yet cleaners still follow static schedules. How can we visualise hourly sensor trends so cleaners spot empty slots quickly while facility managers see operational value?',
      zh: '楼宇已按每 5 分钟记录大量 CO₂、声压（SPL）与光照（Lux）环境日志，但保洁仍按固定时刻表进场。如何将这些传感数据转为清洁工看得懂的空闲排班窗口，也让设施经理看到管理成效？',
    },
    approach: {
      en: 'A1 feedback flagged that trying to serve cleaners, office staff, and management together was too broad—so A2 narrowed onto frontline cleaners and facility managers. I aggregated raw 5-minute data into hourly averages across one month (2019/08/16–09/16) in four zones, ran Think-Aloud role-play tests with 10 peers (8 playing frontline cleaners, 2 playing facility managers), and reviewed 11 AI-assisted development and manual refinement steps.',
      zh: '根据 A1“目标群体太泛”的建议，我在 A2 把重心收敛到一线清洁团队与设施/运营经理两类人；将原始 5 分钟一条的传感记录按小时聚合成 2019/08/16–09/16 的四周数据，邀请 10 位同伴开展角色扮演式出声思考测试（8 人模拟一线清洁员、2 人模拟设施经理），并在开发阶段记录并复核了 11 处 AI 辅助编程与人工调优节点。',
    },
    liveDemoUrl: '/demos/cleanzone/landing.html',
    liveDemoDashboardUrl: '/demos/cleanzone/index.html',
    insights: [
      {
        title: { en: 'Pie Percentages Misled Satisfaction', zh: '饼图百分比被误读为“高满意度”' },
        detail: {
          en: 'Role-play usability testing (n=10) showed participants read high complaint percentage slices as positive satisfaction instead of trouble hotspots—prompting raw complaint counts.',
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
    painBridges: [
      {
        userSays: { en: '“It’s unclear what to focus on in the Satisfaction section; the pie chart and progress bar convey the same information.”', zh: '“满意度板块看不出重点在哪，饼图和进度条放一块像是重复表达，而且投诉占比高的扇区容易被当成满意度很高。”' },
        response: { en: 'Removed pie charts and percentage shares completely, replacing them with sorted raw weekly complaint totals.', zh: '彻底删去饼图和百分比，改成按每周投诉原始总次数排好序的条形统计图，重点区一目了然。' },
      },
      {
        userSays: { en: '“The cleaning schedule currently requires scrolling to view” & “The Smart Recommendation pop-up is not scrollable.”', zh: '“排班热力图要一直往下滚才能看完一周，点开推荐弹窗后文字也被挡住滚不动。”' },
        response: { en: 'Rebuilt the D3 weekly grid horizontally (Monday–Friday), enabled vertical scrolling in modals, and added a 4th Suitability line to Historical Trends.', zh: '听取老师建议将 D3 周排班表重构为周一到周五的横向免滚动视图、开启弹窗内滚动，并在历史折线图加了第四条清洁适宜度曲线验证评分。' },
      },
      {
        userSays: { en: '“Participants didn’t distinguish between missing logs (such as Week 5 gaps) and true 0 sensor values.”', zh: '“测试时很多人把空白缺数时段误以为是‘零污染’或‘零投诉’，分不清缺数据和真零值的区别。”' },
        response: { en: 'Added a data-layer check highlighting “⚠ Partial data” alongside time-matching disclaimers.', zh: '在数据处理层增加第 5 周等缺口判定并显示“⚠ Partial data”提示，标明模拟时间匹配逻辑。' },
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
    decisions: [
      {
        title: { en: 'Separating landing.html From the Interactive App (index.html)', zh: '拆分经理展示主页 landing.html 与清洁操作看板 index.html' },
        detail: {
          en: 'During testing I realized cleaners interact with daily tools, while managers approve adoption—so decision-maker ROI moved into its own landing page.',
          zh: '测试中意识到日常点开软件的是清洁员，但决定买不买单、用不用的是设施经理，两类人诉求完全不同。',
        },
        tradeoff: {
          en: 'Splits the project across two HTML entry views instead of forcing ROI explanations above operational charts.',
          zh: '拆成两个页面维护稍微多一层跳转，却让清洁员打开操作看板时不被大段项目背景说明挡住视野。',
        },
      },
      {
        title: { en: 'Time-Matched Historical Mapping Rather Than Fake Live Telemetry', zh: '按星期与当前时刻匹配历史日志模拟实时状态' },
        detail: {
          en: 'Matched the user’s current weekday and hour against same-day records in the 2019 CSV dataset (e.g. past Mondays for next Monday’s plan).',
          zh: '因为手里是 2019 年的离线 CSV，用“当前星期几 + 时间”自动去对齐历史同一天的 CO₂ 和噪声记录，符合办公楼周期规律。',
        },
        tradeoff: {
          en: 'Explicitly discloses historical simulation constraints instead of inventing fake real-time sensor feeds.',
          zh: '如实说明是基于历史数据的时间匹配，而不是假装自己接了真实大楼无线传感流。',
        },
      },
      {
        title: { en: 'Rewriting AI-Generated Visualization Defaults', zh: '人工推翻 AI 生成的气象评分与百分比饼图' },
        detail: {
          en: 'AI suggested weather-based scoring formulas, percentage pie charts, and dropdown week selectors; I replaced them with CO₂+SPL weighting and button toggles.',
          zh: 'Cursor 里 AI 默认给了一套带气象公式和百分比饼图的代码，实测效果不好后全部由我手动改成办公区 CO₂+声音权重与按钮切换。',
        },
        tradeoff: {
          en: 'Hand-modifying tooltips, modal responsive widths, and D3 dimensions took longer than keeping template output.',
          zh: '自己逐行重写提示词、缩放逻辑和布局多花了不少时间，但至少保证了图表和业务完全对得上。',
        },
      },
    ],
    reflection: {
      takeaway: {
        en: 'The biggest shift in A2 was separating who uses the product from who approves it—moving strategic messaging to landing.html and letting index.html focus purely on shift tasks. Also, nearly every visualization bug fixed in testing (misleading pie percentages, locked modal scrolling, confusion between 0 and missing data) came from checking AI defaults directly against 10 role-play testers.',
        zh: '做 A2 最大的转变是弄清楚了“天天用软件的人”和“拍板启用软件的人”不是同一批，所以把经理关注的落地汇报页面与一线排班页面拆开；同时 10 人实测暴露出的问题（饼图被看反、弹窗滚不动、缺失值被当成 0）也提醒我，AI 帮着写的组件哪怕看着再规整，也一定要亲自拿去给测试参与者读图挑错。',
      },
      differently: {
        en: 'Since the course dataset covered one month in 2019 (with Week 5 missing intervals) and simulated Dirty Room reports, live testing with active building occupancy logs—and running longitudinal shift handoffs—would verify whether time-matched recommendations hold during unscheduled conference bookings.',
        zh: '受限于课程给的数据只涵盖 2019 年 8–9 月且第 5 周并不完整，目前的进场建议主要靠周期规律匹配，还没办法即时躲开临时加班的会议室；后续如能对接大楼工位或真实动态门禁，这套看板的实用性会大得多。',
      },
    },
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
        label: { en: '02 · Reviewing 11 AI-Assisted Dev & Manual Refinement Logs', zh: '02 · 11 处 AI 辅助开发与人工迭代复核记录' },
        problem: {
          en: 'AI-assisted prototyping sped up implementation (including diagnosing a modal viewport overflow bug), yet some default chart choices—such as complaint pie charts and ambiguous missing-data states—still misled test participants.',
          zh: '开发阶段借助 AI 加速实现（也包括排查出弹窗超出视口无法滚动的溢出问题），但默认生成的投诉饼图与缺失数据提示仍在测试中造成误读。',
        },
        solution: {
          en: 'Reviewed all 11 AI collaboration steps against testing feedback—replacing pie charts with ranked totals, switching the schedule horizontal, refining modal scrolling, and adding the 4th suitability curve.',
          zh: '对照测试反馈逐项复核 11 处 AI 协作节点：用原始投诉排行取代饼图、横向展开周排班、美化弹窗滚动并补充第 4 条适宜度曲线。',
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
    slug: 'moonphase',
    order: '03',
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
    heroImage: '/images/projects/moonphase/cover-lune.webp',
    heroAlt: 'MoonPhase (LUNE) cover showcasing April mood calendar and Emotion Journal screens over soft lavender backdrop',
    role: {
      en: 'Workshop Co-Facilitator (Facilitator A) & v2.0 Ethical Designer',
      zh: '工作坊联合引导师（Facilitator A）与 2.0 伦理迭代',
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
    hmw: {
      en: 'PMDD affects 5–8% of people who menstruate, yet symptoms are routinely dismissed as “overreacting.” How can a digital co-care app offer stigma-free emotional support without becoming cold, performative, or overly reliant on AI?',
      zh: 'PMDD（经前烦躁障碍）常被周围误解成“小题大做”或博取关注。我们该如何做一个不带病耻感、避免社交表演压力，同时又能防止过度依赖 AI 陪聊的数字协同关怀方案？',
    },
    approach: {
      en: 'Our 4-person team combined literature and anonymous Reddit/blog reviews with a Campus Pop-Up wall and two participatory co-design metaphor workshops. Then audited our v1 prototype against ethical distortion risks (AI overreliance, “like”-driven performative distress, and feminine stereotyping) to build the MoonPhase v2.0 re-iteration.',
      zh: '4 人小组先结合医学文献与 Reddit 匿名发帖收集真实处境，再通过校园快闪调研墙与两轮手绘隐喻共创工作坊挖掘难言的痛苦；随后从伦理角度复盘初版设计存在的 AI 过度依赖、“点赞”表演式宣泄与女性标签刻板印象问题，迭代至 2.0 版本。',
    },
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
    painBridges: [
      {
        userSays: { en: '“Many shared that their symptoms were dismissed as ‘overreacting’, and likes/shares incentivize amplifying breakdown posts.”', zh: '“很多经历者诉苦时常被贴上‘矫情、敏感’的标签，而传统点赞机制又容易诱发用更极端的倾诉去换同情和关注。”' },
        response: { en: 'Replaced quantified social points with user-generated tags (#Nonbinary, #Caregiver, #LanguageBarriers) so anyone decides who a post should reach.', zh: '用开放自由的自定义标签（例如 #非二元性别、#照护者、#语言障碍）取代功利向点赞曝光，让发帖人决定自己如何被看见。' },
      },
      {
        userSays: { en: '“Relying on AI as a substitute for human support risks deeper isolation and skipping real psychological help.”', zh: '“整晚把情绪都倒给 AI 聊天机器人，虽然它随时都能回，但很容易让人更逃避现实社交、甚至误把机器当成专业医生。”' },
        response: { en: 'Added a gentle “take a break” popup after long sessions alongside non-mandatory Reality Support Task Cards nudging tiny real-world steps.', zh: '在连续长时间对话后弹出温柔的“休息一下”提示，并搭配不强迫打卡的现实生活小任务（Reality Support Task Cards）温和引导回到身边支持圈。' },
      },
      {
        userSays: { en: '“Over-feminized labels exclude non-binary users, and clinical medical words put up extra walls.”', zh: '“全站只强调单一‘女性情绪’会让非女性经历者或照护者感到排斥，生硬的医学名词也不容易一眼读懂。”' },
        response: { en: 'Created a multi-select, skippable identity diversity page, asked if users are diagnosed or a supporter, and placed small “?” helpers on medical terms.', zh: '在注册时加入全部可多选、也可“跳过”的多元身份设置页与语音朗读入口，区分亲历者与陪护亲友角色，并在医学词旁加了“？”通俗解释。' },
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
    decisions: [
      {
        title: { en: 'Optional Identity Diversity & Listening Access at Entry', zh: '注册阶段开放多元身份自选与完全“跳过”权' },
        detail: {
          en: 'Rather than assuming every PMDD user fits feminine defaults, onboarding lets users multi-select or skip identities, choose supporter mode, and switch languages or audio reading.',
          zh: '去掉单一女性预设，所有身份词条支持多选或一键跳过，区分诊断患者与关心亲友角色，也为阅读吃力者提供朗读辅助。',
        },
        tradeoff: {
          en: 'Adds configuration options early on so underrepresented users don’t feel alienated right after opening the app.',
          zh: '开局比默认进入多了一个设置步骤，但为了不让少数群体和照护者一开始就被排斥在外。',
        },
      },
      {
        title: { en: 'Reality Support Task Cards Without Ranking Anxiety', zh: '非强制性“现实连结微任务卡”与淡化徽章打卡' },
        detail: {
          en: 'Small, specific offline tasks appear randomly and stay strictly optional—emphasizing “accompany you slowly” rather than daily streak pressure.',
          zh: '把真实生活里容易做到的小任务随机、非强制地推出来，强调“慢慢陪着你”的氛围，不做排行榜或强制打卡焦虑。',
        },
        tradeoff: {
          en: 'Gives up habit-forming streak pressure so overwhelmed users never feel judged for skipping a day.',
          zh: '主动放弃了打卡连胜制带来的活跃留存数据，避免状态差的日子因为断签多了一重愧疚。',
        },
      },
      {
        title: { en: 'Session Break Popups Inside AI Companion Chat', zh: '在 AI 共情聊天中加入长对话“休息一下”中断弹窗' },
        detail: {
          en: 'Long venting sessions trigger a gentle reminder to step away and rest, countering AI emotional over-immersion.',
          zh: '监测到单次倾诉过久时提醒用户适时放下手机去透气或找真实朋友聊聊，避免陷入封闭的情绪反刍。',
        },
        tradeoff: {
          en: 'Intentionally interrupts engagement during vulnerable nights to guard real-world support boundaries.',
          zh: '专门在聊得最投入时做出适度打断，守住工具协助现实而不是取代现实关系的伦理底线。',
        },
      },
    ],
    reflection: {
      takeaway: {
        en: 'Throughout this project, I’ve been constantly aware of the limitations of my role—as a student designer, and more importantly, as someone who doesn’t personally experience PMDD. Even though I tried to get close to real needs through reading, interviews, studio discussions, and workshop metaphor drawings like the smiling rabbit whose ears are pulled tight in pain, my single perspective can still obscure cultural, medical, and emotional complexities. With the “Real-Life Support Task Cards” I proposed to avoid AI over-dependence, I honestly hesitated a lot: what exactly counts as an appropriate task, and where is the line between gentle and intrusive?',
        zh: '整个项目做下来，我其实一直很意识到自己角色的局限性——既是一名学生设计师，更关键的是我自己并没有亲身经历过 PMDD。哪怕看了很多文献和案例，也带大家画了像“被拽紧耳朵却笑着的小兔子”那样让人心酸的隐喻图，我的单一视角还是很可能会忽略复杂的情绪处境、文化背景和医学常识。就像我为了防止用户太依赖 AI 而设计的“现实生活微任务卡”，其实做完我自己也很犹豫：到底什么才算合适的小任务？“温和引导”和“冒犯打扰”中间那条线究竟在哪里？',
      },
      differently: {
        en: 'Those questions aren’t things I can settle through designer intuition alone—they depend on intricate behavioral dynamics, cultural differences, and shifting mental health cycles. Next, I plan to consult directly with mental health professionals and people navigating PMDD to examine where those prompts genuinely help versus feel overwhelming.',
        zh: '这些问题靠我一个人的直觉其实是没法拍板的，背后牵扯了很复杂的心理行为周期和个体差异。接下来最需要补充的一步，是真正去找心理卫生方面的专业人士和 PMDD 亲历者一同审阅测试，核对那些任务卡与提示语究竟能不能起到稳妥的支持。',
      },
    },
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
    order: '04',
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
    year: '2024',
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
    hmw: {
      en: 'Online apparel returns are three times higher than brick-and-mortar stores, mainly because garments fail to fit or match expectations. How might an AR try-on flow reduce sizing uncertainty without abrupt camera launches or lost saved body models?',
      zh: '网购退货率是线下实体店的三倍，最大原因是尺码不合与预期落差。虚拟试衣应用如何在减轻挑码纠结的同时，避免突然弹出摄像头，并且让人顺手找回和管理存好的身形模型？',
    },
    approach: {
      en: 'Grounded in secondary e-commerce return research alongside a 33-person survey, then tested the prototype across 4 moderated Think-Aloud sessions evaluating 5 core tasks (camera onboarding, managing uploaded models, customizing AI parameters, checking liked history, deleting favourites) and heuristic audits (H1, H4, H5, H9).',
      zh: '结合网购退货统计与 33 份调研问卷起步，随后围绕“开启 AR 拍照建模、管理上传过的模型、微调体型参数、查看试穿收藏与删除操作”五大任务邀请 4 位用户做了出声思考测验，并逐条排查 H1/H4/H5/H9 启发式问题。',
    },
    liveDemoUrl: '/demos/fitrealm/index.html',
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
          en: 'Creating a model succeeded smoothly, yet half of testers (2/4) failed to locate saved body models hidden behind nested upload screens.',
          zh: '创建新模型流程顺畅，但“查找并切换旧模型”因入口隐藏太深导致一半测试者失败（5 次操作失误）。',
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
    painBridges: [
      {
        userSays: { en: 'Hina (Task 1): “It would be nice to have privacy settings, because not everyone wants to see their face as soon as they open it.”', zh: 'Hina（测 Task 1 原话）：“最好提前给个隐私确认提示，并不是每个人一打开都想突然看到摄像头拍自己的脸。”' },
        response: { en: 'Moved the privacy notice forward so it appears upfront whenever users select camera-based try-on features (H1 & H5), paired with manual body sliders.', zh: '把原先躲在拍照里的隐私授权彻底前移，点击相机功能时先明确弹窗说明用途，并保留手动滑杆选项。' },
      },
      {
        userSays: { en: 'Jenny & Hina (Task 2): “Where can I go to manage your models? The interface is too crowded… ok, I give up.”', zh: 'Jenny & Hina（测 Task 2 原话）：“到底去哪儿管理我传过的模型？这里界面太挤了……找不到，算了放弃。”' },
        response: { en: 'Promoted Manage Model cleanly, separated crowded views, and added posture guides (Good vs. Wrong) plus model customization flows.', zh: '重点治理“管理已传模型”50% 成功率断点（平均耗时 2 分钟错 5 次），重构一级管理页并配上清晰的正误拍照对比示例。' },
      },
      {
        userSays: { en: 'Test Finding (H4 & H9): “Inconsistent fonts and icon sizes; no loading or confirmation state after uploading photos.”', zh: '可用性及启发式排查（H4 & H9）：“全站字体和图标尺寸混用乱跳；照片点完上传之后没反应，也不清楚成功没成功。”' },
        response: { en: 'Standardized typography on clean Inter sizing, balanced icon proportions, and built dedicated Uploading Instructions, Loading, and Upload Successful states.', zh: '统一收敛到规范化的 Inter 字体比例与图标体系，在建模流程补上加载等待页、上传成功页与失败重拍提示。' },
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
    decisions: [
      {
        title: { en: 'Pre-Emptive Privacy Gate Before Opening Camera (H1 & H5)', zh: '进入相机拍摄前必经隐私知情提醒（H1 & H5）' },
        detail: {
          en: 'Showing privacy details only after the camera opens breaks user control; prompting upfront gives shoppers choice before facing the lens.',
          zh: '原来点按钮直接呼出镜头让好几名测试者吓了一跳，改成先弹出清晰声明页再决定是否开启。',
        },
        tradeoff: {
          en: 'Adds one consent step before live try-on, valuing comfort over instant shutter launch.',
          zh: '多了点一下确认的动作，但比吓人一跳的突兀镜头要稳妥得多。',
        },
      },
      {
        title: { en: 'Surfacing Saved Model Management Out of Nested Upload Menus', zh: '重构“管理已有模型”入口以修复 50% 成功率断层' },
        detail: {
          en: 'While Task 1 (creating a new model) completed smoothly, Task 2 dropped to 50% (2/4 testers, 5 errors in 2 minutes) because saved scans sat buried.',
          zh: '分任务测试暴露出新建模型顺畅，但一到切换或修改旧模型成功率跌至 50%（2/4 人完成），必须直接提至主层级并去拥挤化。',
        },
        tradeoff: {
          en: 'Separates Upload Guides, Saved Models, and AI Sliders onto dedicated views instead of stuffing one compact screen.',
          zh: '拆开了上传指南与模型列表，页数稍增但每页都干干净净不拥挤。',
        },
      },
      {
        title: { en: 'WCAG AAA Cool Periwinkle Hierarchy & Inter Font System (H4)', zh: '用低干扰 WCAG AAA 冷灰蓝体系与 Inter 统一规范' },
        detail: {
          en: 'Harmonized conflicting icon scales and swapped bright distraction tones for a restrained 60/30/10 cool grey-blue palette tested for AAA contrast.',
          zh: '修复早期字体图标大小混用的问题（H4），改用 60/30/10 冷灰蓝方案通过 WCAG AAA 可读检测且不抢衣服原色。',
        },
        tradeoff: {
          en: 'Subtle muted store controls prioritize garment visual fidelity over loud e-commerce badges.',
          zh: '控件视觉降噪，把页面视觉重心留给服装图片本身。',
        },
      },
    ],
    reflection: {
      takeaway: {
        en: 'Tracking separate task metrics uncovered what an overall SUS (71.9) almost hid: creating a first model succeeded smoothly, yet finding and managing saved models fell to 50% (2/4 testers) with 5 errors and explicit user frustration (“ok, I give up”). Standardizing fonts (H4) and adding upload loading/success states (H9) proved just as critical as AR visuals.',
        zh: '分任务统计成功率把均分掩盖的坑彻底照了出来：Task 1 拍照建模型大家都能顺利点完，一测到 Task 2 管理旧模型就卡死一半人；这也让我明白把隐私提示前置、规范化字号图标、补上看似不起眼的 Loading 和上传成功提示，其实往往比炫酷的 AR 概念更影响真实使用感。',
      },
      differently: {
        en: 'Testing involved four participants using static Figma frames where dynamic fabric fit cannot be physically tried on. Future work would validate slider tuning across varied body shapes and evaluate real camera capture accuracy outdoors vs. bedroom lighting.',
        zh: '这轮出声思考只测了 4 个人，而且服装上身贴合度只能在静态原型里靠示例图模拟；如果有机会继续落到真机，会想实测不同光线房间下正误拍照引导的有效性，以及更多身材用户的参数微调精准度。',
      },
    },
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
          zh: 'Task 2 成功率跌至 50%，显著低于其余核心任务，且身形剪影缺文字标签。',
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
    slug: 'parkio',
    order: '05',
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
    heroImage: '/images/projects/parkio/cover-devices.webp',
    heroAlt: 'PARKIO multi-device cover showcasing iPhone mobile hub and Landscape iPad 3D vehicle welcome screen',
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
    hmw: {
      en: 'Drivers in Australian cities lose time and get fined over confusing signage, while NSW prohibits L/P drivers from using phones while driving. How can Phone, Landscape iPad, and CarPlay share parking tasks legally?',
      zh: '澳洲城市驾驶者面对稀缺车位与复杂路牌常常罚单频出，而新州又严禁 L/P 牌司机行车中触碰手机。如何让手机、横屏 iPad 与 CarPlay 合理分工来解决全程找位难题？',
    },
    approach: {
      en: 'Benchmarked Easypark, Parkopedia, and Waze alongside Australian CBD stats ($34.42/day, ~12.2 spots per 100 workers), scored 3 concepts via Decision Matrix (Smart Parking App won 54 pts vs. 50 AR, 40 Share), and ran 6 interviews, 2 think-alouds, and 7 SUS evaluations across V1–V3 prototypes.',
      zh: '对比了澳洲主流应用 Easypark、Parkopedia 与 Waze 的优短板，结合悉尼 CBD 数据（约每 100 位上班族仅 12.2 个车位），通过决策矩阵以 54 分确立多端智能停车方向。全组协作经过 6 轮专家访谈、2 次出声思考及 7 份 SUS 评估打磨至 V3，期间我主要负责 Task 2 横屏 iPad 架构与流程演进。',
    },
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
    painBridges: [
      {
        userSays: { en: '“In NSW, Learner/Provisional drivers can’t legally touch phones on the road, yet scaled portrait tablets looked cramped.”', zh: '“新州交规禁止 L/P 牌驾驶看手机，但早期只是把竖屏手机页面直接放大塞进 iPad，底下导航栏极大且完全没利用横屏视野。”' },
        response: { en: 'Delegated lookup to pre-drive phone, CarPlay for legal turn navigation, and rebuilt Task 2 into a 1194×834 Landscape iPad interface.', zh: '分工为手机端出发前规划、CarPlay 行车指路与副驾 iPad 操作；我把原本拉伸的平板布局全面重构为适配车载横屏左导航+双栏预览的系统。' },
      },
      {
        userSays: { en: '“Tutor feedback noted our landing car-size bubble selection looked abstract and confusing despite seeming clever internally.”', zh: '“Studio 上老师看后反馈：车型尺寸选择页面的气泡图虽然有趣，但太抽象，第一眼看不懂跟找车位的关联。”' },
        response: { en: 'Disabled the bubble size screen completely and kept straightforward vehicle-type cards with images.', zh: '虽然团队原本也觉得气泡设计很有创意，但为了主题清楚，还是果断听取意见删去气泡页、只保留直观的实车卡片。' },
      },
      {
        userSays: { en: '“Drivers needed glanceable live feedback, intuitive range sliders instead of typed boxes, and no accidental timer stops.”', zh: '“停车筛选页手动输价格框太繁琐，行车中也担心手滑误按提前终止正在计费的车位。”' },
        response: { en: 'Added interactive price sliders, larger turn/distance hints, and a Slide-to-End bar paired with live liquid countdown graphics.', zh: '改为拖动价格滑块与快捷筛选项、放大导航转向提示，并加入液位上涨式计时环与滑动防误触结束控件。' },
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
    decisions: [
      {
        title: { en: 'Rebuilding iPad Task 2 Into Landscape Multi-Pane Architecture', zh: '放弃简单竖屏拉伸，重构 Task 2 横屏 iPad 分栏排版' },
        detail: {
          en: 'In Task 2 we originally hadn’t tested on physical iPads, resulting in oversized bottom bars scaled straight from mobile phones; switching to landscape improved map and bay readability.',
          zh: '初版没把平板真机视野考虑进去，直接把手机页面按比例放大导致底栏占地方又不稳定，改成横屏分栏后地图和时刻表清楚多了。',
        },
        tradeoff: {
          en: 'Needed separate tablet-specific frames synced manually whenever teammates updated mobile V3 screens.',
          zh: '队友更新手机端 V3 风格后，平板端也得同步重做一遍适配组件，工作量加倍但车载体验自然很多。',
        },
      },
      {
        title: { en: 'Dropping Abstract Vehicle-Size Bubbles Despite Team Preference', zh: '采纳导师建议，放弃组内喜爱的抽象气泡选车页' },
        detail: {
          en: 'Studio tutors pointed out that playful size bubbles didn’t clarify parking flows to first-time users.',
          zh: 'V1 评估里发现看似新颖的气泡其实增加了理解门槛，果断回归带车型示意图的清晰卡片按钮。',
        },
        tradeoff: {
          en: 'Traded quirky decorative visual novelty for immediate clarity on onboarding.',
          zh: '牺牲了初看比较特别的视觉小创意，保证新用户上手毫不犹豫。',
        },
      },
      {
        title: { en: 'Replacing “Welcome Back, Jack” & Adding Slide-to-End', zh: '去掉“Welcome Back, Jack”人名并加防误结束滑条' },
        detail: {
          en: 'HE & evaluation caught privacy unease from unsolicited personal names and accidental click risks during ongoing parking sessions.',
          zh: '根据专家走查反馈把开屏突兀的人名问候改回中性提示，车辆选定归入个人中心，并用滑条确认取代高风险单点结束。',
        },
        tradeoff: {
          en: 'Slightly slower exit gesture on active parking counters in exchange for clear confirmation.',
          zh: '多出一步滑动动作以防止不小心中止计时造成罚单或损失。',
        },
      },
    ],
    reflection: {
      takeaway: {
        en: 'Promoting open communication across our group let diverse ideas flow cleanly while keeping decisions grounded—whether choosing Smart Parking via our 54-pt Decision Matrix or calmly dropping playful car-size bubbles after studio critiques. Rebuilding the iPad frames horizontally also showed me how physical mounting orientation changes UI structure completely.',
        zh: '正如我们在最终汇报反思里总结的：组内开放沟通确实激发了不少点子（如决策矩阵和跨三端设想），但也逼着我们学会对齐用户需求——哪怕是大家挺有感情的气泡车型页，只要老师和评估反馈说影响理解就果断删掉。主导横屏 iPad 端改版时，我也真切体会到设备物理横竖放法会彻底决定导航栏到底该放哪。',
      },
      differently: {
        en: 'Two clear limitations we noted in our report: rushed schedules compressed parts of research/exploration, and Task 2 originally missed physical in-device iPad testing before refactoring horizontally. Next, I would run live in-car tests with iPad + CarPlay running simultaneously rather than inspecting isolated prototype panes.',
        zh: '我们在报告里也坦白写到两个遗憾：一是部分环节进度比较赶，压缩了多方案深挖空间；二是 Task 2 当初没能第一时间拿到 iPad 实体机上做情景实测。如果重来，我想直接在真车驾驶舱环境里把 iPad 和 CarPlay 连起来做一轮连贯性验证。',
      },
    },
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
        src: '/images/projects/parkio/ipad-onboarding.webp',
        caption: {
          en: 'iPad Landscape Onboarding — Six-screen horizontal sign-up, vehicle selection, payment & home flow',
          zh: '横屏 iPad 引导与主页流 — 注册、车型选择、支付绑定与首页车场检索六步串联',
        },
        span: 'wide',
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
    slug: 'campus-fire-vr',
    order: '06',
    featured: true,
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
    heroImage: '/images/projects/campus-fire-vr/cover-screens.webp',
    heroAlt: 'Campus Fire VR dual-device mockup showcasing Unity classroom emergency landline prompt on iMac and fire simulation on MacBook',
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
    hmw: {
      en: 'Surveyed students claimed confidence in fire safety, yet ~64% didn’t know best campus escape routes and over half couldn’t judge fire scale or origin. How can a Unity + SteamVR experience prepare them practically?',
      zh: '调查中大多大学生以为自己熟知消防守则，可约 64% 不了解校内最佳逃生通道、过半不会判断火势与方位。如何借助 Unity + SteamVR 让学生真正安全上手演练而非空背条文？',
    },
    approach: {
      en: 'Interviewed campus students uncovering the “knowledge vs. action gap,” referenced existing children’s VR fire research (e.g. UniSA’s bushfire sim), drafted branching storyboards and two target personas (17–25), ran “Body Morphing” walkthroughs across Bad/Normal/Happy endings, and coded the prototype in Unity + SteamVR.',
      zh: '先围绕 17–25 岁大学生做了认知问卷揭露“以为懂其实不会用”的断层，参考现有科研教学游戏框架划分出“学习区 + 实战区”双模块，通过涵盖失败/超时/成功多结局的“Body Morphing”角色走查优化流程，最终在 Unity + SteamVR 中完成粒子烟火效果与程序打包。',
    },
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
    painBridges: [
      {
        userSays: { en: '“Entering Level 1 without knowing basics makes users fumble, mess up, and hurt confidence.”', zh: '“如果一进关卡什么操作提示都不给，直接放到大火里限时逃生，大家只会手忙脚乱盲目失分，挫败感很强。”' },
        response: { en: 'Turned the opening path into an untimed Study Model covering fire science, routes, and extinguisher practice before timed stages.', zh: '把前序设为无时间限制的科普学习模式（视频+图解+器材小测），学会操作湿毛巾与灭火器后再放进限时逃生关。' },
      },
      {
        userSays: { en: '“Walkthroughs exposed harsh scene cuts, missing reaction time before prompts, and intrusive audio buttons.”', zh: '“演练走查时发现：介绍刚一结束就立刻出选项来不及反应，画面强光切太快也刺眼，音乐还只有粗糙的开关。”' },
        response: { en: 'Added a “3…2…1, start!” reaction countdown, transition gradients for visual comfort, volume sliders, and toggleable tip buttons.', zh: '加上了“3、2、1 开始！”缓冲倒计时、柔和的场景过渡渐变护眼效果、音量滑动调节以及可开关的辅助提示钮。' },
      },
      {
        userSays: { en: '“Known Unity Bug: moving too quickly pushed avatar collision boxes open, clipping through walls and skipping fire cue triggers.”', zh: '“实机调试已知 Bug：Unity 里跑得太快时会直接挤开人物碰撞盒穿墙，甚至越过危险区致使警报触发失灵。”' },
        response: { en: 'Adjusted character collider sizing and capped locomotion movement speed inside Unity physics.', zh: '重新调优了主角碰撞体的包容框大小并限制最高行进速度，确保每条危险提示区都能稳妥触发。' },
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
    decisions: [
      {
        title: { en: 'Science-Based Knowledge Tool Over Competitive Puzzle Stress', zh: '可开关提示钮：明确教育科普定位而非硬核解谜竞赛' },
        detail: {
          en: 'During Iteration 3 and walkthroughs I kept reminding myself: “after all, this is not a competitive puzzle game, but a science-based knowledge game.” So tips stay toggleable and reviewable across multiple endings.',
          zh: '做第三轮迭代时专门加上可随时打开/关闭的思路提示，强调“这本质上是科学逃生科普训练，而不是拿来刁难人的竞赛解谜游戏”。',
        },
        tradeoff: {
          en: 'Letting users toggle hints slightly lowers blind difficulty so students learn real safety actions clearly.',
          zh: '降低了一点盲猜的刺激难度，保证大家每次练完确实记住了湿毛巾、灭火器和路线判断。',
        },
      },
      {
        title: { en: 'Integrating Everyday Classroom Objects & Route Costs', zh: '借用身边寻常物件与微时间代价选项' },
        detail: {
          en: 'Used familiar items (cups of water, clothes to make wet cloths, extinguishers) and paired choices with brief time hints (“-10s”) to preserve urgency.',
          zh: '尽量用桌上的水杯和衣服沾水当湿毛巾这类日常物品增强代入感，并用“-10s”标注不同选择的时间代价。',
        },
        tradeoff: {
          en: 'Guided item interactions simplify physics grabs vs. full open-world manipulation on student headsets.',
          zh: '比完全无约束的物理抓取做了适度简化，避免刚戴 VR 头显时因为抓不起道具卡关。',
        },
      },
      {
        title: { en: 'Avatar Speed Limit & Collision Box Tuning in Unity', zh: '在 Unity 里限制行进速度并重建人物碰撞箱' },
        detail: {
          en: 'High-speed locomotion broke collision detection at doors and danger zone triggers in A2 builds.',
          zh: '宁愿适当限制跑动速度并收紧碰撞框边界，解决高速穿墙并跳过火场警报区域的实机问题。',
        },
        tradeoff: {
          en: 'Prevents unrealistic sprinting across Unity scenes so proximity triggers fire consistently.',
          zh: '不能在游戏里无限加速狂奔，换取墙体阻挡和事件弹窗稳定工作。',
        },
      },
    ],
    reflection: {
      takeaway: {
        en: 'Testing three outcome scripts through body morphing (fail, timeout, and successful escape) caught problems static sketches missed—like adding a “3…2…1” buffer before sudden selections, gradient scene transitions for eye comfort, and debugging real Unity collider physics where moving too quickly slipped straight through classroom walls and skipped danger warnings.',
        zh: '当初靠模拟“失败结局、超时与顺利逃生”三种剧本一步步走查时，顺手捉出了一堆画图阶段压根想不到的细节：比如开场没缓冲会措手不及（加了 3-2-1）、硬切画面刺眼（补上渐变护眼），以及实机打包时跑太快把碰撞箱顶开导致穿墙跳警报的真 Bug。',
      },
      differently: {
        en: 'As outlined in my A2 Future Work plan, I still want to enforce strict timekeeping across every escape task to match actual fire urgency, expand beyond classroom sets into academic buildings, labs, and libraries, build post-run assessment feedback with firefighters, and port accessible versions to mobile phones and tablets so students can practice anywhere without a VR headset.',
        zh: '按我在 3009 终稿 Future Work 里写明的下一步设想：我还想把每一步逃生的计时压迫感做得更严格贴近真火场，把单一教室拓展到整个教学楼、实验室和图书馆；结束时希望能对照消防员专业意见给出步骤评分复盘，并顺便考虑移植一版到手机或平板上，让没 VR 设备的同学也能练。',
      },
    },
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
  }
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
