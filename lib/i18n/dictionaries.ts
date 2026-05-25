import type { Locale } from "./config";

export type Dictionary = typeof en;

const en = {
  nav: {
    work: "Work",
    services: "Services",
    process: "Process",
    results: "Proof",
    pricing: "Pricing",
    about: "About",
    blog: "Insights",
    contact: "Contact",
    cta: "Book a consult",
  },
  hero: {
    eyebrow: "Premium video, social, and launch content",
    title: "Content that makes your brand",
    titleAccent: "look ready for the next level.",
    subtitle:
      "MIMO creates cinematic short-form video, social campaigns, launch assets, and bilingual content systems for brands, founders, restaurants, hospitality, and lifestyle businesses.",
    primaryCta: "Start a project",
    secondaryCta: "View work",
    note: "A senior creative team for strategy, production, editing, captions, posting support, and performance review.",
  },
  stats: {
    title: "Premium work, clearly scoped.",
    subtitle:
      "No inflated metrics. No vague retainers. Just a clear creative system built around the content your business can actually use.",
    items: [
      { value: 8, prefix: "$", suffix: "K", label: "Full-service package" },
      { value: 4, suffix: "", label: "Core workstreams" },
      { value: 2, suffix: "", label: "English and Chinese" },
      { value: 1, suffix: "", label: "Senior creative team" },
    ],
  },
  featured: {
    title: "Signature content scopes.",
    subtitle:
      "Each engagement is built to create usable assets, not just a polished shoot day.",
    items: [
      {
        name: "Launch Content Kit",
        category: "Hero video, paid social cuts, landing page visuals",
        amount: "Full-service",
        url: "/en/contact",
      },
      {
        name: "Restaurant Social System",
        category: "Menu moments, dining room reels, owner-led clips",
        amount: "Monthly-ready",
        url: "/en/contact",
      },
      {
        name: "Founder-Led Brand Content",
        category: "Story, offer, proof, and short-form edits",
        amount: "Bilingual",
        url: "/en/contact",
      },
      {
        name: "Lifestyle Campaign Assets",
        category: "Cinematic product scenes and social-first edits",
        amount: "Premium",
        url: "/en/contact",
      },
    ],
  },
  awards: {
    title: "What we make clear before work starts.",
    items: [
      "A written scope with deliverables, shoot needs, timeline, and approval rounds",
      "Full-service package stated upfront at USD $8,000",
      "Bilingual English and Simplified Chinese copy reviewed for native tone",
      "No invented reach, revenue, awards, or performance claims",
    ],
  },
  markets: {
    title: "Built for brands that sell through attention.",
    subtitle:
      "We shape content for the channels and markets where your audience actually decides.",
    items: ["Restaurants", "Hospitality", "Lifestyle", "Founders", "Product brands", "Local services"],
  },
  categories: {
    title: "Where MIMO fits best.",
    subtitle:
      "We work with businesses that need sharper visuals, clearer messaging, and a repeatable social presence.",
    items: [
      { title: "Restaurants and Hospitality", body: "Menu launches, venue stories, service moments, founder clips, and monthly social content." },
      { title: "Lifestyle Brands", body: "Product scenes, campaign visuals, creator-style edits, and polished short-form storytelling." },
      { title: "Founders and Operators", body: "Founder-led videos, trust-building content, launch explainers, and bilingual positioning." },
      { title: "Product and Service Launches", body: "Hero video, landing page copy, paid social variants, and post-launch content." },
    ],
  },
  services: {
    title: "Strategy, production, editing, copy, and social rollout under one roof.",
    subtitle:
      "One team shapes the idea, shoots the assets, cuts the content, writes the captions, and prepares the rollout.",
    items: [
      {
        kicker: "Workstream 1",
        title: "Creative strategy",
        body: "We define the offer, audience, visual direction, content pillars, and shot list before production starts.",
        bullets: [
          "Brand and audience review",
          "Campaign concept and content pillars",
          "Shot list, mood direction, and production plan",
          "English and Chinese messaging direction",
        ],
      },
      {
        kicker: "Workstream 2",
        title: "Video and content production",
        body: "We produce cinematic assets designed for social, landing pages, ads, and ongoing brand use.",
        bullets: [
          "Short-form video for Instagram, TikTok, YouTube Shorts, and ads",
          "Hero cuts, b-roll, product details, venue moments, and founder clips",
          "Photo selects for web, social, menus, decks, and campaigns",
          "Editing, color, sound, subtitles, and export formatting",
        ],
      },
      {
        kicker: "Workstream 3",
        title: "Social system and rollout",
        body: "We turn the shoot into a usable content library with captions, posting guidance, and performance notes.",
        bullets: [
          "Caption sets in English and Simplified Chinese when needed",
          "Paid social variants for hooks, offers, and audiences",
          "Content calendar and publishing recommendations",
          "Simple performance review after launch",
        ],
      },
    ],
  },
  process: {
    title: "How the project runs.",
    subtitle: "A clean production path from brief to ready-to-publish assets.",
    steps: [
      {
        n: "01",
        title: "Clarify the goal",
        body: "We review the brand, audience, offer, channels, timing, and practical constraints before writing a scope.",
      },
      {
        n: "02",
        title: "Shape the creative direction",
        body: "We build the messaging angle, visual references, shot list, captions direction, and production plan.",
      },
      {
        n: "03",
        title: "Produce the content",
        body: "We shoot the key scenes, product details, founder moments, venue atmosphere, or service flow needed for the campaign.",
      },
      {
        n: "04",
        title: "Edit for each channel",
        body: "We cut vertical, square, and web-ready assets with subtitles, sound, color, and clear export naming.",
      },
      {
        n: "05",
        title: "Deliver and review",
        body: "You receive the final asset library, captions, posting guidance, and a short review plan for the first rollout.",
      },
    ],
  },
  work: {
    title: "Selected public work and launch assets.",
    subtitle:
      "A practical view of the kinds of product, founder, and campaign content MIMO can shape. Private hospitality and lifestyle references can be shared during fit review.",
    viewLabel: "View project",
    tiers: ["Video", "Social", "Launch", "Product", "Founder", "Hospitality", "Lifestyle", "Bilingual"],
  },
  results: {
    title: "Proof should be usable, not inflated.",
    subtitle:
      "We look at whether the content improves clarity, saves time, supports sales conversations, and gives the team assets they can keep using.",
  },
  testimonials: {
    title: "Common briefs we solve.",
    subtitle:
      "Client references and private examples can be reviewed when the project fit is clear.",
    items: [
      {
        quote:
          "We need content that looks premium without slowing down the team.",
        name: "Founder-led brand",
        role: "Launch and social content",
      },
      {
        quote:
          "Our place is strong in person, but the feed does not show the experience.",
        name: "Restaurant or hospitality team",
        role: "Monthly content system",
      },
      {
        quote:
          "We need one team that can shoot, edit, caption, and localize.",
        name: "Lifestyle business",
        role: "Video, social, and bilingual copy",
      },
    ],
  },
  guarantee: {
    title: "Clear scope before spend.",
    body:
      "The engagement starts with deliverables, timeline, usage needs, approval rounds, and production requirements in writing. If the fit is wrong, we say so before taking the project.",
    bullets: [
      "Full-service package: USD $8,000",
      "Hard costs and add-ons itemized before approval",
      "No vague retainers or open-ended production days",
      "Claims, captions, and translations reviewed before publishing",
    ],
  },
  pricing: {
    title: "Simple pricing for premium content work.",
    subtitle:
      "Start with a focused content sprint or hire MIMO for a complete strategy, production, and rollout package.",
    tiers: [
      {
        name: "Content Audit",
        price: "$1,500",
        period: "one-time",
        body: "A focused review of your current content, positioning, channels, and next production priorities.",
        cta: "Book an audit",
        features: [
          "60-minute strategy call",
          "Content and channel review",
          "Priority shot list and message angles",
          "Written next-step plan",
        ],
      },
      {
        name: "Content Sprint",
        price: "$3,000",
        period: "project fee",
        body: "A compact creative sprint for teams that need sharper assets without a full production package.",
        cta: "Plan a sprint",
        features: [
          "Creative direction and shot plan",
          "Short-form edit set",
          "Caption and hook options",
          "Posting recommendations",
          "One revision round",
        ],
        featured: true,
      },
      {
        name: "Full Service",
        price: "$8,000",
        period: "USD package",
        body: "A complete strategy, production, editing, copy, and rollout package for brands that need a polished content system.",
        cta: "Discuss full service",
        features: [
          "Creative strategy and production plan",
          "Cinematic video and social-first edits",
          "Photo selects and campaign assets",
          "English and Simplified Chinese copy when needed",
          "Content calendar and rollout review",
        ],
      },
    ],
  },
  contact: {
    title: "Tell us what you want to make.",
    subtitle:
      "Send the brand, channel, timeline, and the kind of content you need. We reply within one business day with a clear next step.",
    name: "Your name",
    email: "Email",
    company: "Company / brand",
    stage: "Project stage",
    stageOptions: [
      "Exploring ideas",
      "Need content this month",
      "Preparing a launch",
      "Looking for ongoing support",
    ],
    budget: "Estimated budget",
    budgetOptions: [
      "Under $3k",
      "$3k content sprint",
      "$8k full-service package",
      "$10k+ campaign or monthly plan",
    ],
    category: "Business type",
    categoryOptions: [
      "Restaurant / hospitality",
      "Lifestyle brand",
      "Founder-led business",
      "Product launch",
      "Local service",
      "Other",
    ],
    message: "What do you need?",
    submit: "Send inquiry",
    submitting: "Sending...",
    successTitle: "Received.",
    successBody: "We will reply within one business day.",
    errorTitle: "Message not sent.",
    errorBody: "Email hi@mimofb.com directly and we will pick it up.",
    or: "or",
    emailUs: "Email hi@mimofb.com",
    wechat: "WeChat: alligator003",
  },
  pageHeaders: {
    work: {
      kicker: "Portfolio",
      title: "Content systems, launch assets, and public project work.",
      intro:
        "A look at the visual and campaign material MIMO can build. We keep unverifiable claims off the page and share private references only during fit review.",
    },
    services: {
      kicker: "What we do",
      title: "Premium content production without a messy vendor stack.",
      intro:
        "Strategy, video, social edits, captions, localization, and rollout support handled by one focused team.",
    },
    process: {
      kicker: "How it works",
      title: "A simple path from brief to publish-ready assets.",
      intro:
        "Every step produces a decision, a deliverable, or a usable asset. No content for content's sake.",
    },
    pricing: {
      kicker: "Scope and pricing",
      title: "Clear packages for serious content work.",
      intro:
        "Audit the opportunity, run a focused sprint, or hire MIMO for the full-service package at USD $8,000.",
    },
    about: {
      kicker: "MIMO",
      title: "A premium creative partner for brands that need sharper content.",
      intro:
        "We combine cinematic production, social strategy, bilingual copy, and practical rollout support for teams that care how they show up.",
    },
    contact: {
      kicker: "Reply within one business day",
      title: "Send the brief.",
      intro:
        "Tell us what you are building, where the content will run, and when you need it live.",
    },
    blog: {
      kicker: "Insights",
      title: "Notes on content, launches, and social creative.",
      intro:
        "Practical guidance for brands that want content to look better, work harder, and stay believable.",
    },
  },
  footer: {
    tagline: "Premium video, social, and bilingual content production.",
    columns: {
      company: "Company",
      contact: "Contact",
      legal: "Legal",
    },
    rights: "© 2026 MIMO. All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
  },
  meta: {
    title: "MIMO - Premium Video, Social, and Content Production",
    description:
      "MIMO creates cinematic video, social campaigns, bilingual copy, and full-service content systems for brands, founders, restaurants, hospitality, and lifestyle businesses.",
  },
} as const;

const zh = {
  nav: {
    work: "作品",
    services: "服务",
    process: "流程",
    results: "证明",
    pricing: "价格",
    about: "关于",
    blog: "洞察",
    contact: "联系",
    cta: "预约沟通",
  },
  hero: {
    eyebrow: "高质感视频、社媒与品牌内容",
    title: "让品牌在第一眼",
    titleAccent: "就显得更成熟。",
    subtitle:
      "MIMO 为品牌、创始人、餐饮、酒店、生活方式与本地服务提供电影感短视频、社媒内容、上线素材和中英文内容系统。",
    primaryCta: "开始项目",
    secondaryCta: "查看作品",
    note: "一支资深创意团队负责策略、拍摄、剪辑、字幕、文案、发布建议与复盘。",
  },
  stats: {
    title: "高级内容，范围清楚。",
    subtitle:
      "不堆虚假数据，也不做模糊月费。我们围绕业务真正能使用的内容，搭建清晰的创意系统。",
    items: [
      { value: 8, prefix: "$", suffix: "K", label: "全案服务包" },
      { value: 4, suffix: "", label: "核心工作流" },
      { value: 2, suffix: "", label: "中英文内容" },
      { value: 1, suffix: "", label: "资深创意团队" },
    ],
  },
  featured: {
    title: "核心内容范围。",
    subtitle:
      "每次合作都以可持续使用的素材为目标，而不只是完成一次好看的拍摄。",
    items: [
      {
        name: "上线内容包",
        category: "主视频、广告短片、落地页视觉",
        amount: "全案服务",
        url: "/zh/contact",
      },
      {
        name: "餐饮社媒系统",
        category: "菜品瞬间、空间氛围、主理人短片",
        amount: "可月度使用",
        url: "/zh/contact",
      },
      {
        name: "创始人品牌内容",
        category: "故事、卖点、信任感与短视频剪辑",
        amount: "中英双语",
        url: "/zh/contact",
      },
      {
        name: "生活方式 campaign 素材",
        category: "产品场景、短视频与社媒视觉",
        amount: "高质感",
        url: "/zh/contact",
      },
    ],
  },
  awards: {
    title: "合作开始前，我们先把这些说清楚。",
    items: [
      "交付物、拍摄需求、时间线和修改轮次写进范围",
      "全案服务价格明确为 8,000 美元",
      "英文与简体中文文案按本地语感重新编辑",
      "不编造曝光、营收、奖项或效果数据",
    ],
  },
  markets: {
    title: "适合靠内容建立信任的品牌。",
    subtitle:
      "我们按受众真正做决定的渠道和市场来组织内容。",
    items: ["餐饮", "酒店与空间", "生活方式", "创始人品牌", "产品品牌", "本地服务"],
  },
  categories: {
    title: "MIMO 最适合的项目。",
    subtitle:
      "适合需要更高级视觉、更清楚表达和稳定社媒存在感的业务。",
    items: [
      { title: "餐饮与酒店", body: "新品菜单、空间故事、服务细节、主理人短片和月度社媒内容。" },
      { title: "生活方式品牌", body: "产品场景、campaign 视觉、创作者风格剪辑与高级短视频叙事。" },
      { title: "创始人与运营者", body: "创始人出镜、信任内容、上线说明和双语定位表达。" },
      { title: "产品与服务上线", body: "主视频、落地页文案、广告短片和上线后的社媒内容。" },
    ],
  },
  services: {
    title: "策略、拍摄、剪辑、文案与社媒交付，由一支团队完成。",
    subtitle:
      "从创意方向到最终发布素材，我们把内容做成能被品牌反复使用的系统。",
    items: [
      {
        kicker: "工作流一",
        title: "创意策略",
        body: "拍摄前先明确卖点、受众、视觉方向、内容栏目和镜头清单。",
        bullets: [
          "品牌与受众梳理",
          "campaign 概念与内容栏目",
          "镜头清单、视觉参考和制作计划",
          "中英文信息表达方向",
        ],
      },
      {
        kicker: "工作流二",
        title: "视频与内容制作",
        body: "制作适合社媒、落地页、广告和日常品牌使用的电影感素材。",
        bullets: [
          "适配 Instagram、TikTok、YouTube Shorts 和广告的短视频",
          "主视频、B-roll、产品细节、空间氛围和创始人片段",
          "适合网站、社媒、菜单、提案和 campaign 的图片选择",
          "剪辑、调色、声音、字幕和多尺寸导出",
        ],
      },
      {
        kicker: "工作流三",
        title: "社媒系统与上线",
        body: "把一次拍摄整理成可发布、可复用、可复盘的内容库。",
        bullets: [
          "需要时提供英文与简体中文 captions",
          "按 hook、卖点和受众输出广告变体",
          "内容日历与发布建议",
          "上线后的简洁复盘",
        ],
      },
    ],
  },
  process: {
    title: "项目如何推进。",
    subtitle: "从 brief 到可发布素材，流程清楚、节奏紧凑。",
    steps: [
      {
        n: "01",
        title: "明确目标",
        body: "先看品牌、受众、卖点、渠道、时间和实际限制，再确认合作范围。",
      },
      {
        n: "02",
        title: "确定创意方向",
        body: "完成信息角度、视觉参考、镜头清单、文案方向和制作计划。",
      },
      {
        n: "03",
        title: "执行拍摄",
        body: "按项目需要拍摄关键场景、产品细节、创始人内容、空间氛围或服务流程。",
      },
      {
        n: "04",
        title: "按渠道剪辑",
        body: "输出竖版、方版和网页版本，包含字幕、声音、调色和清楚的文件命名。",
      },
      {
        n: "05",
        title: "交付与复盘",
        body: "交付最终素材库、文案、发布建议，并给出第一轮上线后的复盘方式。",
      },
    ],
  },
  work: {
    title: "公开项目与内容资产示例。",
    subtitle:
      "这里展示 MIMO 能搭建的产品、创始人和 campaign 内容类型。餐饮、酒店与生活方式类的私密参考，可在确认匹配后单独查看。",
    viewLabel: "查看项目",
    tiers: ["视频", "社媒", "上线", "产品", "创始人", "餐饮酒店", "生活方式", "双语"],
  },
  results: {
    title: "证明应该有用，而不是夸张。",
    subtitle:
      "我们关注内容是否让业务表达更清楚、销售沟通更省力、团队拥有更多可持续使用的素材。",
  },
  testimonials: {
    title: "我们常解决的 brief。",
    subtitle:
      "真实客户参考和私密案例会在确认项目匹配后提供。",
    items: [
      {
        quote:
          "我们需要看起来更高级的内容，但不想拖慢团队。",
        name: "创始人品牌",
        role: "上线与社媒内容",
      },
      {
        quote:
          "线下体验很好，但社媒没有呈现出来。",
        name: "餐饮或酒店团队",
        role: "月度内容系统",
      },
      {
        quote:
          "我们需要一支能拍摄、剪辑、写文案和做双语的团队。",
        name: "生活方式业务",
        role: "视频、社媒与双语文案",
      },
    ],
  },
  guarantee: {
    title: "先确认范围，再投入预算。",
    body:
      "合作开始前，我们会把交付物、时间线、使用场景、修改轮次和制作需求写清楚。如果不适合，我们会在收款前说明。",
    bullets: [
      "全案服务包：8,000 美元",
      "硬成本和追加项提前列明",
      "不做模糊月费，也不做无边界拍摄",
      "发布前审核 claims、文案和翻译",
    ],
  },
  pricing: {
    title: "高质感内容服务，价格清楚。",
    subtitle:
      "可以先做内容诊断，也可以用一个冲刺包解决近期素材，或直接选择 8,000 美元全案服务。",
    tiers: [
      {
        name: "内容诊断",
        price: "$1,500",
        period: "一次性",
        body: "审查当前内容、品牌表达、渠道状态和下一轮拍摄重点。",
        cta: "预约诊断",
        features: [
          "60 分钟策略沟通",
          "内容与渠道 review",
          "优先镜头清单与信息角度",
          "书面下一步建议",
        ],
      },
      {
        name: "内容冲刺",
        price: "$3,000",
        period: "项目服务费",
        body: "适合需要快速提升素材质感，但暂时不需要完整制作包的团队。",
        cta: "规划冲刺",
        features: [
          "创意方向与拍摄计划",
          "短视频剪辑组合",
          "caption 与 hook 选项",
          "发布建议",
          "一轮修改",
        ],
        featured: true,
      },
      {
        name: "全案服务",
        price: "$8,000",
        period: "美元服务包",
        body: "完整覆盖策略、制作、剪辑、文案与上线支持，适合需要成熟内容系统的品牌。",
        cta: "沟通全案",
        features: [
          "创意策略与制作计划",
          "电影感视频与社媒剪辑",
          "图片选择与 campaign 素材",
          "需要时提供英文与简体中文文案",
          "内容日历与上线复盘",
        ],
      },
    ],
  },
  contact: {
    title: "告诉我们你想做什么内容。",
    subtitle:
      "发来品牌、渠道、时间和内容需求。我们会在 1 个工作日内回复明确下一步。",
    name: "姓名",
    email: "邮箱",
    company: "公司 / 品牌",
    stage: "项目阶段",
    stageOptions: [
      "还在探索方向",
      "本月需要内容",
      "正在准备上线",
      "需要长期支持",
    ],
    budget: "预算范围",
    budgetOptions: [
      "3,000 美元以下",
      "3,000 美元内容冲刺",
      "8,000 美元全案服务",
      "10,000 美元以上 campaign 或月度计划",
    ],
    category: "业务类型",
    categoryOptions: [
      "餐饮 / 酒店",
      "生活方式品牌",
      "创始人品牌",
      "产品上线",
      "本地服务",
      "其他",
    ],
    message: "你需要什么内容？",
    submit: "发送需求",
    submitting: "发送中...",
    successTitle: "已收到。",
    successBody: "我们会在 1 个工作日内回复。",
    errorTitle: "暂未发送成功。",
    errorBody: "请直接邮件 hi@mimofb.com，我们会跟进。",
    or: "或",
    emailUs: "邮件 hi@mimofb.com",
    wechat: "微信：alligator003",
  },
  pageHeaders: {
    work: {
      kicker: "作品",
      title: "内容系统、上线素材与公开项目。",
      intro:
        "展示 MIMO 可搭建的视觉与 campaign 素材类型。无法公开核验的内容不写成夸张案例，私密参考会在沟通中单独查看。",
    },
    services: {
      kicker: "服务",
      title: "不用同时管理一堆供应商，也能做出高级内容。",
      intro:
        "策略、视频、社媒剪辑、文案、本地化和上线建议，由一支清晰负责的团队完成。",
    },
    process: {
      kicker: "流程",
      title: "从 brief 到可发布素材，路径简单。",
      intro:
        "每一步都产出判断、交付物或可使用资产，不为了填满内容日历而生产内容。",
    },
    pricing: {
      kicker: "范围与价格",
      title: "为严肃内容项目设置清楚套餐。",
      intro:
        "先诊断机会，做一次内容冲刺，或以 8,000 美元选择 MIMO 全案服务。",
    },
    about: {
      kicker: "MIMO",
      title: "为需要更高级内容的品牌提供创意伙伴关系。",
      intro:
        "我们结合电影感制作、社媒策略、双语文案和实际上线支持，帮助品牌更专业地出现。",
    },
    contact: {
      kicker: "1 个工作日内回复",
      title: "把 brief 发来。",
      intro:
        "告诉我们你在做什么、内容要投放在哪里、什么时候需要上线。",
    },
    blog: {
      kicker: "洞察",
      title: "关于内容、上线和社媒创意的笔记。",
      intro:
        "给希望内容更好看、更有效、也更可信的品牌。",
    },
  },
  footer: {
    tagline: "高质感视频、社媒与双语内容制作。",
    columns: {
      company: "公司",
      contact: "联系",
      legal: "法务",
    },
    rights: "© 2026 MIMO. 版权所有。",
    privacy: "隐私",
    terms: "条款",
  },
  meta: {
    title: "MIMO - 高质感视频、社媒与内容制作",
    description:
      "MIMO 为品牌、创始人、餐饮、酒店和生活方式业务制作电影感视频、社媒 campaign、双语文案和全案内容系统。",
  },
} as const;

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  zh: zh as unknown as Dictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
