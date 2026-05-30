import type { Locale } from "./config";

export const siteCopy = {
  en: {
    common: {
      email: "Email",
      wechat: "WeChat",
      hongKong: "Hong Kong",
      close: "Close",
      dismiss: "Dismiss",
      backToTop: "Back to top",
      contactForm: "Open contact form",
      talkToUs: "Talk to us",
      copied: "Copied",
      loadMore: "Load more",
      mostPopular: "Most focused",
      engagement: "Engagement",
      contact: "Contact",
      campaigns: "Work",
      trackRecord: "Proof",
      adsPerformance: "Review signals",
      whatYouGet: "What you get",
      question: "Question",
      sending: "Sending...",
      back: "Back",
      subscribe: "Subscribe",
      subscribing: "Subscribing...",
    },
    liveTicker: {
      label: "What we make",
      items: [
        "Kickstarter campaign video",
        "Campaign page visuals",
        "Founder and product story",
        "Pre-launch assets",
        "Paid social creative variants",
        "English and Simplified Chinese copy",
        "Launch calendars and rollout support",
        "Photo selects for Kickstarter, ads, decks, and social",
      ],
    },
    pressLogos: {
      heading: "Launch assets built for the channels where backers decide.",
    },
    liveStats: {
      chip: "At a glance",
      title: "A lean Kickstarter launch system with clear deliverables.",
      labels: ["Full-service", "Outputs", "Languages", "Team"],
      values: ["$8K", "Video + page", "EN / 中文", "One senior team"],
      subs: ["USD package", "for Kickstarter, ads, and social", "localized, not translated", "strategy through delivery"],
      lastSync: "Updated",
      source: "source: project scope",
      agoSeconds: (n: number) => `${n}s ago`,
      agoMinutes: (n: number) => `${n}m ago`,
    },
    whyMimo: {
      chip: "Why MIMO",
      title: "Everything your launch needs, from one senior team.",
      intro:
        "No agency bloat, no vendor juggling. We own the strategy, the film, the page, and the copy, so your launch ships clear, fast, and on brand.",
      reasons: [
        {
          kicker: "Creative clarity",
          title: "The idea comes first",
          body:
            "We define the product promise, backer audience, offer, and shot list before production starts.",
        },
        {
          kicker: "Production craft",
          title: "Cinematic, but practical",
          body:
            "Polished work that fits Kickstarter, ads, web, email, decks, and sales.",
        },
        {
          kicker: "Speed",
          title: "For teams shipping this quarter",
          body:
            "Strategy, shoot, edit, subtitles, page copy, and delivery. One rhythm, one team.",
        },
        {
          kicker: "Localization",
          title: "Native English and Chinese",
          body:
            "Chinese copy is rewritten for tone and rhythm, not translated line by line.",
        },
        {
          kicker: "Conversion",
          title: "Good taste with a job",
          body:
            "Every asset needs a role: explain, attract, build trust, support backer decisions, or drive launch traffic.",
        },
        {
          kicker: "Honesty",
          title: "Real proof only",
          body:
            "Real metrics, real testimonials, real numbers. Nothing invented to decorate the page.",
        },
      ],
    },
    capacity: {
      current: "Current capacity",
      onboarding: "Onboarding",
      campaignsPerQuarter: "4 production slots per month",
      quarter: "This month",
      remaining: "slots remaining",
      guarantee: "Scope policy",
      guaranteeText: "Deliverables confirmed before production",
      cta: "Request a slot",
    },
    qrContact: {
      kicker: "Direct contact",
      title: "Scan, tap, or paste.",
      intro:
        "Send the brief by email or WeChat. Include your product, Kickstarter status, channel, timeline, and target launch date if you have one.",
      wechatKicker: "WeChat",
      wechatLabel: "WeChat ID",
      wechatMobile: "Open WeChat",
      emailKicker: "Email",
      emailLabel: "Email address",
      emailMobile: "Compose email",
      scanHint: "Scan with your phone camera or WeChat to start the conversation.",
      reply: "Hong Kong · UTC+8 · reply within one business day",
    },
    proofGallery: {
      kicker: "Visual proof",
      title: "Real assets beat inflated claims.",
      intro:
        "Selected public product visuals and campaign asset formats. We share private references only when relevant and approved.",
    },
    campaignMarquee: {
      kicker: "Selected work",
      title: "Public product projects and Kickstarter-style systems MIMO can build around.",
      intro:
        "Names shown here are public references. Private client work stays private unless approved.",
    },
    compare: {
      chip: "Compare scopes",
      title: "See how different content needs change the package.",
      intro:
        "A prototype, pre-launch list, and live campaign do not need the same assets. The system adapts to the launch stage.",
      selectors: ["Scope A", "Scope B"],
      rows: ["Category", "Core output", "Primary use", "Best channel"],
      note: "The right package is based on usage, timeline, and production complexity.",
      caseStudy: "details",
    },
    pushJourney: {
      chip: "Start to finish",
      title: "From product brief to Kickstarter-ready assets.",
      intro:
        "Six practical stages. Each one creates something the team can approve, use, or learn from.",
      stages: [
        {
          weeks: "Step 1",
          title: "Position the content",
          body:
            "Clarify backer audience, offer, channel, tone, and the campaign outcome the content needs to support.",
          outputs: ["Creative brief", "Page pillars", "Backer notes", "Message angle"],
        },
        {
          weeks: "Step 2",
          title: "Design the shoot",
          body:
            "Turn the strategy into a shot list, scene plan, production needs, and approval path.",
          outputs: ["Shot list", "Mood direction", "Location needs", "Schedule"],
        },
        {
          weeks: "Step 3",
          title: "Capture the assets",
          body:
            "Shoot the main scenes, product details, use cases, founder-led material, and proof moments.",
          outputs: ["Video footage", "Photo selects", "B-roll", "Audio notes"],
        },
        {
          weeks: "Step 4",
          title: "Cut by channel",
          body:
            "Edit each asset for the place it will actually run: Kickstarter, Reels, TikTok, Shorts, ads, site, deck, or email.",
          outputs: ["Vertical edits", "Web cuts", "Ad variants", "Subtitles"],
        },
        {
          weeks: "Step 5",
          title: "Write and localize",
          body:
            "Prepare captions, hooks, CTA lines, page copy, and Chinese copy where the campaign needs it.",
          outputs: ["Caption set", "Hook options", "Page copy", "Chinese copy"],
        },
        {
          weeks: "Step 6",
          title: "Deliver and review",
          body:
            "Package the files, publishing notes, and a simple read on what to improve after launch goes live.",
          outputs: ["Asset library", "Launch notes", "File map", "Review plan"],
        },
      ],
    },
    research: {
      kicker: "How we prepare",
      title: "The work starts before the camera comes out.",
      intro:
        "A premium result depends on what gets clarified before production.",
      deliverablesLabel: "Deliverables",
      steps: [
        {
          title: "Brand and audience read",
          body:
            "We look at the product, current campaign material, backer language, channels, and visual gaps.",
          deliverables: ["Launch audit", "Backer notes", "Channel read", "Visual gap list"],
        },
        {
          title: "Offer and story angle",
          body:
            "We decide what the campaign needs to say, why it matters, and how direct the CTA should be.",
          deliverables: ["Core message", "Proof points", "Hook bank", "CTA direction"],
        },
        {
          title: "Production planning",
          body:
            "We identify what to shoot, where to shoot, what props or people are needed, and what can be reused.",
          deliverables: ["Shot list", "Schedule", "Asset map", "Usage plan"],
        },
        {
          title: "Localization review",
          body:
            "If Chinese copy is needed, we rewrite for natural tone instead of matching English line by line.",
          deliverables: ["CN tone notes", "Caption variants", "Terminology", "Final copy check"],
        },
      ],
    },
    designSystem: {
      kicker: "How we design",
      title: "Every asset needs a job.",
      intro:
        "Premium content that makes the next decision easier.",
      sampleLabel: "Example asset types",
      stages: [
        {
          title: "Campaign hero content",
          body:
            "The clearest version of the product, offer, proof, and founder story.",
        },
        {
          title: "Social cuts",
          body:
            "Short edits built around hooks, attention, pacing, captions, and platform fit.",
        },
        {
          title: "Proof assets",
          body:
            "Product details, use cases, behind-the-scenes, backer context, and trust builders.",
        },
        {
          title: "Copy system",
          body:
            "Captions, CTA lines, Kickstarter page copy, bilingual wording, and usage notes.",
        },
      ],
    },
    network: {
      kicker: "Production network",
      title: "The practical pieces behind polished content.",
      intro:
        "A good shoot depends on planning, people, locations, props, post-production, and distribution discipline.",
      pools: [
        ["Creative direction", "Strategy first", "Concept, tone, audience, and offer before production."],
        ["Production", "Lean crew", "Practical shooting plans for products, founders, prototypes, and use cases."],
        ["Editing", "Launch-first", "Cuts built for Kickstarter, vertical, square, web, paid social, and presentation use."],
        ["Copy", "Bilingual", "English and Simplified Chinese captions, headlines, and CTA lines."],
        ["Photography", "Useful selects", "Images for Kickstarter, web, ads, social, updates, and sales decks."],
        ["Rollout", "Publishing support", "Launch calendar, file naming, and channel-specific recommendations."],
        ["Performance", "Review notes", "Simple reads on retention, clicks, saves, replies, pledges, and inquiries."],
        ["Privacy", "Client control", "Private examples are shared only when approved and relevant."],
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Questions before you book.",
      intro: "Send anything more specific with the brief. We answer directly.",
      items: [
        ["What does the $8,000 package include?", "Kickstarter strategy, production planning, shoot execution, editing, subtitles, photo selects, English copy, Simplified Chinese copy when needed, launch calendar support, and rollout review."],
        ["Is ad spend included?", "No. The $8,000 covers the service. Additional costs (ads, locations, talent, props, travel, paid distribution) are approved separately."],
        ["Do you build Kickstarter pages directly?", "We create the video, visuals, copy, structure, and asset library. Page implementation depends on your platform setup and can be scoped separately."],
        ["Can you handle Chinese copy?", "Yes. Simplified Chinese is rewritten for native tone. It is not a direct machine translation from English."],
        ["How fast can a project move?", "Most focused projects need 2-4 weeks depending on shoot complexity, approvals, and how quickly product assets are ready."],
        ["Do you guarantee views or sales?", "No guarantees on numbers we cannot control. We deliver high-quality assets, clear messaging, and a rollout system that gives your content a serious chance."],
        ["Can you share private client examples?", "When relevant and approved, yes. Some product launch work cannot be shown publicly."],
        ["How do we start?", "Send the product, Kickstarter status, timeline, channels, and budget range. We reply within one business day."],
      ],
    },
    quiz: {
      chip: "Project fit · 60 seconds",
      title: "Three questions. One clear next step.",
      intro:
        "This helps us recommend an audit, sprint, full-service package, or a better path.",
      questions: ["What do you need most?", "What kind of product is it?", "What budget range fits?"],
      options: [
        ["Campaign video", "Kickstarter page assets", "Paid social cuts", "Founder-led videos"],
        ["Consumer tech", "Design product", "Smart home", "Wearable", "Lifestyle product", "Other"],
        ["Under $3k", "$3k sprint", "$8k full service", "$10k+ campaign or monthly plan"],
      ],
      emailTitle: "Where should we send the answer?",
      emailIntro: "A clear yes, no, or recommended next step within one business day.",
      emailPlaceholder: "you@yourproduct.com",
      submit: "Get my answer",
      doneTitle: "Received. We will reply.",
      doneBody: "We will send a clear next step within one business day.",
      summaryLabels: ["Need", "Business", "Budget"],
    },
    pledgeDemo: {
      chip: "Interactive demo · launch package",
      title: "Pick a package. See how the launch logic changes.",
      intro:
        "Different launch stages need different asset mixes. The right scope depends on usage, pace, and proof.",
      pledgeLabel: "Package",
      limited: "Best for",
      unlimited: "Flexible",
      claimed: "ready",
      detailLabel: "Selected package",
      save: "Scope",
      button: "Plan this package",
      note: "Demo only. Final scope depends on location, shoot complexity, usage, and approvals.",
      tiers: [
        ["Pre-Launch Starter", ["Short-form edit set", "Caption options", "Posting notes", "One focused shoot plan"]],
        ["Kickstarter Launch Kit", ["Campaign video", "Paid social variants", "Page visuals", "Bilingual copy support"]],
        ["Product Proof Set", ["Use-case scenes", "Founder clips", "Photo selects", "Feature modules"]],
        ["Full-Service Launch", ["Strategy", "Production", "Editing", "Localization", "Rollout review"]],
      ],
    },
    comparison: {
      kicker: "DIY vs MIMO",
      title: "What changes when one team owns the Kickstarter launch assets.",
      intro:
        "Same product. Better creative direction, cleaner production, and more usable launch assets.",
      headers: ["Workstream", "Doing it yourself", "With MIMO"],
      rows: [
        ["Creative direction", "Shoot first and decide later", "Campaign message, shot list, and usage mapped before production"],
        ["Video output", "One nice edit", "Multiple channel-specific cuts with subtitles"],
        ["Social copy", "Captions written last minute", "Hook, caption, and CTA options prepared with the edits"],
        ["Chinese localization", "Direct translation", "Native Simplified Chinese rewrite"],
        ["Asset reuse", "Files scattered across chats", "Organized library for Kickstarter, web, ads, social, and sales"],
        ["Production day", "Unclear scenes and missed shots", "Lean shoot plan with required moments covered"],
        ["Rollout", "Post when there is time", "Launch calendar and publishing recommendations"],
        ["Claims", "Risky or vague language", "Cleaner wording that stays believable"],
      ],
    },
    origins: {
      kicker: "About MIMO",
      title: "We make launches look as good as the product inside.",
      body1:
        "MIMO works where creative taste meets launch pressure. Our job is content that carries your product across Kickstarter, social, web, ads, and sales.",
      body2:
        "One team owns strategy, production, editing, bilingual copy, and rollout. Direct language, polished visuals, claims you can stand behind.",
      awardKicker: "Positioning",
      awardText: "Premium creative partner for Kickstarter video, page assets, and launch systems",
      highlights: [
        ["Focus", "Video · Page · Copy", "A compact service for teams preparing a sharper product launch."],
        ["Markets", "EN · 中文", "English and Simplified Chinese copy shaped for native tone."],
        ["Clients", "Products · Founders · Teams", "Built for launches where presentation affects trust."],
        ["Standard", "Clear scope", "No vague retainers, invented proof, or inflated case claims."],
      ],
    },
    founder: {
      badge: "MIMO · Hong Kong",
      kicker: "The team",
      title: "A small creative team with production discipline.",
      body:
        "MIMO combines strategy, video production, editing, campaign copy, bilingual localization, and practical rollout support for product teams preparing to launch.",
      linkedin: "LinkedIn",
    },
    founderSlack: {
      chip: "References",
      title: "Private examples are handled carefully.",
      body:
        "Some client work cannot be shown publicly. When fit is confirmed, we can share approved references that match your category.",
      cta: "Request references",
      note: "Shared only when relevant and approved.",
      channelLabel: "Reference pool",
      more: "+ private examples by category",
    },
    videoTestimonials: {
      chip: "Case notes",
      title: "Selected public visuals and case notes.",
      intro:
        "Public project visuals and the kind of launch system they represent. Private references are shared only when approved.",
    },
    roi: {
      chip: "Launch fit",
      title: "Estimate the launch package your project likely needs.",
      intro:
        "A planning tool based on product type, asset volume, and launch usage needs. It is not a revenue forecast.",
      category: "Product type",
      retailPrice: "Launch assets needed",
      audience: "Channels to support",
      estimated: "Likely scope",
      rangeNote: "Estimate based on asset volume, shoot complexity, localization, and rollout needs.",
      unlock: "Unlock recommendation",
      unlocking: "Unlocking...",
      emailPlaceholder: "you@yourproduct.com",
      emailNote: "We email the recommendation and practical next steps. No spam.",
      sent: "Sent to your inbox.",
      unlocked: "Recommendation unlocked.",
      validate: "Want us to scope this properly? Book a 30-minute call.",
      book: "Book a call",
    },
    socialProof: {
      label: "Launch proof",
    },
    exitIntent: {
      aria: "Kickstarter brief checklist",
      before: "Before you go",
      title: "Kickstarter brief checklist.",
      body:
        "A concise checklist for planning a Kickstarter shoot: goals, page sections, channels, scenes, approvals, captions, localization, and delivery.",
      placeholder: "you@yourproduct.com",
      submit: "Send me the checklist",
      note: "No spam. One email. Unsubscribe anytime.",
      sentTitle: "Checklist on its way.",
      sentBody: "Check your inbox in the next minute.",
    },
    mobileCta: {
      wechat: "Open WeChat",
      cta: "Start a project",
    },
    floatingDock: {
      contactForm: "Open contact form",
      open: "Talk to us",
      close: "Close",
      openMenu: "Open contact menu",
      closeMenu: "Close contact menu",
    },
    calModal: {
      label: "Book a Kickstarter launch consult",
      title: "Book a 30-minute Kickstarter launch consult",
    },
    blog: {
      minRead: "min read",
      readPost: "Read post",
      back: "Back to insights",
      ctaKicker: "Want this in your inbox?",
      ctaTitle: "Practical launch notes for premium product teams.",
      ctaButton: "Subscribe",
    },
    workDetail: {
      back: "Back to all work",
      operated: "Public project reference",
      view: "View project page",
      stats: ["Project type", "Public link", "Creative role"],
      operator: "MIMO · Kickstarter content and launch assets",
      resultTitle: "Campaign result",
      raised: "Raised",
      backers: "Backers",
      funded: "Funded",
      goal: "Goal",
      highlights: "Product highlights",
      dataNote: "Public figures from the live Kickstarter campaign page.",
      howTitle: "How MIMO would structure this launch system",
      bullets: [
        "Clarify the backer audience, offer, and proof",
        "Build a shot list for hero, detail, and social cuts",
        "Edit assets by channel instead of one-size-fits-all",
        "Write captions and CTA lines in the right tone",
        "Package files for Kickstarter, web, ads, social, and sales use",
      ],
      prompt: "Want this level of launch content for your product?",
      start: "Start a conversation",
      more: "More public references:",
    },
  },
  zh: {
    common: {
      email: "邮箱",
      wechat: "微信",
      hongKong: "香港",
      close: "关闭",
      dismiss: "关闭",
      backToTop: "返回顶部",
      contactForm: "打开联系表单",
      talkToUs: "联系我们",
      copied: "已复制",
      loadMore: "加载更多",
      mostPopular: "最受关注",
      engagement: "合作方式",
      contact: "联系",
      campaigns: "作品",
      trackRecord: "实力证明",
      adsPerformance: "复盘信号",
      whatYouGet: "你能拿到什么",
      question: "问题",
      sending: "发送中...",
      back: "返回",
      subscribe: "订阅",
      subscribing: "订阅中...",
    },
    liveTicker: {
      label: "我们做什么",
      items: [
        "Kickstarter 上线视频",
        "众筹页面视觉",
        "创始人与产品故事",
        "预热期素材",
        "投放广告创意（多版本）",
        "英文与简体中文文案",
        "上线排期与发布支持",
        "适配 Kickstarter、广告、提案与社媒的图片",
      ],
    },
    pressLogos: {
      heading: "为支持者真正做决定的渠道而打造的上线素材。",
    },
    liveStats: {
      chip: "快速了解",
      title: "一套精简的 Kickstarter 上线系统，交付物一目了然。",
      labels: ["全案服务", "交付", "语言", "团队"],
      values: ["$8K", "视频 + 页面", "EN / 中文", "一支资深团队"],
      subs: ["美元套餐", "适配 Kickstarter、广告与社媒", "本地化，不是直译", "从策略到交付"],
      lastSync: "更新于",
      source: "来源：项目范围",
      agoSeconds: (n: number) => `${n} 秒前`,
      agoMinutes: (n: number) => `${n} 分钟前`,
    },
    whyMimo: {
      chip: "为什么选 MIMO",
      title: "上线需要的一切，交给一支资深团队。",
      intro:
        "没有臃肿的代理流程，也不用对接一堆供应商。策略、拍摄、页面、文案我们一手包办，让你的上线表达清晰、节奏更快、风格统一。",
      reasons: [
        {
          kicker: "创意清晰",
          title: "先想清楚，再开拍",
          body:
            "开拍前就把产品承诺、目标支持者、卖点和分镜清单定下来。",
        },
        {
          kicker: "制作质感",
          title: "有电影感，但不脱离实际",
          body:
            "内容既要好看，也要用得上 Kickstarter、广告、网站、邮件、提案和销售沟通。",
        },
        {
          kicker: "节奏",
          title: "适合本季度就要上线的团队",
          body:
            "策略、拍摄、剪辑、字幕、页面文案到交付，在同一个节奏里一气呵成。",
        },
        {
          kicker: "本地化",
          title: "中英文都地道",
          body:
            "中文文案按语感和场景重写，不是逐字硬翻英文。",
        },
        {
          kicker: "转化意识",
          title: "审美要派上用场",
          body:
            "每个素材都得有用：把产品讲清楚、吸引注意、建立信任、帮支持者做决定，或者带来上线流量。",
        },
        {
          kicker: "真实",
          title: "只摆真实的背书",
          body:
            "只用真实数据和真实案例，绝不编造评价、奖项或效果数字。",
        },
      ],
    },
    capacity: {
      current: "当前产能",
      onboarding: "每月承接",
      campaignsPerQuarter: "每月 4 个制作名额",
      quarter: "本月",
      remaining: "个名额剩余",
      guarantee: "范围原则",
      guaranteeText: "开工前先确认交付物",
      cta: "申请名额",
    },
    qrContact: {
      kicker: "直接联系",
      title: "扫码、点击或复制。",
      intro:
        "用邮件或微信把项目情况发给我们。说明产品、Kickstarter 进度、渠道、时间线，以及预计上线日期（如果已经定了）。",
      wechatKicker: "微信",
      wechatLabel: "微信号",
      wechatMobile: "打开微信",
      emailKicker: "邮箱",
      emailLabel: "邮箱地址",
      emailMobile: "写邮件",
      scanHint: "用手机相机或微信扫一扫，直接开聊。",
      reply: "香港 · UTC+8 · 1 个工作日内回复",
    },
    proofGallery: {
      kicker: "视觉证明",
      title: "真实素材，胜过空口承诺。",
      intro:
        "这里展示的是公开的产品视觉和上线素材样式。私密案例只在相关且获授权时才分享。",
    },
    campaignMarquee: {
      kicker: "精选作品",
      title: "MIMO 可以围绕这类公开产品和 Kickstarter 风格的上线系统来做素材。",
      intro:
        "这里列出的都是公开参考。未经授权的私密客户案例不会公开展示。",
    },
    compare: {
      chip: "套餐对比",
      title: "不同的上线需求，对应不同的套餐。",
      intro:
        "做原型、攒预热名单、还是正式上线，需要的素材都不一样。套餐会跟着上线阶段走。",
      selectors: ["套餐 A", "套餐 B"],
      rows: ["类别", "核心交付", "主要用途", "适合渠道"],
      note: "选哪个套餐，看你的使用场景、时间线和制作复杂度。",
      caseStudy: "详情",
    },
    pushJourney: {
      chip: "从开始到交付",
      title: "从产品简述，到 Kickstarter 可直接用的上线素材。",
      intro:
        "六个落地阶段，每一步都产出能确认、能上手用、或者能复盘的东西。",
      stages: [
        {
          weeks: "第 1 步",
          title: "定位上线素材",
          body:
            "明确目标支持者、卖点、渠道、调性，以及素材要支撑的上线目标。",
          outputs: ["创意简述", "页面板块", "支持者画像", "信息切入点"],
        },
        {
          weeks: "第 2 步",
          title: "设计拍摄方案",
          body:
            "把策略落成分镜清单、场景规划、制作需求和审批流程。",
          outputs: ["分镜清单", "视觉方向", "场地需求", "拍摄排期"],
        },
        {
          weeks: "第 3 步",
          title: "拍摄素材",
          body:
            "拍主场景、产品细节、使用场景、创始人出镜，以及能建立信任的关键画面。",
          outputs: ["视频素材", "图片精选", "空镜素材", "现场录音"],
        },
        {
          weeks: "第 4 步",
          title: "按渠道剪辑",
          body:
            "针对实际投放的位置分别出片：Kickstarter、Reels、TikTok、Shorts、广告、网站、提案或邮件。",
          outputs: ["竖版剪辑", "网页版本", "广告多版本", "字幕"],
        },
        {
          weeks: "第 5 步",
          title: "文案与本地化",
          body:
            "写好字幕文案、开场抓人的话术、转化引导、页面文案，以及需要的地方配上中文。",
          outputs: ["字幕文案", "开场话术", "页面文案", "中文文案"],
        },
        {
          weeks: "第 6 步",
          title: "交付与复盘",
          body:
            "打包好文件和发布说明，再给出上线后该盯哪些指标、怎么优化的建议。",
          outputs: ["素材库", "上线说明", "文件清单", "复盘计划"],
        },
      ],
    },
    research: {
      kicker: "我们怎么准备",
      title: "好内容，从开机之前就开始了。",
      intro:
        "真正决定质感的，是开拍前有没有把问题想透。",
      deliverablesLabel: "交付物",
      steps: [
        {
          title: "品牌与受众摸底",
          body:
            "把产品、现有上线素材、支持者的表达习惯、渠道情况和视觉短板都摸一遍。",
          deliverables: ["上线诊断", "支持者画像", "渠道判断", "视觉短板"],
        },
        {
          title: "卖点与叙事角度",
          body:
            "定清楚上线要讲什么、为什么值得关注，以及转化引导该做得多直接。",
          deliverables: ["核心信息", "证明点", "话术清单", "转化引导方向"],
        },
        {
          title: "制作计划",
          body:
            "确认拍什么、在哪拍、需要哪些人和道具，以及哪些素材能复用。",
          deliverables: ["分镜清单", "排期", "素材清单", "使用计划"],
        },
        {
          title: "本地化审校",
          body:
            "需要中文时，按本地语感和场景重写，不跟着英文逐句翻。",
          deliverables: ["中文调性", "字幕多版本", "术语表", "终稿校对"],
        },
      ],
    },
    designSystem: {
      kicker: "我们怎么设计",
      title: "每个素材，都得有自己的活儿。",
      intro:
        "好看的内容，最终要让支持者更容易做出下一步决定。",
      sampleLabel: "内容类型示例",
      stages: [
        {
          title: "上线主视觉内容",
          body:
            "把产品、卖点、证明点和创始人故事讲得最清楚的那一版。",
        },
        {
          title: "社媒短片",
          body:
            "围绕开场话术、节奏、字幕和各平台习惯剪出来的短片。",
        },
        {
          title: "信任素材",
          body:
            "产品细节、使用场景、幕后花絮、支持者语境，以及能加分信任感的内容。",
        },
        {
          title: "文案系统",
          body:
            "字幕、转化引导、Kickstarter 页面文案、双语表达和使用说明。",
        },
      ],
    },
    network: {
      kicker: "制作网络",
      title: "精致内容背后，那些实打实的环节。",
      intro:
        "一次好的拍摄，靠的是计划、人员、场地、道具、后期和发布上的纪律。",
      pools: [
        ["创意方向", "策略先行", "先把概念、调性、受众和卖点定下来，再开拍。"],
        ["制作执行", "精简团队", "为产品、创始人、原型和使用场景量身定的实拍方案。"],
        ["剪辑", "上线优先", "适配 Kickstarter、竖版、方版、网页、广告和提案。"],
        ["文案", "中英双语", "英文与简体中文的字幕、标题和转化引导。"],
        ["图片", "拿来就能用", "适配 Kickstarter、网站、广告、社媒、项目更新和销售材料。"],
        ["上线", "发布支持", "上线排期、文件命名和分渠道建议。"],
        ["复盘", "清晰记录", "盯住留存、点击、收藏、回复、支持和咨询。"],
        ["隐私", "客户说了算", "私密案例只在相关且获授权时才分享。"],
      ],
    },
    faq: {
      kicker: "常见问题",
      title: "预约前，先看看这些。",
      intro: "更具体的问题，连同项目简述一起发来就行，我们会直接回答。",
      items: [
        ["8,000 美元全案套餐包含什么？", "Kickstarter 策略、制作计划、拍摄执行、剪辑、字幕、图片精选、英文文案、需要时的简体中文文案、上线排期建议，以及上线后复盘。"],
        ["广告投放费用包含在内吗？", "不包含。8,000 美元只含服务费。广告投放、场地、演员、道具、差旅和付费分发，都另行单独确认。"],
        ["你们会直接帮我搭 Kickstarter 页面吗？", "我们负责视频、视觉、文案、结构和素材库。页面具体怎么搭，取决于你的平台设置，可以单独报价确认范围。"],
        ["中文文案够地道吗？", "够。简体中文是按本地语感重写的，不是机器直译那种翻译腔。"],
        ["一个项目最快多久能做完？", "多数项目 2-4 周，具体看拍摄复杂度、审批速度，以及产品素材准备得有多齐。"],
        ["能保证播放量或销量吗？", "不保证。我们不会承诺自己控制不了的结果。但我们交付的是高质量素材、清晰的表达和一套靠谱的上线系统，让你的内容真正有机会出成绩。"],
        ["能看一下私密客户案例吗？", "相关且获授权时可以。有些上线项目确实不方便公开展示。"],
        ["怎么开始合作？", "把产品、Kickstarter 进度、时间线、渠道和预算范围发给我们，1 个工作日内回复。"],
      ],
    },
    quiz: {
      chip: "项目匹配 · 60 秒",
      title: "三个问题，给你一个明确的下一步。",
      intro:
        "帮我们快速判断：你需要的是诊断、内容冲刺、全案服务，还是另一条更合适的路。",
      questions: ["你最需要什么？", "产品是什么类型？", "预算大概多少？"],
      options: [
        ["上线视频", "Kickstarter 页面素材", "广告短片", "创始人出镜视频"],
        ["消费电子", "设计产品", "智能家居", "可穿戴", "生活方式产品", "其他"],
        ["3,000 美元以下", "3,000 美元冲刺", "8,000 美元全案", "10,000 美元以上上线或月度方案"],
      ],
      emailTitle: "结果发到哪个邮箱？",
      emailIntro: "我们会在 1 个工作日内明确答复：接、不接，或者建议你下一步怎么走。",
      emailPlaceholder: "you@yourproduct.com",
      submit: "获取建议",
      doneTitle: "收到，我们会尽快回复。",
      doneBody: "我们会在 1 个工作日内给你一个明确的下一步。",
      summaryLabels: ["需求", "业务", "预算"],
    },
    pledgeDemo: {
      chip: "互动演示 · 上线套餐",
      title: "选个套餐，看看上线思路怎么跟着变。",
      intro:
        "不同的上线阶段，需要的素材组合也不一样。选哪个，看你的使用场景、节奏和背书需求。",
      pledgeLabel: "套餐",
      limited: "适合",
      unlimited: "灵活",
      claimed: "已规划",
      detailLabel: "所选套餐",
      save: "范围",
      button: "规划这个套餐",
      note: "仅为演示。最终范围取决于场地、拍摄复杂度、使用授权和审批。",
      tiers: [
        ["预热起步包", ["一组短视频剪辑", "字幕选项", "发布说明", "一次集中拍摄计划"]],
        ["Kickstarter 上线包", ["上线视频", "广告多版本", "页面视觉", "双语文案支持"]],
        ["产品证明素材包", ["使用场景", "创始人片段", "图片精选", "功能模块"]],
        ["全案上线系统", ["策略", "制作", "剪辑", "本地化", "上线复盘"]],
      ],
    },
    comparison: {
      kicker: "自己做 vs MIMO",
      title: "Kickstarter 上线素材交给一支团队来做，差别在哪。",
      intro:
        "同一个产品，创意方向、制作的清晰度和素材的可用度，会差出一截。",
      headers: ["环节", "自己做", "交给 MIMO"],
      rows: [
        ["创意方向", "先拍了再说", "开拍前就把上线表达、分镜和用途都定好"],
        ["视频成片", "一个好看的剪辑", "多套按渠道适配、带字幕的版本"],
        ["社媒文案", "临发前才赶", "开场话术、字幕和转化引导，跟着剪辑一起备好"],
        ["中文本地化", "直接翻", "按中文语感重新写过"],
        ["素材复用", "文件散落在各个聊天里", "整理成一套素材库，Kickstarter、网站、广告、社媒、销售都能用"],
        ["拍摄当天", "场景没想清，容易漏拍", "精简拍摄计划，把该拍的关键画面都覆盖到"],
        ["上线发布", "有空再发", "上线排期加发布建议"],
        ["表达分寸", "容易过度承诺或者太空", "更清楚，也更经得起推敲"],
      ],
    },
    origins: {
      kicker: "关于 MIMO",
      title: "让上线，配得上产品本身。",
      body1:
        "MIMO 做的事，介于创意审美和上线压力之间。我们的任务，是做出真正撑得起你产品的内容，覆盖 Kickstarter、社媒、网站、广告和销售沟通。",
      body2:
        "一支团队全包策略、拍摄、剪辑、双语文案和上线支持。表达直接、视觉精致，每一句话都经得起推敲。",
      awardKicker: "定位",
      awardText: "专做 Kickstarter 视频、页面素材与上线系统的高端创意伙伴",
      highlights: [
        ["重点", "视频 · 页面 · 文案", "为正在筹备产品上线的团队，提供一套紧凑的服务。"],
        ["语言", "EN · 中文", "英文和简体中文都按本地语感来处理。"],
        ["客户", "产品 · 创始人 · 团队", "适合那种呈现方式会直接影响信任的上线项目。"],
        ["标准", "范围清楚", "不搞模糊月费，不编造背书，不夸大案例。"],
      ],
    },
    founder: {
      badge: "MIMO · 香港",
      kicker: "团队",
      title: "一支讲制作纪律的小型创意团队。",
      body:
        "MIMO 把策略、视频制作、剪辑、上线文案、双语本地化和实际发布支持打通，帮筹备上线的产品团队，做出更高端、也更好用的内容。",
      linkedin: "LinkedIn",
    },
    founderSlack: {
      chip: "参考案例",
      title: "私密案例，我们会谨慎处理。",
      body:
        "有些客户内容不方便公开展示。确认合适之后，我们可以分享和你品类相关、且已获授权的参考。",
      cta: "申请参考案例",
      note: "仅在相关且获授权时分享。",
      channelLabel: "参考库",
      more: "+ 按品类提供私密案例",
    },
    videoTestimonials: {
      chip: "案例笔记",
      title: "公开视觉参考与案例笔记。",
      intro:
        "这里展示公开项目的视觉，以及它们代表的那类上线系统。私密参考只在获授权后分享。",
    },
    roi: {
      chip: "内容匹配",
      title: "估算一下，你的项目大概需要哪类上线套餐。",
      intro:
        "一个基于产品类型、素材数量和上线使用场景的规划工具，不是营收预测。",
      category: "产品类型",
      retailPrice: "需要的上线素材量",
      audience: "要支持的渠道",
      estimated: "大致范围",
      rangeNote: "估算依据：素材数量、拍摄复杂度、本地化和上线需求。",
      unlock: "解锁建议",
      unlocking: "解锁中...",
      emailPlaceholder: "you@yourproduct.com",
      emailNote: "我们会把建议和下一步发到你邮箱，不发垃圾邮件。",
      sent: "已发送到你邮箱。",
      unlocked: "建议已解锁。",
      validate: "想认真把范围定下来？约个 30 分钟聊聊。",
      book: "预约沟通",
    },
    socialProof: {
      label: "上线证明",
    },
    exitIntent: {
      aria: "Kickstarter 上线清单",
      before: "走之前",
      title: "Kickstarter 上线清单。",
      body:
        "一份简洁清单，帮你把 Kickstarter 拍摄理顺：目标、页面板块、渠道、场景、审批、字幕、本地化和交付。",
      placeholder: "you@yourproduct.com",
      submit: "把清单发给我",
      note: "不发垃圾邮件，就一封邮件，随时可退订。",
      sentTitle: "清单已经发出。",
      sentBody: "一分钟内查收你的邮箱。",
    },
    mobileCta: {
      wechat: "打开微信",
      cta: "开始项目",
    },
    floatingDock: {
      contactForm: "打开联系表单",
      open: "联系我们",
      close: "关闭",
      openMenu: "打开联系菜单",
      closeMenu: "关闭联系菜单",
    },
    calModal: {
      label: "预约 Kickstarter 上线沟通",
      title: "预约 30 分钟 Kickstarter 上线沟通",
    },
    blog: {
      minRead: "分钟阅读",
      readPost: "阅读全文",
      back: "返回洞察",
      ctaKicker: "想持续收到这些内容？",
      ctaTitle: "写给产品团队的实用上线笔记。",
      ctaButton: "订阅",
    },
    workDetail: {
      back: "返回全部作品",
      operated: "公开项目参考",
      view: "查看项目页面",
      stats: ["项目类型", "公开链接", "创意角色"],
      operator: "MIMO · Kickstarter 内容与上线素材",
      resultTitle: "众筹结果",
      raised: "筹集金额",
      backers: "支持者",
      funded: "达成率",
      goal: "目标",
      highlights: "产品亮点",
      dataNote: "金额按公开众筹数据换算为人民币（约 1 美元 = 7.2 元）。",
      howTitle: "MIMO 会怎么搭这套上线系统",
      bullets: [
        "先把目标支持者、卖点和证明点理清楚",
        "为主视觉、产品细节和社媒短片规划分镜",
        "按渠道分别出片，不是一个版本到处发",
        "写出调性对路的字幕和转化引导",
        "整理成 Kickstarter、网站、广告、社媒和销售都能用的素材库",
      ],
      prompt: "想让你的产品，也有这种上线质感？",
      start: "开始沟通",
      more: "更多公开参考：",
    },
  },
} as const;

export function getSiteCopy(locale: Locale) {
  return siteCopy[locale] ?? siteCopy.en;
}
