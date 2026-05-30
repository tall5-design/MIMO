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
      "MIMO takes your product from prototype to a funded Kickstarter: strategy, hero film, campaign page, and bilingual copy, delivered end to end by one senior team.",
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
    title: "Real launches. Real numbers.",
    subtitle:
      "Top public Kickstarter campaigns in the categories MIMO works in, ranked by funds raised.",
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
      "Defensible claims: no invented reach, revenue, or awards",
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
      "We direct the story, shoot the film, cut the content, write the copy, and prep the rollout, so your launch lands as one coherent campaign.",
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
      "We only take launches we can deliver on. Deliverables, timeline, shoot needs, and approval rounds go in writing before a dollar moves, and if the fit is wrong, we tell you upfront.",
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
      title: "Launches we've shaped, and what we can build for you.",
      intro:
        "Public product work and the kind of launch content we create. Private client references shared on request once we're a fit.",
    },
    services: {
      kicker: "What we do",
      title: "Your whole Kickstarter launch, handled by one team.",
      intro:
        "Strategy, hero film, campaign page, social cuts, and bilingual copy, produced end to end, with no vendor juggling.",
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
        "Start with an audit, run a focused sprint, or hand us the full launch. USD $8,000, all in.",
    },
    about: {
      kicker: "About",
      title: "The launch partner for founders who care how they launch.",
      intro:
        "We pair cinematic production with campaign strategy and native bilingual copy, for teams that want their Kickstarter to feel inevitable.",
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
    eyebrow: "海外众筹上线伙伴",
    title: "把你想做的产品，",
    titleAccent: "做成一场成功众筹。",
    subtitle:
      "MIMO 陪你把产品从原型一路推到成功众筹：策略、主视频、众筹页面和中英文文案，一支资深团队从头跟到尾。",
    primaryCta: "预约沟通",
    secondaryCta: "看案例",
    note: "一支资深创意团队，包办策略、页面叙事、拍摄、剪辑、字幕、上线文案、发布建议和复盘。",
  },
  stats: {
    title: "高质感内容，范围清清楚楚。",
    subtitle:
      "围绕众筹上线真正用得上的素材，搭一套清晰的发布流程。不堆数据，不收糊涂月费。",
    items: [
      { value: 8, prefix: "$", suffix: "K", label: "全案套餐" },
      { value: 4, suffix: "", label: "核心工作流" },
      { value: 2, suffix: "", label: "中英文内容" },
      { value: 1, suffix: "", label: "资深创意团队" },
    ],
  },
  featured: {
    title: "真实上线，真实成绩。",
    subtitle:
      "MIMO 所在品类里，筹资额领先的公开 Kickstarter 项目一览。",
    items: [
      {
        name: "Kickstarter 上线包",
        category: "上线视频、页面视觉、广告短片",
        amount: "全案服务",
        url: "/zh/contact",
      },
      {
        name: "上线页面素材",
        category: "故事版块、背书视觉、功能模块",
        amount: "页面可用",
        url: "/zh/contact",
      },
      {
        name: "产品故事视频",
        category: "痛点、方案、功能和信任瞬间",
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
    title: "动工之前，先把这几件事说清楚。",
    items: [
      "交付物、拍摄需求、时间线和修改轮次都写进合作范围",
      "全案套餐报价就是 8,000 美元，提前讲明",
      "中英文文案按母语语感重新打磨，不是机翻",
      "不编造曝光、营收、奖项或效果数据",
    ],
  },
  markets: {
    title: "为准备上线的产品团队打造。",
    subtitle:
      "我们盯着支持者做决定的那几个关键节点，来组织产品故事、视觉素材和上线节奏。",
    items: ["消费科技", "设计产品", "智能家居", "可穿戴", "生活方式产品", "创作者硬件"],
  },
  categories: {
    title: "MIMO 最擅长的项目。",
    subtitle:
      "适合想把视觉做得更高级、把卖点讲得更清楚，并希望上线前就显得准备充分的产品团队。",
    items: [
      { title: "Kickstarter 产品上线", body: "上线视频、页面视觉、功能叙事、回报档位表达和上线社媒素材。" },
      { title: "消费硬件", body: "产品演示、使用场景、信任瞬间，把技术产品讲得通俗易懂。" },
      { title: "设计与生活方式产品", body: "电影感产品场景、博主风格剪辑、页面模块和高质感短视频叙事。" },
      { title: "创始人主导的上线", body: "创始人故事、建立信任的内容、双语定位表达和上线进度更新。" },
    ],
  },
  services: {
    title: "一支团队，包办你的整个上线。",
    subtitle:
      "从叙事策划、拍摄、剪辑、文案到发布准备，全部由我们一手做完，让整场上线连贯成一套内容。",
    items: [
      {
        kicker: "工作流一",
        title: "创意策略",
        body: "拍摄前先定好产品卖点、目标支持者、上线切入角度、视觉方向和镜头清单。",
        bullets: [
          "梳理产品、支持者和竞品",
          "Kickstarter 上线概念和页面叙事",
          "镜头清单、视觉参考和制作计划",
          "中英文内容表达方向",
        ],
      },
      {
        kicker: "工作流二",
        title: "视频与上线素材制作",
        body: "制作适合 Kickstarter 页面、预热页、广告、邮件和社媒的电影感素材。",
        bullets: [
          "上线主视频，以及适配广告和社媒的短剪辑",
          "主视觉、空镜、产品细节、使用场景和创始人片段",
          "可用于 Kickstarter、落地页、广告、进度更新和提案的精选图片",
          "剪辑、调色、声音、字幕和多尺寸导出",
        ],
      },
      {
        kicker: "工作流三",
        title: "上线系统与发布节奏",
        body: "把一次拍摄整理成能发布、能复用、能复盘的上线素材库。",
        bullets: [
          "需要时配上中英文字幕",
          "按钩子、卖点和支持者类型输出多版广告",
          "上线日历和发布建议",
          "上线后的简要复盘",
        ],
      },
    ],
  },
  process: {
    title: "我们怎么帮你把产品上线。",
    subtitle: "从你的简报到可以直接上线的完整内容，流程清晰、节奏紧凑。",
    steps: [
      {
        n: "01",
        title: "明确目标",
        body: "先摸清产品、目标支持者、卖点、上线状态、时间和实际限制，再确认合作范围。",
      },
      {
        n: "02",
        title: "定下创意方向",
        body: "把上线切入角度、页面叙事、视觉参考、镜头清单、文案方向和制作计划都定下来。",
      },
      {
        n: "03",
        title: "执行拍摄",
        body: "按上线需要拍好关键场景、产品细节、创始人内容、使用场景和信任点。",
      },
      {
        n: "04",
        title: "按渠道剪辑",
        body: "输出竖版、方版和网页版，配好字幕、声音、调色和清晰的文件命名。",
      },
      {
        n: "05",
        title: "交付与复盘",
        body: "交付最终素材库、上线文案和发布建议，并给出上线后的复盘方式。",
      },
    ],
  },
  work: {
    title: "公开项目与 Kickstarter 上线素材示例。",
    subtitle:
      "看看 MIMO 能为 Kickstarter 上线做出哪些产品、创始人和上线内容。",
    viewLabel: "查看项目",
    tiers: ["视频", "社媒", "Kickstarter", "产品", "创始人", "广告", "页面素材", "双语"],
  },
  results: {
    title: "成果要实用，不靠吹。",
    subtitle:
      "我们看重的是：内容有没有把上线表达讲清楚、有没有让支持者更容易下决定、有没有帮团队省下上线准备的力气，以及有没有留下能一直用的素材。",
  },
  testimonials: {
    title: "我们常帮客户解决的几类问题。",
    subtitle:
      "真实客户参考和私密案例，确认项目匹配后再单独提供。",
    items: [
      {
        quote:
          "在把流量导去 Kickstarter 之前，得先让产品看着靠谱。",
        name: "产品创始人",
        role: "上线视频与页面素材",
      },
      {
        quote:
          "原型有了，但故事还讲不到支持者心里。",
        name: "硬件团队",
        role: "产品叙事与上线文案",
      },
      {
        quote:
          "想找一支既能拍、能剪，又能写页面文案、做双语的团队。",
        name: "Kickstarter 上线团队",
        role: "视频、页面素材与双语文案",
      },
    ],
  },
  guarantee: {
    title: "先把范围定清楚，再花预算。",
    body:
      "我们只接能做好的上线项目。交付物、时间线、拍摄需求和修改轮次都会在花钱之前写清楚；要是方向不合适，我们也会提前直说。",
    bullets: [
      "全案套餐：8,000 美元",
      "硬成本和追加项提前列明",
      "不收糊涂月费，也不做没完没了的拍摄",
      "上线前先把表达、文案和翻译过一遍",
    ],
  },
  pricing: {
    title: "高质感 Kickstarter 上线服务，报价透明。",
    subtitle:
      "可以先做一次上线诊断，也可以用冲刺套餐解决近期素材，或直接选 8,000 美元全案服务。",
    tiers: [
      {
        name: "上线诊断",
        price: "$1,500",
        period: "一次性",
        body: "帮你把产品故事、Kickstarter 页面方向、渠道状态和下一轮制作重点理一遍。",
        cta: "预约诊断",
        features: [
          "60 分钟策略沟通",
          "梳理产品故事和渠道",
          "优先镜头清单和上线角度",
          "书面下一步建议",
        ],
      },
      {
        name: "上线冲刺",
        price: "$3,000",
        period: "项目服务费",
        body: "适合想快速提升上线素材质感、但暂时用不上完整制作套餐的团队。",
        cta: "规划冲刺",
        features: [
          "创意方向和拍摄计划",
          "短视频剪辑组合",
          "字幕和钩子文案选项",
          "发布建议",
          "一轮修改",
        ],
        featured: true,
      },
      {
        name: "全案服务",
        price: "$8,000",
        period: "美元套餐",
        body: "策略、制作、剪辑、文案到上线支持一条龙，适合准备在 Kickstarter 上线的产品。",
        cta: "聊聊全案",
        features: [
          "Kickstarter 策略和制作计划",
          "上线视频和社媒剪辑",
          "精选图片和上线页面素材",
          "需要时提供中英文文案",
          "上线日历和发布复盘",
        ],
      },
    ],
  },
  contact: {
    title: "说说你要上线的产品。",
    subtitle:
      "把产品、Kickstarter 进展、时间线和需要的素材发给我们。我们会在 1 个工作日内回复，给出明确的下一步。",
    name: "称呼",
    email: "邮箱",
    company: "公司 / 产品",
    stage: "项目阶段",
    stageOptions: [
      "还在了解 Kickstarter",
      "原型已就绪",
      "正在准备上线页面",
      "即将上线",
    ],
    budget: "预算范围",
    budgetOptions: [
      "3,000 美元以内",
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
    submit: "提交需求",
    submitting: "提交中...",
    successTitle: "已收到。",
    successBody: "我们会在 1 个工作日内回复。",
    errorTitle: "暂时没提交成功。",
    errorBody: "可以直接邮件 hi@mimofb.com，我们会跟进。",
    or: "或",
    emailUs: "邮件 hi@mimofb.com",
    wechat: "微信：alligator003",
  },
  pageHeaders: {
    work: {
      kicker: "作品",
      title: "Kickstarter 上线素材与公开产品项目。",
      intro:
        "看看 MIMO 能做出哪些产品视觉和上线素材。无法公开核实的内容，我们不会包装成夸张案例；私密参考会在沟通时单独给你看。",
    },
    services: {
      kicker: "服务",
      title: "不用自己对接一堆供应商，照样做出高级的 Kickstarter 上线内容。",
      intro:
        "策略、上线视频、页面素材、社媒剪辑、本地化和上线建议，全部由一支责任清晰的团队完成。",
    },
    process: {
      kicker: "流程",
      title: "从产品简报到 Kickstarter 上线素材，路径很简单。",
      intro:
        "每一步都产出一个判断、一份交付物，或一项能直接用的上线素材，绝不为了凑内容日历而做内容。",
    },
    pricing: {
      kicker: "范围与价格",
      title: "为认真上线的产品，配清楚的套餐。",
      intro:
        "先诊断 Kickstarter 机会，做一次上线冲刺，或直接以 8,000 美元选 MIMO 全案服务。",
    },
    about: {
      kicker: "MIMO",
      title: "为即将上 Kickstarter 的产品，当一个靠谱的创意伙伴。",
      intro:
        "把电影感制作、上线策略、双语文案和实打实的上线支持结合起来，帮你的产品更专业地发布。",
    },
    contact: {
      kicker: "1 个工作日内回复",
      title: "把你的简报发过来。",
      intro:
        "告诉我们你要上线什么产品、素材打算投在哪里、大概什么时候上线。",
    },
    blog: {
      kicker: "洞察",
      title: "关于 Kickstarter 上线和产品创意的一些笔记。",
      intro:
        "写给那些想让上线内容更好看、更有效、也更可信的产品团队。",
    },
  },
  footer: {
    tagline: "高质感 Kickstarter 视频、页面素材和双语上线文案。",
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
      "MIMO 为产品团队制作上线视频、Kickstarter 页面素材、社媒短片、多版广告和双语上线文案。",
  },
} as const;

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  zh: zh as unknown as Dictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
