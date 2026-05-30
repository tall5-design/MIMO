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
    pitch: "Pitch",
    cta: "Book a consult",
  },
  hero: {
    eyebrow: "Premium Kickstarter launch partner",
    title: "Release the product",
    titleAccent: "you've been dreaming of.",
    subtitle:
      "MIMO takes your product from prototype to a funded Kickstarter — strategy, hero film, campaign page, and bilingual copy, delivered end to end by one senior team.",
    primaryCta: "Book a call",
    secondaryCta: "See our work",
    note: "One senior team for strategy, page story, production, editing, captions, launch support, and review.",
  },
  stats: {
    title: "Premium work, clearly scoped.",
    subtitle:
      "A clear launch system built around the assets your product actually needs.",
    items: [
      { value: 8, prefix: "$", suffix: "K", label: "Full-service package" },
      { value: 4, suffix: "", label: "Core workstreams" },
      { value: 2, suffix: "", label: "English and Chinese" },
      { value: 1, suffix: "", label: "Senior creative team" },
    ],
  },
  featured: {
    title: "Pick the scope for your stage.",
    subtitle:
      "A prototype, a pre-launch list, and a live page don't need the same assets. Each scope is built around what your launch actually requires.",
    items: [
      {
        name: "Kickstarter Launch Kit",
        category: "Campaign video, page visuals, paid social cuts",
        amount: "Full-service",
        url: "/en/contact",
      },
      {
        name: "Campaign Page Assets",
        category: "Story sections, proof visuals, feature modules",
        amount: "Page-ready",
        url: "/en/contact",
      },
      {
        name: "Product Story Video",
        category: "Problem, solution, features, trust moments",
        amount: "Bilingual",
        url: "/en/contact",
      },
      {
        name: "Bilingual Launch Copy",
        category: "English and Simplified Chinese campaign wording",
        amount: "Premium",
        url: "/en/contact",
      },
    ],
  },
  awards: {
    title: "What we agree before work starts.",
    items: [
      "Written scope: deliverables, shoot needs, timeline, approval rounds",
      "Full-service package: USD $8,000, stated upfront",
      "Bilingual EN + Simplified Chinese copy, reviewed for native tone",
      "Defensible claims — no invented reach, revenue, or awards",
    ],
  },
  markets: {
    title: "Built for product teams preparing to launch.",
    subtitle:
      "We shape the story, visuals, and rollout assets around the places backers make decisions.",
    items: ["Consumer tech", "Design products", "Smart home", "Wearables", "Lifestyle products", "Creator hardware"],
  },
  categories: {
    title: "Where MIMO fits best.",
    subtitle:
      "We work with product teams that need sharper visuals, clearer messaging, and a campaign that feels ready before launch day.",
    items: [
      { title: "Kickstarter Product Launches", body: "Campaign video, page visuals, feature story, reward messaging, and launch-ready social assets." },
      { title: "Consumer Hardware", body: "Product demos, use-case scenes, proof moments, and clear explainers for technical products." },
      { title: "Design and Lifestyle Products", body: "Cinematic product scenes, creator-style edits, page modules, and polished short-form storytelling." },
      { title: "Founder-Led Campaigns", body: "Founder story, trust-building content, bilingual positioning, and launch updates." },
    ],
  },
  services: {
    title: "One team, your entire launch.",
    subtitle:
      "We direct the story, shoot the film, cut the content, write the copy, and prep the rollout — so your launch lands as one coherent campaign.",
    items: [
      {
        kicker: "Workstream 1",
        title: "Creative strategy",
        body: "We define the product promise, backer audience, campaign angle, visual direction, and shot list before production starts.",
        bullets: [
          "Product, backer, and competitor review",
          "Kickstarter campaign concept and page story",
          "Shot list, mood direction, and production plan",
          "English and Chinese messaging direction",
        ],
      },
      {
        kicker: "Workstream 2",
        title: "Video and campaign asset production",
        body: "We produce cinematic assets designed for Kickstarter pages, pre-launch pages, ads, email, and social.",
        bullets: [
          "Campaign video and short-form cuts for ads and social",
          "Hero scenes, b-roll, product details, use cases, and founder clips",
          "Photo selects for Kickstarter, landing pages, ads, updates, and decks",
          "Editing, color, sound, subtitles, and export formatting",
        ],
      },
      {
        kicker: "Workstream 3",
        title: "Launch system and rollout",
        body: "We turn the shoot into a campaign asset library with captions, page copy, rollout guidance, and review notes.",
        bullets: [
          "Caption sets in English and Simplified Chinese when needed",
          "Paid social variants for hooks, offers, and backer segments",
          "Launch calendar and publishing recommendations",
          "Simple campaign review after launch",
        ],
      },
    ],
  },
  process: {
    title: "How we launch your product.",
    subtitle: "A clean path from your brief to a launch-ready campaign.",
    steps: [
      {
        n: "01",
        title: "Clarify the goal",
        body: "We review the product, backer audience, offer, campaign status, timing, and practical constraints before writing a scope.",
      },
      {
        n: "02",
        title: "Shape the creative direction",
        body: "We build the campaign angle, page story, visual references, shot list, captions direction, and production plan.",
      },
      {
        n: "03",
        title: "Produce the content",
        body: "We shoot the key scenes, product details, founder moments, use cases, and proof points needed for the campaign.",
      },
      {
        n: "04",
        title: "Edit for each channel",
        body: "We cut vertical, square, and web-ready assets with subtitles, sound, color, and clear export naming.",
      },
      {
        n: "05",
        title: "Deliver and review",
        body: "You receive the final asset library, captions, campaign copy, rollout guidance, and a short review plan for launch.",
      },
    ],
  },
  work: {
    title: "Selected public work and Kickstarter-style launch assets.",
    subtitle:
      "A practical view of the kinds of product, founder, and campaign content MIMO can shape for Kickstarter launches.",
    viewLabel: "View project",
    tiers: ["Video", "Social", "Kickstarter", "Product", "Founder", "Ads", "Page assets", "Bilingual"],
  },
  results: {
    title: "Proof should be usable, not inflated.",
    subtitle:
      "We look at whether the content improves campaign clarity, supports backer decisions, saves launch prep time, and gives the team assets they can keep using.",
  },
  testimonials: {
    title: "Common briefs we solve.",
    subtitle:
      "Client references and private examples can be reviewed when the project fit is clear.",
    items: [
      {
        quote:
          "We need the product to look credible before we send traffic to Kickstarter.",
        name: "Product founder",
        role: "Campaign video and page assets",
      },
      {
        quote:
          "We have the prototype, but the story is not clear enough for backers.",
        name: "Hardware team",
        role: "Product story and launch copy",
      },
      {
        quote:
          "We need one team that can shoot, edit, write the page, and localize.",
        name: "Kickstarter launch team",
        role: "Video, page assets, and bilingual copy",
      },
    ],
  },
  guarantee: {
    title: "Clear scope before spend.",
    body:
      "We only take launches we can deliver on. Deliverables, timeline, shoot needs, and approval rounds go in writing before a dollar moves — and if the fit is wrong, we tell you upfront.",
    bullets: [
      "Full-service package: USD $8,000",
      "Hard costs and add-ons itemized before approval",
      "No vague retainers or open-ended production days",
      "Claims, captions, and translations reviewed before publish",
    ],
  },
  pricing: {
    title: "Simple pricing for premium Kickstarter launch work.",
    subtitle:
      "Start with a focused launch sprint or hire MIMO for a complete Kickstarter strategy, production, and rollout package.",
    tiers: [
      {
        name: "Launch Audit",
        price: "$1,500",
        period: "one-time",
        body: "A focused review of your product story, Kickstarter page direction, channels, and next production priorities.",
        cta: "Book an audit",
        features: [
          "60-minute strategy call",
          "Product story and channel review",
          "Priority shot list and campaign angles",
          "Written next-step plan",
        ],
      },
      {
        name: "Launch Sprint",
        price: "$3,000",
        period: "project fee",
        body: "A compact creative sprint for teams that need sharper launch assets without a full production package.",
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
        body: "A complete strategy, production, editing, copy, and rollout package for products preparing to launch on Kickstarter.",
        cta: "Discuss full service",
        features: [
          "Kickstarter strategy and production plan",
          "Campaign video and social-first edits",
          "Photo selects and campaign page assets",
          "English and Simplified Chinese copy when needed",
          "Launch calendar and campaign review",
        ],
      },
    ],
  },
  contact: {
    title: "Tell us what you are launching.",
    subtitle:
      "Send the product, Kickstarter status, timeline, and assets you need. We reply within one business day with a clear next step.",
    name: "Your name",
    email: "Email",
    company: "Company / product",
    stage: "Project stage",
    stageOptions: [
      "Exploring Kickstarter",
      "Prototype is ready",
      "Preparing campaign page",
      "Launching soon",
    ],
    budget: "Estimated budget",
    budgetOptions: [
      "Under $3k",
      "$3k launch sprint",
      "$8k full-service package",
      "$10k+ campaign support",
    ],
    category: "Product category",
    categoryOptions: [
      "Consumer tech",
      "Design product",
      "Smart home",
      "Wearable",
      "Lifestyle product",
      "Other",
    ],
    message: "What are you launching?",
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
      kicker: "Work",
      title: "Launches we've shaped — and what we can build for you.",
      intro:
        "Public product work and the kind of launch content we create. Private client references shared on request once we're a fit.",
    },
    services: {
      kicker: "What we do",
      title: "Your whole Kickstarter launch, handled by one team.",
      intro:
        "Strategy, hero film, campaign page, social cuts, and bilingual copy — produced end to end, with no vendor juggling.",
    },
    process: {
      kicker: "How it works",
      title: "From your idea to a launch-ready campaign.",
      intro:
        "Five clear steps. Each one ends in a decision you approve or an asset you can use.",
    },
    pricing: {
      kicker: "Pricing",
      title: "Straightforward pricing for serious launches.",
      intro:
        "Start with an audit, run a focused sprint, or hand us the full launch — USD $8,000, all in.",
    },
    about: {
      kicker: "About",
      title: "The launch partner for founders who care how they launch.",
      intro:
        "We pair cinematic production with campaign strategy and native bilingual copy — for teams that want their Kickstarter to feel inevitable.",
    },
    contact: {
      kicker: "Reply within one business day",
      title: "Tell us what you're launching.",
      intro:
        "Share your product, your timeline, and where it will run. We'll reply within one business day with a clear next step.",
    },
    blog: {
      kicker: "Insights",
      title: "Field notes on launching products that fund.",
      intro:
        "Practical guidance for teams that want their campaign to look sharper, work harder, and stay believable.",
    },
  },
  footer: {
    tagline: "Premium Kickstarter video, page assets, and bilingual launch copy.",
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
    title: "MIMO - Premium Kickstarter Video and Launch Content",
    description:
      "MIMO creates campaign videos, Kickstarter page assets, social cuts, ad variants, and bilingual launch copy for product teams.",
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
    pitch: "演示",
    cta: "预约沟通",
  },
  hero: {
    eyebrow: "高质感 Kickstarter 上线伙伴",
    title: "把你梦想中的产品",
    titleAccent: "带向世界。",
    subtitle:
      "MIMO 陪你把产品从原型一路带到成功众筹——策略、主视频、众筹页面与中英文文案，由一支资深团队端到端交付。",
    primaryCta: "预约沟通",
    secondaryCta: "查看作品",
    note: "一支资深创意团队，负责策略、页面叙事、拍摄、剪辑、字幕、上线文案、发布建议与复盘。",
  },
  stats: {
    title: "高级内容，范围清楚。",
    subtitle:
      "围绕产品上线真正需要的素材，搭建清晰的发布系统。不堆虚假数据，不做模糊月费。",
    items: [
      { value: 8, prefix: "$", suffix: "K", label: "全案服务包" },
      { value: 4, suffix: "", label: "核心工作流" },
      { value: 2, suffix: "", label: "中英文内容" },
      { value: 1, suffix: "", label: "资深创意团队" },
    ],
  },
  featured: {
    title: "按你的阶段选择服务范围。",
    subtitle:
      "原型、预热名单和正式上线页面，需要的素材并不相同。每个范围都围绕你这次上线真正需要的内容来搭建。",
    items: [
      {
        name: "Kickstarter 上线包",
        category: "上线视频、页面视觉、广告短片",
        amount: "全案服务",
        url: "/zh/contact",
      },
      {
        name: "上线页面素材",
        category: "故事版块、证明视觉、功能模块",
        amount: "页面可用",
        url: "/zh/contact",
      },
      {
        name: "产品故事视频",
        category: "问题、方案、功能与信任瞬间",
        amount: "中英双语",
        url: "/zh/contact",
      },
      {
        name: "双语上线文案",
        category: "英文与简体中文上线表达",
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
    title: "为准备上线的产品团队而建。",
    subtitle:
      "我们围绕支持者做决定的场景，组织产品故事、视觉素材和上线节奏。",
    items: ["消费科技", "设计产品", "智能家居", "可穿戴", "生活方式产品", "创作者硬件"],
  },
  categories: {
    title: "MIMO 最适合的项目。",
    subtitle:
      "适合需要更高级视觉、更清楚表达，并希望在上线前显得准备充分的产品团队。",
    items: [
      { title: "Kickstarter 产品上线", body: "上线视频、页面视觉、功能叙事、回报表达与上线社媒素材。" },
      { title: "消费硬件", body: "产品演示、使用场景、证明瞬间，以及技术产品的清晰解释。" },
      { title: "设计与生活方式产品", body: "电影感产品场景、创作者风格剪辑、页面模块与高级短视频叙事。" },
      { title: "创始人主导上线", body: "创始人故事、信任内容、双语定位表达与上线更新。" },
    ],
  },
  services: {
    title: "一支团队，负责你的整个上线。",
    subtitle:
      "我们主导叙事、拍摄影片、剪辑内容、撰写文案并准备发布——让你的上线成为一套连贯的内容。",
    items: [
      {
        kicker: "工作流一",
        title: "创意策略",
        body: "拍摄前先明确产品承诺、支持者受众、上线角度、视觉方向与镜头清单。",
        bullets: [
          "产品、支持者与竞品梳理",
          "Kickstarter 上线概念与页面叙事",
          "镜头清单、视觉参考与制作计划",
          "中英文信息表达方向",
        ],
      },
      {
        kicker: "工作流二",
        title: "视频与上线素材制作",
        body: "制作适合 Kickstarter 页面、预热页、广告、邮件与社媒的电影感素材。",
        bullets: [
          "上线视频，以及适配广告与社媒的短剪辑",
          "主视觉、空镜、产品细节、使用场景与创始人片段",
          "适合 Kickstarter、落地页、广告、更新与提案的图片选择",
          "剪辑、调色、声音、字幕与多尺寸导出",
        ],
      },
      {
        kicker: "工作流三",
        title: "上线系统与发布节奏",
        body: "把一次拍摄整理成可发布、可复用、可复盘的上线素材库。",
        bullets: [
          "需要时提供英文与简体中文字幕",
          "按钩子、卖点与支持者类型输出广告变体",
          "上线日历与发布建议",
          "上线后的简洁复盘",
        ],
      },
    ],
  },
  process: {
    title: "我们如何帮你上线产品。",
    subtitle: "从你的简述到可上线的完整内容，流程清晰、节奏紧凑。",
    steps: [
      {
        n: "01",
        title: "明确目标",
        body: "先了解产品、支持者受众、卖点、上线状态、时间与实际限制，再确认合作范围。",
      },
      {
        n: "02",
        title: "确定创意方向",
        body: "完成上线角度、页面叙事、视觉参考、镜头清单、文案方向与制作计划。",
      },
      {
        n: "03",
        title: "执行拍摄",
        body: "按上线需要拍摄关键场景、产品细节、创始人内容、使用场景与证明点。",
      },
      {
        n: "04",
        title: "按渠道剪辑",
        body: "输出竖版、方版与网页版本，含字幕、声音、调色与清晰的文件命名。",
      },
      {
        n: "05",
        title: "交付与复盘",
        body: "交付最终素材库、上线文案、发布建议，并给出上线后的复盘方式。",
      },
    ],
  },
  work: {
    title: "公开项目与 Kickstarter 上线素材示例。",
    subtitle:
      "展示 MIMO 可为 Kickstarter 上线搭建的产品、创始人与上线内容类型。",
    viewLabel: "查看项目",
    tiers: ["视频", "社媒", "Kickstarter", "产品", "创始人", "广告", "页面素材", "双语"],
  },
  results: {
    title: "证明应该有用，而不是夸张。",
    subtitle:
      "我们关注内容是否让上线表达更清楚、支持者决策更容易、上线准备更省力，并给团队留下可持续使用的素材。",
  },
  testimonials: {
    title: "常见上线场景。",
    subtitle:
      "真实客户参考与私密案例，在确认项目匹配后提供。",
    items: [
      {
        quote:
          "我们要在把流量导向 Kickstarter 之前，让产品先显得可信。",
        name: "产品创始人",
        role: "上线视频与页面素材",
      },
      {
        quote:
          "我们有原型，但支持者还看不清故事。",
        name: "硬件团队",
        role: "产品叙事与上线文案",
      },
      {
        quote:
          "我们需要一支能拍摄、剪辑、写页面文案并做双语的团队。",
        name: "Kickstarter 上线团队",
        role: "视频、页面素材与双语文案",
      },
    ],
  },
  guarantee: {
    title: "先确认范围，再投入预算。",
    body:
      "我们只接能做好的上线项目。交付物、时间线、拍摄需求与修改轮次会在投入预算前写清楚——如果方向不合适，我们会提前直说。",
    bullets: [
      "全案服务包：8,000 美元",
      "硬成本与追加项提前列明",
      "不做模糊月费，也不做无边界拍摄",
      "发布前审核上线表达、文案与翻译",
    ],
  },
  pricing: {
    title: "高质感 Kickstarter 上线服务，价格清楚。",
    subtitle:
      "可以先做上线诊断，也可以用一个冲刺包解决近期素材，或直接选择 8,000 美元全案服务。",
    tiers: [
      {
        name: "上线诊断",
        price: "$1,500",
        period: "一次性",
        body: "审查产品故事、Kickstarter 页面方向、渠道状态和下一轮制作重点。",
        cta: "预约诊断",
        features: [
          "60 分钟策略沟通",
          "产品故事与渠道梳理",
          "优先镜头清单与上线角度",
          "书面下一步建议",
        ],
      },
      {
        name: "上线冲刺",
        price: "$3,000",
        period: "项目服务费",
        body: "适合需要快速提升上线素材质感，但暂时不需要完整制作包的团队。",
        cta: "规划冲刺",
        features: [
          "创意方向与拍摄计划",
          "短视频剪辑组合",
          "字幕与钩子选项",
          "发布建议",
          "一轮修改",
        ],
        featured: true,
      },
      {
        name: "全案服务",
        price: "$8,000",
        period: "美元服务包",
        body: "完整覆盖策略、制作、剪辑、文案与上线支持，适合准备在 Kickstarter 上线的产品。",
        cta: "沟通全案",
        features: [
          "Kickstarter 策略与制作计划",
          "上线视频与社媒剪辑",
          "图片选择与上线页面素材",
          "需要时提供英文与简体中文文案",
          "上线日历与发布复盘",
        ],
      },
    ],
  },
  contact: {
    title: "告诉我们你要上线的产品。",
    subtitle:
      "发来产品、Kickstarter 状态、时间线和所需素材。我们会在 1 个工作日内回复明确下一步。",
    name: "姓名",
    email: "邮箱",
    company: "公司 / 产品",
    stage: "项目阶段",
    stageOptions: [
      "正在探索 Kickstarter",
      "原型已经准备好",
      "正在准备上线页面",
      "即将上线",
    ],
    budget: "预算范围",
    budgetOptions: [
      "3,000 美元以下",
      "3,000 美元上线冲刺",
      "8,000 美元全案服务",
      "10,000 美元以上上线支持",
    ],
    category: "产品类型",
    categoryOptions: [
      "消费科技",
      "设计产品",
      "智能家居",
      "可穿戴",
      "生活方式产品",
      "其他",
    ],
    message: "你要上线什么产品？",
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
      title: "Kickstarter 上线素材与公开产品项目。",
      intro:
        "展示 MIMO 可搭建的产品视觉与上线素材类型。无法公开核验的内容不会写成夸张案例，私密参考在沟通中单独查看。",
    },
    services: {
      kicker: "服务",
      title: "不用同时管理一堆供应商，也能做出高级 Kickstarter 上线内容。",
      intro:
        "策略、上线视频、页面素材、社媒剪辑、本地化与上线建议，由一支清晰负责的团队完成。",
    },
    process: {
      kicker: "流程",
      title: "从产品简述到 Kickstarter 上线素材，路径简单。",
      intro:
        "每一步都产出判断、交付物或可使用的上线资产，不为了填满内容日历而生产内容。",
    },
    pricing: {
      kicker: "范围与价格",
      title: "为严肃产品上线设置清楚套餐。",
      intro:
        "先诊断 Kickstarter 机会，做一次上线冲刺，或以 8,000 美元选择 MIMO 全案服务。",
    },
    about: {
      kicker: "MIMO",
      title: "为准备上 Kickstarter 的产品提供高级创意伙伴关系。",
      intro:
        "结合电影感制作、上线策略、双语文案与实际上线支持，帮助产品更专业地发布。",
    },
    contact: {
      kicker: "1 个工作日内回复",
      title: "把简述发来。",
      intro:
        "告诉我们你要上线什么产品、素材要投放在哪里、什么时候需要上线。",
    },
    blog: {
      kicker: "洞察",
      title: "关于 Kickstarter 上线和产品创意的笔记。",
      intro:
        "给希望上线内容更好看、更有效、也更可信的产品团队。",
    },
  },
  footer: {
    tagline: "高质感 Kickstarter 视频、页面素材与双语上线文案。",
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
    title: "MIMO - 高质感 Kickstarter 视频与上线内容",
    description:
      "MIMO 为产品团队制作上线视频、Kickstarter 页面素材、社媒短片、广告变体与双语上线文案。",
  },
} as const;

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  zh: zh as unknown as Dictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
