export interface BiText {
  en: string;
  zh: string;
}

export const CV_DATA = {
  name: {
    en: 'Mengjiao (Mia) Wang',
    zh: '王梦娇 · Mengjiao (Mia) Wang',
  },
  tagline: {
    en: 'Interaction Designer · Product UX, Data Visualisation & Participatory Research',
    zh: '交互设计师 · 产品 UX、数据可视化与参与式研究',
  },
  location: {
    en: 'Sydney, Australia',
    zh: '澳大利亚 · 悉尼',
  },
  email: 'qw1ko.mua@gmail.com',
  github: 'https://github.com/Miaouo',
  education: [
    {
      school: {
        en: 'The University of Sydney, Australia',
        zh: '悉尼大学（The University of Sydney）',
      },
      degree: {
        en: 'Bachelor of Design (Interaction Design)',
        zh: '设计学学士（交互设计方向 / B.Des Interaction Design）',
      },
      period: 'Feb 2023 – Feb 2026',
      highlights: [
        {
          en: 'Overall WAM: 75.17 / 100 (Distinction) · Final-Year WAM: 86.00 / 100 (High Distinction)',
          zh: '总加权均分（Overall WAM）：75.17 / 100（Distinction）· 毕业学年均分：86.00 / 100（High Distinction）',
        },
        {
          en: 'Sustained upward trajectory across studio, research, and technical electives (Year 1 67.0 → Year 2 72.5 → Year 3 86.0 HD).',
          zh: '学业稳步提升：大一 67.0 → 大二 72.5 → 大三 86.0（一等荣誉水准），获毕业展参展入选资格。',
        },
        {
          en: 'Featured Capstone Project exhibited at the 2025 USyd ADP Annual Graduate Show ("New Ground", Carriageworks).',
          zh: '核心毕业设计项目入选 2025 悉尼大学 ADP 年度毕业生作品展（"New Ground" · Carriageworks）。',
        },
      ],
    },
  ],
  projects: [
    {
      title: {
        en: 'MuMate — Financial Companion for Single Mothers',
        zh: 'MuMate — 单亲妈妈转型期财务陪伴应用',
      },
      role: {
        en: 'Team of 5 · Interaction & Visual Designer (Profile & Privacy UX, Video) · ADP Grad Show 2025',
        zh: '5 人团队 · 交互与视觉设计师（个人页与隐私、宣传片）· 入选 2025 ADP 毕业展',
      },
      period: 'Aug – Nov 2025',
      bullets: [
        {
          en: 'Contributed to multi-source triangulation across ABS family statistics, academic literature, and online parent forums to anchor design on time poverty and housing pressure.',
          zh: '参与结合澳洲统计局（ABS）单亲家庭数据、文献研究及线上育儿社群定性三角验证，精准定位财务高压与时间匮乏场景。',
        },
        {
          en: 'Contributed to 10-peer usability testing and think-aloud sessions, helping consolidate fragmented flows into 4 main modules (Home, Analysis, Goals, Profile) plus Reflection.',
          zh: '参与 10 位同伴出声思考与可用性测试，协助团队精简冗余功能，聚焦首页、分析、目标与个人隐私四大模块。',
        },
        {
          en: 'Independently designed transparent "Why Bank Statement" onboarding explainers and profile privacy controls.',
          zh: '独立负责“为何需要银行流水”前置透明解释流程与个人隐私控制页面，有效缓解敏感数据导入焦躁感。',
        },
      ],
    },
    {
      title: {
        en: 'CleanZone Insight — Smart Sensor Scheduling Dashboard',
        zh: 'CleanZone Insight — 建筑环境传感器与清洁排班看板',
      },
      role: {
        en: 'Solo Designer & Front-End Developer',
        zh: '独立交互设计与前端开发',
      },
      period: 'Mar – Jun 2025',
      bullets: [
        {
          en: 'Aggregated 1 month of 5-minute CO₂, SPL, and Lux sensor logs across 4 office zones into a live D3.js & Chart.js scheduling web application.',
          zh: '处理 4 个办公区整月 5 分钟级 CO₂、声音与光照日志，独立使用 D3.js 与 Chart.js 开发浏览器端交互排班看板。',
        },
        {
          en: 'Tested with 10 role-play peers (8 cleaner, 2 manager roles), removing misleading complaint pie charts, pairing a manager landing page with the dashboard, and reviewing 11 AI-assisted dev steps.',
          zh: '邀请 10 位同伴进行角色扮演测试（8 位清洁员角色、2 位经理角色），移除了易误解的投诉饼图、拆分宣传落地页与排班看板入口，并复核了 11 处 AI 辅助开发与调优记录。',
        },
      ],
    },
    {
      title: {
        en: 'MoonPhase (LUNE) — Participatory Co-Design Concept for PMDD',
        zh: 'MoonPhase (LUNE) — 经前烦躁障碍协同关怀共创系统',
      },
      role: {
        en: 'Team of 4 · Workshop Co-Facilitator (Facilitator A) & v2.0 Ethical Designer',
        zh: '4 人团队 · 联合引导师（Facilitator A）与 2.0 伦理迭代',
      },
      period: 'Mar – Jun 2025',
      bullets: [
        {
          en: 'Co-ran a 25-visitor campus pop-up and co-facilitated two structured co-design workshops (n=7), handling opening framing, consent, emotional support, and Session 2 open sharing.',
          zh: '与团队共办 25 人次校园快闪展，并在两轮共创工坊（n=7）中担任 Facilitator A（负责开场引导、知情同意、情绪支持与第二场开放分享环节）。',
        },
        {
          en: 'Proposed and iterated MoonPhase v2.0 ethical refinements introducing anti-stigma personalization, AI overuse boundary prompts, and opt-in real-world connection tasks.',
          zh: '在后续伦理迭代（v2.0）中取消转发积分压力，增设 AI 对话健康边界提示与无标签个性化设定。',
        },
      ],
    },
    {
      title: {
        en: 'FitRealm — Privacy-Aware AR Virtual Try-On App',
        zh: 'FitRealm — 兼顾隐私授权的 AR 虚拟试衣应用',
      },
      role: {
        en: 'Individual Product Designer & Researcher',
        zh: '独立产品设计与可用性调研',
      },
      period: 'Aug – Nov 2024',
      bullets: [
        {
          en: 'Scoped e-commerce sizing frustration through n=33 surveys and 4 interviews; identified camera-privacy discomfort and saved-model discovery drops (n=4, SUS 71.9).',
          zh: '基于 33 份问卷与 4 位深访精准定位网购退货痛点，并通过出声思考测试排查相机突兀权限与既往模型入口卡点（SUS 71.9）。',
        },
        {
          en: 'Rebuilt core AR Studio screens in Figma with Auto Layout, WCAG AAA cool-toned variables, upfront consent modals, and clear upload photo guides.',
          zh: '基于 WCAG AAA 冷色调变量与 Auto Layout 规范重制核心原型，补全前置权限告知与正反拍照示范。',
        },
      ],
    },
    {
      title: {
        en: 'Emotional First Aid Kit — Bus Station Stress-Relief Installation',
        zh: 'Emotional First Aid Kit — 悉尼公交站候车减压交互装置',
      },
      role: {
        en: 'Team of 3 · UX Researcher, Physical Prototyper & Named Heuristic Evaluator',
        zh: '3 人团队 · 用户研究员、实体原型制作与启发式评估员',
      },
      period: 'Mar – Jun 2024',
      bullets: [
        {
          en: 'Conducted n=43 commuter survey, 9 interviews, and 3 diary studies, establishing waiting anxiety (90.7%) and smartphone fatigue (95.3%) as core friction.',
          zh: '完成 43 份候车问卷、9 位通勤访谈与 3 组日记研究，锁定候车焦虑（90.7%）与无意识刷手机（95.3%）痛点。',
        },
        {
          en: 'Built and tested a full-scale cardboard prototype in Week 10 studio testing (n=6, SUS 81.25 GOOD) and refined the Rhino 3D shelter into high-contrast amber #FFB400 and charcoal #22211F.',
          zh: '在第 10 周完成等比纸板实物现场测试（n=6，SUS 81.25 分），并将 Rhino 3D 模型优化为高对比度琥珀黄与炭黑导视方案。',
        },
      ],
    },
    {
      title: {
        en: 'PARKIO — Multi-Device Smart Parking Ecosystem (Mobile, iPad & CarPlay)',
        zh: 'PARKIO — 跨端智能停车体验系统（Mobile / iPad / CarPlay）',
      },
      role: {
        en: 'Team of 3 · iPad Interaction & Motion Lead',
        zh: '3 人团队 · iPad 横屏交互与动画演示负责人',
      },
      period: 'Aug – Nov 2023',
      bullets: [
        {
          en: 'Owned responsive 1194×834 Landscape iPad booking architecture, liquid countdown timers, and dynamic navigation transitions aligned with NSW L/P driver laws.',
          zh: '主导符合新州交规约束的 1194×834 横屏 iPad 选位架构、液位环形倒计时动效及多端状态同步。',
        },
        {
          en: 'Iterated V1 through V3 across 6 expert heuristic evaluations, 7 SUS surveys (70.25%), and first-click think-aloud testing.',
          zh: '历经 6 位专家启发式评审、7 人 SUS 测试（70.25%）及首点击实验，完成三轮系统可用性迭代。',
        },
      ],
    },
    {
      title: {
        en: 'Balenciaga Cacao — 3D Packaging & Mortise-and-Tenon Fabrication',
        zh: 'Balenciaga Cacao — 3D 概念包装渲染与无胶榫卯实体制作',
      },
      role: {
        en: 'Solo Designer & Fabricator (Fusion 360, Blender, Laser Cutting)',
        zh: '独立设计与制作（Fusion 360 / Blender / 激光切割）',
      },
      period: 'Mar – Jun 2024',
      bullets: [
        {
          en: 'Engineered a glue-free mortise-and-tenon geometric box in Fusion 360, laser-cut in plywood, and vacuum-molded real cast chocolate from a 3D-printed master.',
          zh: '在 Fusion 360 中设计无胶榫卯菱形结构并激光切割组装，结合 3D 打印与吸塑翻模制作出可食用巧克力实物。',
        },
      ],
    },
    {
      title: {
        en: 'EmberEscape VR — Dual-Mode Educational Emergency Rescue Sim',
        zh: 'EmberEscape VR — 双模式校园火场自救 VR 实训',
      },
      role: {
        en: 'Individual VR Designer & Unity Developer',
        zh: '独立 VR 交互设计与 Unity 开发',
      },
      period: 'Mar – May 2023',
      bullets: [
        {
          en: 'Built a playable Unity + SteamVR Windows executable featuring an untimed Study Model and 4 timed campus rescue scenarios guided by a 37-student survey and A/B testing.',
          zh: '依据 37 人问卷与 A/B 实测在 Unity + SteamVR 中开发独立 Windows 可执行版，将零压力教学区与限时校园火场模拟解耦并修复高速碰撞问题。',
        },
      ],
    },
  ],
  research: [
    {
      en: 'Algorithmic Gender Auditing (Kuaishou 7-day blank-account audit) & Affective Visibility ("Consumable Emo" on Xiaohongshu)',
      zh: '算法性别审计实验（快手连续 7 天空白新号观察）与社交媒体情绪展演分析（小红书“可消费式 emo”）',
    },
    {
      en: 'Generative Media & LLM Probes (Runway, Imagine.art & Meitu visual bias tests; ChatGPT vs. Claude vs. DeepSeek text value audits) & Interactive Journalism Analysis',
      zh: '生成式影像偏见实验（Runway / Imagine.art / 美图秀秀）、大模型文本价值观对比（ChatGPT / Claude / DeepSeek）与交互式新闻算法分析',
    },
    {
      en: 'Critical Reflections on AI Companionship, Predictive Systems & Student Agency in Higher Education',
      zh: 'AI 伴侣依赖伦理、预测算法系统与学习者能动性批判分析',
    },
  ],
  skills: [
    {
      group: { en: 'UX & User Research', zh: '用研与测试方法' },
      items: {
        en: 'Think-Aloud Protocols, System Usability Scale (SUS), Heuristic Evaluation, Co-Design Facilitation, Multi-Source Triangulation, A/B Choice Testing, Thematic Analysis',
        zh: '出声思考测试、SUS 可用性量表、专家启发式评估、参与式共创工作坊引导、多源三角验证、A/B 对比实验、主题分析法',
      },
    },
    {
      group: { en: 'Design & Prototyping', zh: '设计与原型工具' },
      items: {
        en: 'Figma (Variables, Auto Layout, Interactive Flows), Information Architecture, Multi-Device UX (Mobile / iPad / CarPlay), Data Visualisation, Storyboarding, Video Editing',
        zh: 'Figma（变量系统、Auto Layout、交互流设计）、信息架构、多端协同设计、数据可视化设计、故事板与视频剪辑',
      },
    },
    {
      group: { en: 'Front-End, VR & AI Workflows', zh: '前端开发、VR 与 AI 工具流' },
      items: {
        en: 'HTML5, CSS3, JavaScript, Astro, Tailwind CSS, D3.js, Chart.js, Plotly, Unity / SteamVR, Prompt Architecture & Human-in-the-Loop AI Auditing',
        zh: 'HTML5 / CSS3 / JS、Astro、Tailwind CSS、D3.js、Chart.js、Plotly、Unity & SteamVR 开发、AI 提示词构建与生成代码人工审计',
      },
    },
    {
      group: { en: 'Languages', zh: '语言能力' },
      items: {
        en: 'Mandarin Chinese (Native), English (Fluent — English-medium degree), Japanese (Elementary)',
        zh: '中文（母语）、英语（流利 — 全英文授课设计学士学位）、日语（基础 — 97/100 HD）',
      },
    },
  ],
};
