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
  exhibition?: ExhibitionInfo;
  videoUrl?: string;
  videoPoster?: string;
  insights: { title: BiText; detail: BiText }[];
  artisticVoices?: ArtisticVoice[];
  features: { title: BiText; detail: BiText }[];
  showcase: GalleryItem[];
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
    tools: ['Figma', 'Think-Aloud Testing', 'SUS Scale', 'Decision Matrix'],
    problem: {
      en: 'Sudden transitions into single motherhood—facing 1.2M+ Australian single-parent families where 79.8% are single mothers and housing stress reaches 22% vs. 6.9% in two-parent homes—create acute financial stress and time poverty. Existing finance tools overwhelm newcomers with dense percentages and demand bank statements without explaining privacy boundaries.',
      zh: '突如其来的单亲身份转变带来了巨大经济与时间压力（澳洲单亲家庭中约 79.8% 为单亲妈妈，住房压力达双亲家庭的近三倍）。现有理财软件往往充斥繁复百分比图表，且在未解释安全机制前直接索取银行流水。',
    },
    metrics: [
      { value: 'Grad Show', label: { en: '2025 ADP Exhibition ("New Ground")', zh: '入选 2025 ADP "New Ground" 毕业展' } },
      { value: '10 Users', label: { en: 'Think-Aloud & SUS Baseline (61.25)', zh: '出声思考测试与 SUS 基线 (61.25)' } },
      { value: '79.8%', label: { en: 'ABS Single-Parent Share Headed by Mothers', zh: '澳洲统计局单亲家庭中女性占比' } },
    ],
    figmaUrl:
      'https://www.figma.com/proto/EQpfY7KowL6Ldi8EEs1kQd/DECO3200-Prototype?node-id=5789-10684&t=vQRR7LQoiZdARVjx-1&scaling=min-zoom&content-scaling=fixed&page-id=5789%3A2960&starting-point-node-id=5789%3A10784&show-proto-sidebar=1',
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
        en: 'Mumate is a financial planning app designed for single mothers during solo-parenting transition, featuring Budget Analysis, Reflection Report, and Goals with child profiles, bill reminders, and privacy-first support.',
        zh: 'Mumate 在毕业展中完整呈现：围绕预算分析（Budget Analysis）、月度复盘报告（Reflection Report）、储蓄目标（Goals）与子女档案构建低压力体验，并突出隐私保护与情感关怀。',
      },
      team: 'Mabel Chi · Hellen Hu · Mia Wang · Kevin Huang · Daisy Ding',
      url: 'https://2025.adpgradshow.com/project/R_9wt5k53mtSbPIWx',
    },
    videoUrl: '/videos/mumate-promo.mp4',
    videoPoster: '/images/projects/mumate/poster-3.webp',
    insights: [
      {
        title: { en: 'Time Poverty Demands Simplicity', zh: '时间匮乏要求极简结构' },
        detail: {
          en: 'Our target persona (Kathryn, 27, Store Assistant, $2,700/mo raising two children) needs overdue-bill clarity, not multi-layered spreadsheets.',
          zh: '核心画像（27 岁店员、独抚两孩、月入 $2,700）最迫切的是避免账单逾期与稳定住房，无法负担复杂报表。',
        },
      },
      {
        title: { en: 'Blind Bank Requests Break Trust', zh: '无解释索取流水引发戒备' },
        detail: {
          en: 'Testers hesitated when onboarding asked for bank statements without upfront encryption context or "Why We Ask" explanations.',
          zh: '用户在注册引导阶段被要求关联银行流水时，因缺少数据用途与隐私保障说明而犹豫放弃。',
        },
      },
      {
        title: { en: 'Concrete Dollars Beat Mental Math', zh: '具体金额优于抽象百分比' },
        detail: {
          en: 'Think-aloud sessions (n=10; SUS 61.25) revealed abstract "60% used" gauges fatigued tired parents compared to exact remaining dollar anchors.',
          zh: '10 位用户的测试显示，直接展示剩余可用具体金额（而非抽象百分比进度）能显著减轻疲惫时的心算开销。',
        },
      },
    ],
    features: [
      {
        title: { en: 'Budget Overview & Child Profiles', zh: '家庭预算概览与子女专项档案' },
        detail: {
          en: 'Tracks Total Available income alongside upcoming bill alerts and separate child-expense bars (tuition, daily essentials) on one calm Home screen.',
          zh: '将总可用余额、待缴账单提醒与孩子教育/日常专项开销条整合于首屏，一目了然。',
        },
      },
      {
        title: { en: 'Goals & Reflection Report', zh: '阶梯储蓄目标与温和月度复盘' },
        detail: {
          en: 'Separates emergency savings from long-term education goals, pairing monthly summaries with supportive progress cues instead of punitive red alerts.',
          zh: '区分应急基金与长期学费计划，以正向鼓励的月度总结报告替代焦虑感提示。',
        },
      },
      {
        title: { en: '"Why Bank Statement" & Privacy Control', zh: '“为何需要银行流水”前置隐私引导' },
        detail: {
          en: 'Independently designed transparent onboarding explainers and profile-level privacy controls clarifying encrypted handling before upload.',
          zh: '独立负责的隐私说明页与数据授权解释，在用户上传信息前明确界定可控权限。',
        },
      },
    ],
    showcase: [
      {
        src: '/images/projects/mumate/poster-1.webp',
        caption: {
          en: 'Exhibition Poster 1 — Problem framing, ABS family statistics, and Target Persona Kathryn Darcy',
          zh: '毕业展海报 1 — ABS 统计背景与核心用户画像 Kathryn Darcy',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/mumate/poster-2.webp',
        caption: {
          en: 'Exhibition Poster 2 — Complete UI architecture and mobile system screens',
          zh: '毕业展海报 2 — 完整交互流与系统界面概览',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/mumate/screen-home.webp',
        caption: {
          en: 'Home — Family budget overview, upcoming water bill alert & child profiles',
          zh: '首页仪表盘 — 可用预算、待办账单与子女开支概览',
        },
      },
      {
        src: '/images/projects/mumate/screen-analysis.webp',
        caption: {
          en: 'Budget Analysis — Dollar-anchored category spending breakdown',
          zh: '收支分析 — 基于实际金额的分类预算统计',
        },
      },
      {
        src: '/images/projects/mumate/screen-goal.webp',
        caption: {
          en: 'Goals — Emergency buffer and children’s tuition progress tracking',
          zh: '储蓄目标 — 应急储蓄与子女教育金进度追踪',
        },
      },
      {
        src: '/images/projects/mumate/screen-report.webp',
        caption: {
          en: 'Reflection Report — Encouraging monthly review ("You’ve completed 80% of your tuition goal")',
          zh: '月度复盘 — 温和正向的储蓄进度反馈总结',
        },
      },
      {
        src: '/images/projects/mumate/screen-why-bank-statement.webp',
        caption: {
          en: 'Transparent Consent — Dedicated "Why Bank Statement" explanation prior to upload',
          zh: '透明引导 — 上传银行流水前的安全用途解释页',
        },
      },
      {
        src: '/images/projects/mumate/screen-privacy.webp',
        caption: {
          en: 'Privacy Controls — Granular user permissions accessible in Profile settings',
          zh: '隐私控制 — 个人设置内随时管理的数据权限中心',
        },
      },
    ],
    iterations: [
      {
        label: { en: '01 · Pruning Overloaded Mid-Fi Modules', zh: '01 · 精简中保真测试中暴露的冗余模块' },
        problem: {
          en: 'Mid-fi testing (n=10) returned a 61.25 SUS score because extra peer bulk-buy hubs and multi-screen sub-menus distracted users during bill tasks.',
          zh: '中保真原型测试（n=10，SUS 61.25）发现“拼团购买”等边缘功能干扰了核心记账任务。',
        },
        solution: {
          en: 'Used testing evidence to cut redundant modules and reorganize navigation around Home, Analysis, Goal, and Profile.',
          zh: '以实测证据推动团队精简功能，将导航收拢至 Home、Analysis、Goal 与 Profile 四大入口。',
        },
      },
      {
        label: { en: '02 · Declined Community Access → Consent UX', zh: '02 · 由隐私边界反思衍生出的前置授权页' },
        problem: {
          en: 'When a private single-mothers group declined researcher access early on, we recognized how sensitive financial and parenting vulnerability feels online.',
          zh: '调研初期私密单亲妈妈社群婉拒入群观察，使我深刻意识到敏感人群对数据窥探的顾虑。',
        },
        solution: {
          en: 'Translated that ethical boundary into explicit "Why Bank Statement" onboarding and non-judgmental tone across all screens.',
          zh: '尊重这一伦理边界，在产品首轮引导中专门补全透明知情同意流程与克制温和文案。',
        },
      },
    ],
    processGallery: [
      {
        src: '/images/projects/mumate/screen-child-profile.webp',
        caption: {
          en: 'Child Profile Setup — Structured per-child budgeting granularity tested in high-fi',
          zh: '子女档案子流程 — 按孩子分别核算学费与看护开销的细分界面',
        },
      },
      {
        src: '/images/projects/mumate/screen-privacy.webp',
        caption: {
          en: 'Data Governance Screen — Designed to resolve onboarding hesitation uncovered in user tests',
          zh: '隐私规则界面 — 针对测试中用户的授权顾虑专门增设的解释规范',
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
        beforeImg: '/images/projects/cleanzone/wireframes-a1.webp',
        afterImg: '/images/projects/cleanzone/before-after-architecture.webp',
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
          en: 'A1 Hand-Drawn Wireframes — Early PPD/PMV comfort explorations before role pivot',
          zh: 'A1 手绘草图 — 初期以环境舒适指数 PPD/PMV 为核心的可视化构思',
        },
      },
      {
        src: '/images/projects/cleanzone/before-after-architecture.webp',
        caption: {
          en: 'A1 → A2 Full Refactor Map — Documenting modal scroll, pie-chart removal & horizontal grid shift',
          zh: 'A1 → A2 全量重构对比图 — 记录删去冗余模块、横向改版与投诉计数改动的完整依据',
        },
        span: 'wide',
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
        beforeImg: '/images/projects/parkio/ipad-landscape-pivot.webp',
        afterImg: '/images/projects/parkio/ipad-booking.webp',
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
        beforeImg: '/images/projects/parkio/v1-v2-home.webp',
        afterImg: '/images/projects/parkio/v3-navbar.webp',
      },
    ],
    processGallery: [
      {
        src: '/images/projects/parkio/ipad-landscape-pivot.webp',
        caption: {
          en: 'iPad Pivot Evidence — Transitioning portrait Task 2 frames into landscape spatial architecture',
          zh: 'iPad 横屏改版对比 — 从初期竖屏适配转为横向多栏结构',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/parkio/v1-v2-home.webp',
        caption: {
          en: 'V1 → V2 Home Comparison — Resolving visual clutter caught in expert heuristic reviews',
          zh: '首页 V1 至 V2 迭代 — 根据启发式评估精简多余浮动元素',
        },
      },
      {
        src: '/images/projects/parkio/v3-navbar.webp',
        caption: {
          en: 'V3 Navbar & Payment Polish — Dynamic active indicator states and error-checked card spacing',
          zh: 'V3 导航动效与支付校验 — 新增状态指示与银行卡号分段格式',
        },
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
      en: 'Turning campus pop-up probes and participant emotional metaphors into an emotionally safe co-caring system.',
      zh: '从 25 人校园快闪共鸣墙与情绪隐喻绘画出发，构建不设标签、非监视型的温和关怀概念。',
    },
    category: {
      en: 'Participatory Co-Design · Health & Care',
      zh: '参与式共创 · 情绪关怀设计',
    },
    year: '2025',
    heroImage: '/images/projects/moonphase/cover-art.webp',
    heroAlt: 'Poetic cool-toned watercolor artwork of lunar crescent phases over serene porcelain horizons',
    role: {
      en: 'Lead Workshop Facilitator (Facilitator A) & Co-Designer',
      zh: '工作坊主引导师（Facilitator A）与联合设计',
    },
    timeline: 'Mar – Jun 2025',
    deliverables: {
      en: 'Campus Pop-Up Probe, 2 Co-Design Workshops, LUNE Concept Modules',
      zh: '校园快闪共鸣装置、两场共创工作坊、LUNE 概念模块',
    },
    tools: ['Metaphor Drawing', 'Word-Card Probes', 'Reflexive Thematic Analysis', 'Ethics Assessment'],
    problem: {
      en: 'Premenstrual Dysphoric Disorder (PMDD) affects roughly 5–8% (~1 in 11) of people who menstruate with severe mood episodes, yet mainstream period trackers reduce lived distress to clinical symptoms or dismiss users as "overreacting"—leaving sufferers saying "No one believed me."',
      zh: '经前烦躁障碍（PMDD）影响约 5–8% 的月经周期群体，带来剧烈情绪波动与孤立感，然而常见经期软件仅冷冰冰地追踪生理指标，甚至让患者反复经历“没有人相信我”的无助困境。',
    },
    metrics: [
      { value: '25 Visitors', label: { en: 'Campus Pop-Up Wall (20 Notes · 10 Interviews)', zh: '校园快闪墙（20 条便签·8 幅画·10 次访谈）' } },
      { value: '2 Workshops', label: { en: '7 Co-Designers (Lived PMDD & Caregivers)', zh: '两场共创工坊（患者与亲友照护者）' } },
      { value: '4 Vetoes', label: { en: 'Participant "Unwanted Feature" Red Lines', zh: '由参与者亲口划定 4 项“拒绝功能”底线' } },
    ],
    insights: [
      {
        title: { en: '"Heard, Not Fixed"', zh: '“我想被听见，而不是被立刻治好”' },
        detail: {
          en: 'Participants wanted quiet presence from caregivers ("I left food outside, no need to reply") rather than unsolicited clinical advice.',
          zh: '共创者期待亲友在敏感期发出“饭放在门外，不用回复”式轻柔陪伴信号，而非急切讲道理。',
        },
      },
      {
        title: { en: 'No Pink Stereotypes or Pathologizing Labels', zh: '拒绝粉色甜美刻板印象与“病患”标签' },
        detail: {
          en: 'Co-designers rejected pink floral themes and words like "patient" or "disorder", wanting calm neutral tones instead of stigma.',
          zh: '工作坊成员明确否决粉色花卉风格和“病人/障碍”字眼，因为刻意特殊对待本身就是偏见。',
        },
      },
      {
        title: { en: 'Strict Veto on Passive Surveillance', zh: '坚决否决后台无感监测与强制打卡' },
        detail: {
          en: 'Co-designers vetoed background typing-speed emotion sensing because feeling watched triggers panic; every check-in must be opt-in.',
          zh: '后台追踪打字速度或自动发送警报会加剧失控惊恐，所有记录与 AI 对话都必须完全自主触发。',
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
          en: 'Workshop Metaphor · Unstoppable emotional roller coaster leading to LUNE’s Mood Calendar',
          zh: '工作坊情绪隐喻画 · 像刹车失灵的过山车，直接催生了温柔的周期预判日历',
        },
        img: '/images/projects/moonphase/metaphor-rollercoaster.webp',
      },
      {
        quote: {
          en: '“I don’t want to be labeled—being treated differently is itself a form of bias for those with PMDD.”',
          zh: '“我不想被贴上特殊标签——有时看似特殊的照料，本身就是一种带着距离感的偏见。”',
        },
        context: {
          en: 'Workshop Metaphor · Hedgehog curled inside a maze, pushing loved ones away out of fear of hurting them',
          zh: '工作坊情绪隐喻画 · 躲在迷宫里的刺猬：竖起浑身尖刺，其实只是害怕伤害身边的亲人',
        },
        img: '/images/projects/moonphase/metaphor-hedgehog.webp',
      },
    ],
    features: [
      {
        title: { en: 'Mood Calendar & Pattern Awareness', zh: '情绪周期日历（Emotion Journal）' },
        detail: {
          en: 'Simple UP / So-so / Down day logging helps sufferers anticipate monthly emotional dips ahead of time without clinical anxiety.',
          zh: '以轻松的 Up / So-so / Down 表情记录每日状态，结合月度视图提前感知波动节律，减轻突袭感。',
        },
      },
      {
        title: { en: 'Co-Caring Community ("How I Flow")', zh: '温柔共创互助社区（How I Flow）' },
        detail: {
          en: 'Peers share lived soothing practices—like soothing recipes, painting, or music—paired with foundational AI warmth and community resonance.',
          zh: '汇集亲历者验证过的饮食、画画或听歌减压小妙招，在不被评判的同伴故事中获得真实共鸣。',
        },
      },
      {
        title: { en: 'Opt-In AI Venting & Night Simplified Mode', zh: '非监视型 AI 倾诉空间与夜间低耗能模式' },
        detail: {
          en: 'My individual ethical redesign replaced gamified badge-sharing pressures with real-world human boundary cards, non-stereotypical tones, and post-9 PM low-stimulus release.',
          zh: '针对工坊与伦理审视，我取消“分享换徽章”等社交压力机制，改以夜间无负担倾诉与现实沟通边界卡。',
        },
      },
    ],
    showcase: [
      {
        src: '/images/projects/moonphase/popup-poster.webp',
        caption: {
          en: 'Campus Pop-Up Synthesis — "Unspoken, Unseen" Wilkinson Building exhibition (n=25)',
          zh: '校园快闪共鸣展汇总海报 — Wilkinson 大楼展位共收集 25 位参与者留言与手绘',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/moonphase/lune-feature-4.webp',
        caption: {
          en: 'LUNE Interface — Opt-in non-judgmental AI companion paired with real-world care links',
          zh: 'LUNE 概念模块 — 无评判树洞倾诉与现实陪伴资源引导',
        },
      },
      {
        src: '/images/projects/moonphase/lune-feature-5.webp',
        caption: {
          en: 'LUNE Night Mode — Low-energy anonymous thought release after 9 PM with zero streaks',
          zh: 'LUNE 夜间低耗模式 — 晚 9 点后切换极简安抚界面，无连续打卡压迫',
        },
      },
    ],
    iterations: [
      {
        label: { en: '01 · Workshop 1 Divergence → Workshop 2 Boundary Vetoing', zh: '01 · 由首轮发散隐喻转向第二轮底线共创' },
        problem: {
          en: 'Workshop 1 surfaced vivid emotional metaphors, yet open conversation let vocal speakers dominate without ranking actionable boundaries.',
          zh: '第一场工坊挖掘了深刻情绪隐喻，但自由讨论尚难收敛成明确软件优先级与禁忌线。',
        },
        solution: {
          en: 'Co-designed Workshop 2 with dedicated support facilitators, 8-feature point ranking (AI Companion & Calendar tied at 16 pts), and an Unwanted Features veto round.',
          zh: '第二场引入双引导护航机制、点投矩阵（AI 倾诉与日历均获最高 16 分）以及“不想要的功能”一票否决环节。',
        },
      },
      {
        label: { en: '02 · Ethical Critique of Gamified Sharing Badges', zh: '02 · 伦理复盘修正“外部转发集赞”机制' },
        problem: {
          en: 'An early team concept rewarded sharing posts externally for bonus badges, conflicting with participants’ deep fear of public stigma.',
          zh: '早期共创构想曾提及“对外转发帖子赚取徽章奖励”，但与参与者“不愿在现实中被贴标签”的顾虑相左。',
        },
        solution: {
          en: 'In individual ethical refinement, removed public sharing pressures, added low-stimulus visual toggles, and framed AI strictly as a bridge toward trusted humans.',
          zh: '在个人后续伦理重构中撤除了外部分享激励，强调用户自决与现实亲友温柔支持卡。',
        },
      },
    ],
    processGallery: [
      {
        src: '/images/projects/moonphase/ideation-workshop-flow.webp',
        caption: {
          en: 'Workshop 2 Facilitation Protocol — Six structured activities from mood sharing to boundary vetoing',
          zh: '工作坊 2 六步引导流 — 从安全破冰、痛点归类到否决高风险功能',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/moonphase/feature-ranking.webp',
        caption: {
          en: 'Participatory Feature Ranking — Score matrix identifying AI Companion & Mood Calendar priorities',
          zh: '参与式优先级计分表 — 共创成员对各项支持模块真实偏好权重统计',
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
      },
      {
        src: '/images/projects/fitrealm/wcag-golden-ratio.webp',
        caption: {
          en: '60/30/10 Color Specification — Validated WCAG AAA contrast ratios (7.19 / 7.21 / 16.02)',
          zh: '色彩比例与可读性校验 — 经 WCAG AAA 测试的冷色调参数方案',
        },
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
      en: 'Combining an untimed Unity Study Model with timed A/B-tested SteamVR campus escape scenarios.',
      zh: '结合免计时教学练习与经 A/B 实测的限时多结局逃生，在 Unity + SteamVR 中打磨安全判断。',
    },
    category: {
      en: 'Educational VR · Unity & SteamVR',
      zh: '教育虚拟现实 · Unity & SteamVR',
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
      en: 'Unity + SteamVR Build (Demo.exe), Survey Study (n=37), A/B Testing',
      zh: 'Unity + SteamVR 可执行程序（Demo.exe）、37 人问卷与 A/B 测试',
    },
    tools: ['Unity Engine', 'SteamVR / HTC Vive', 'Particle Physics', 'A/B Testing'],
    problem: {
      en: 'Surveying 37 university students revealed a dangerous confidence illusion: while 94.6% believed they knew self-protection steps and 70.3% claimed extinguisher familiarity, 54.1% could not judge fire size or location, ~64% did not know optimal campus escape routes, and 91.9% wanted practical simulation training.',
      zh: '面向 37 名高校学生的调研显示出危险的“虚假安全感”：尽管多数人熟知教科书条文，但 54.1% 不会判断火势大小与起火点、约 64% 不熟悉校园最佳逃生路径，高达 91.9% 期待交互式沉浸模拟训练。',
    },
    metrics: [
      { value: '91.9%', label: { en: 'Students Requesting Practical VR Training (n=37)', zh: '91.9% 受访大学生需要实践模拟训练' } },
      { value: '54.1%', label: { en: 'Lacked Skill Judging Fire Size & Origin', zh: '过半受访者难以准确判断火势与方位' } },
      { value: '2 Modes', label: { en: 'Untimed Study Model + Timed Rescue Ops', zh: '免计时学习单元 + 4 类校园火灾场景演练' } },
    ],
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
    showcase: [
      {
        src: '/images/projects/campus-fire-vr/cover-vr.webp',
        caption: {
          en: 'Campus Fire VR Overview — Spatial evacuation path arrows inside classroom simulation',
          zh: '项目空间概念图 — 教室环境中的三维指引路径与火情提示',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/campus-fire-vr/menu-360.webp',
        caption: {
          en: '360° Hub Menu — Challenge selection, language controls & audio/comfort settings',
          zh: '360° 虚拟大厅菜单 — 整合语言切换、挑战入口与舒适设置',
        },
      },
      {
        src: '/images/projects/campus-fire-vr/classroom-fire-360.webp',
        caption: {
          en: '360° Classroom Fire View — Live smoke particle cues, branching arrows & countdown',
          zh: '教室火情 360° 视图 — 烟雾氛围、路径分叉箭头与计时状态',
        },
      },
    ],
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
        beforeImg: '/images/projects/campus-fire-vr/storyboard-1.webp',
        afterImg: '/images/projects/campus-fire-vr/module-architecture.webp',
      },
      {
        label: { en: '02 · Plain Choices → Time & Place Scaffolds (A/B Tested)', zh: '02 · A/B 实测优化选择题的时间耗时与方位暗示' },
        problem: {
          en: 'Unguided multiple-choice prompts stalled players in early walkthroughs until the timer expired.',
          zh: '初期无提示纯文本选项令体验者迟疑过久导致任务超时失败。',
        },
        solution: {
          en: 'A/B testing validated adding (-10s) and spatial tags ("door near stairs (-5s)"), paired with Unity collider fixes.',
          zh: '对比测试确认时空代价提示标签有效提升反应效率，同时优化 Unity 碰撞检测解决高速穿墙问题。',
        },
        beforeImg: '/images/projects/campus-fire-vr/iterated-hud-sketch.webp',
        afterImg: '/images/projects/campus-fire-vr/ab-test-options.webp',
      },
    ],
    processGallery: [
      {
        src: '/images/projects/campus-fire-vr/module-architecture.webp',
        caption: {
          en: 'System Diagram — Untimed Study Model feeding four campus fire-rescue scenarios',
          zh: '功能架构图 — 学习模块衔接四类校园火灾演练路径',
        },
        span: 'wide',
      },
      {
        src: '/images/projects/campus-fire-vr/storyboard-1.webp',
        caption: {
          en: 'Initial Hand-Drawn Storyboard — Early classroom fire trigger and towel-prep branching',
          zh: '初期手绘分镜 1 — 教室起火触发与湿毛巾自保初始草图',
        },
      },
      {
        src: '/images/projects/campus-fire-vr/storyboard-2.webp',
        caption: {
          en: 'Study & Multi-Ending Feedback Storyboard — Post-run review of missed optimal actions',
          zh: '分镜 2 — 学习模块与多结局未选步骤复盘设计',
        },
      },
      {
        src: '/images/projects/campus-fire-vr/iterated-hud-sketch.webp',
        caption: {
          en: 'Iterated Settings & HUD Sketch — Added brightness slider, difficulty tiers & 3-2-1 buffer',
          zh: '迭代设置页与 HUD 草图 — 新增难度分级、亮度控制与 3 秒入场缓冲',
        },
      },
      {
        src: '/images/projects/campus-fire-vr/ab-test-options.webp',
        caption: {
          en: 'A/B Test Sketch Artifacts — Unguided choice prompt (left) vs. time/location trade-off cues (right)',
          zh: 'A/B 测试草图原稿 — 无线索选项（左）与含耗时/出口线索选项（右）',
        },
        span: 'wide',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
