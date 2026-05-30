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
      mostPopular: "重点方案",
      engagement: "合作方式",
      contact: "联系",
      campaigns: "作品",
      trackRecord: "证明",
      adsPerformance: "复盘信号",
      whatYouGet: "交付物",
      question: "问题",
      sending: "发送中...",
      back: "返回",
      subscribe: "订阅",
      subscribing: "订阅中...",
    },
    liveTicker: {
      label: "我们制作",
      items: [
        "Kickstarter 上线视频",
        "上线页面视觉",
        "创始人与产品故事",
        "预热上线素材",
        "广告创意变体",
        "英文与简体中文文案",
        "上线日历与发布支持",
        "适合 Kickstarter、广告、提案与社媒的图片",
      ],
    },
    pressLogos: {
      heading: "为支持者做决定的渠道而制作",
    },
    liveStats: {
      chip: "快速了解",
      title: "交付清楚的精简 Kickstarter 上线系统。",
      labels: ["全案服务", "输出", "语言", "团队"],
      values: ["$8K", "视频 + 页面", "EN / 中文", "一支资深团队"],
      subs: ["美元服务包", "适配 Kickstarter、广告和社媒", "本地化，不直译", "从策略到交付"],
      lastSync: "更新于",
      source: "来源：项目范围",
      agoSeconds: (n: number) => `${n} 秒前`,
      agoMinutes: (n: number) => `${n} 分钟前`,
    },
    whyMimo: {
      chip: "为什么选 MIMO",
      title: "上线所需的一切，交给一支资深团队。",
      intro:
        "没有冗余的代理流程，也无需协调多个供应商。策略、拍摄、页面、文案我们全程负责，让你的上线表达清晰、节奏更快、风格统一。",
      reasons: [
        {
          kicker: "创意清晰",
          title: "先有想法，再拍摄",
          body:
            "拍摄前先明确产品承诺、支持者受众、表达重点和镜头清单。",
        },
        {
          kicker: "制作质感",
          title: "电影感，但不脱离实际",
          body:
            "内容要好看，也要适配 Kickstarter、广告、网站、邮件、提案和销售沟通。",
        },
        {
          kicker: "节奏",
          title: "适合正在运营的团队",
          body:
            "策略、拍摄、剪辑、字幕、页面文案与交付，在同一个项目节奏里推进。",
        },
        {
          kicker: "本地化",
          title: "英文与中文都自然",
          body:
            "中文文案按语感和场景重写，不逐字翻译英文。",
        },
        {
          kicker: "转化意识",
          title: "审美要有用",
          body:
            "每个素材都要承担一个作用：解释、吸引、建立信任、支持决策或带来上线流量。",
        },
        {
          kicker: "真实",
          title: "不做夸张证明",
          body:
            "只用真实数据与案例，不编造评价、奖项或效果数字。",
        },
      ],
    },
    capacity: {
      current: "当前产能",
      onboarding: "每月承接",
      campaignsPerQuarter: "4 个制作名额",
      quarter: "本月",
      remaining: "个名额剩余",
      guarantee: "范围原则",
      guaranteeText: "制作前确认交付物",
      cta: "申请名额",
    },
    qrContact: {
      kicker: "直接联系",
      title: "扫码、点击或复制。",
      intro:
        "通过邮件或微信发送项目简述。请附上产品、Kickstarter 状态、渠道、时间线与预计上线日期。",
      wechatKicker: "微信",
      wechatLabel: "微信号",
      wechatMobile: "打开微信",
      emailKicker: "邮箱",
      emailLabel: "邮箱地址",
      emailMobile: "写邮件",
      scanHint: "用手机相机或微信扫码开始沟通。",
      reply: "香港 · UTC+8 · 1 个工作日内回复",
    },
    proofGallery: {
      kicker: "视觉证明",
      title: "真实素材比夸张承诺更重要。",
      intro:
        "展示公开产品视觉与上线素材形态。私密参考仅在相关且获批时分享。",
    },
    campaignMarquee: {
      kicker: "作品参考",
      title: "MIMO 围绕公开产品与 Kickstarter 上线系统打造素材。",
      intro:
        "页面上的名称为公开参考。未获授权的私密客户素材不会公开展示。",
    },
    compare: {
      chip: "范围对比",
      title: "不同上线需求，对应不同服务包。",
      intro:
        "原型、预热名单与正式上线所需的素材并不相同。系统需要跟随上线阶段调整。",
      selectors: ["范围 A", "范围 B"],
      rows: ["类别", "核心输出", "主要用途", "适合渠道"],
      note: "合适的服务范围取决于使用场景、时间线和制作复杂度。",
      caseStudy: "详情",
    },
    pushJourney: {
      chip: "从开始到交付",
      title: "从产品简述到 Kickstarter 上线素材。",
      intro:
        "六个实际阶段，每一步都产出可确认、可使用或可复盘的上线资产。",
      stages: [
        {
          weeks: "步骤 1",
          title: "定位上线素材",
          body:
            "明确支持者受众、卖点、渠道、语气，以及素材需要支撑的上线目标。",
          outputs: ["创意简述", "页面栏目", "支持者笔记", "信息角度"],
        },
        {
          weeks: "步骤 2",
          title: "设计拍摄",
          body:
            "把策略转化为镜头清单、场景计划、制作需求和审批路径。",
          outputs: ["镜头清单", "视觉方向", "场地需求", "拍摄日程"],
        },
        {
          weeks: "步骤 3",
          title: "拍摄素材",
          body:
            "拍摄主要场景、产品细节、使用场景、创始人内容和证明瞬间。",
          outputs: ["视频素材", "图片选择", "素材镜头", "声音记录"],
        },
        {
          weeks: "步骤 4",
          title: "按渠道剪辑",
          body:
            "为 Kickstarter、Reels、TikTok、Shorts、广告、网站、提案或邮件分别剪辑。",
          outputs: ["竖版剪辑", "网页版本", "广告变体", "字幕"],
        },
        {
          weeks: "步骤 5",
          title: "文案与本地化",
          body:
            "准备字幕文案、钩子、号召行动、页面文案，以及需要的中文表达。",
          outputs: ["字幕组", "钩子选项", "页面文案", "中文文案"],
        },
        {
          weeks: "步骤 6",
          title: "交付与复盘",
          body:
            "整理文件与发布说明，并给出上线后应观察与优化的方向。",
          outputs: ["素材库", "上线说明", "文件地图", "复盘计划"],
        },
      ],
    },
    research: {
      kicker: "准备方式",
      title: "高级内容从拍摄前开始。",
      intro:
        "真正影响质感的，往往是制作前有没有把问题问清楚。",
      deliverablesLabel: "交付物",
      steps: [
        {
          title: "产品与支持者判断",
          body:
            "梳理产品、现有上线素材、支持者语言、渠道表现与视觉缺口。",
          deliverables: ["上线诊断", "支持者笔记", "渠道判断", "视觉缺口"],
        },
        {
          title: "卖点与叙事角度",
          body:
            "明确上线要传达的核心信息、价值理由，以及号召行动的强度。",
          deliverables: ["核心信息", "证明点", "钩子清单", "号召行动方向"],
        },
        {
          title: "制作计划",
          body:
            "确认拍什么、在哪里拍、需要哪些人和物，以及哪些素材可以复用。",
          deliverables: ["镜头清单", "日程", "素材地图", "使用计划"],
        },
        {
          title: "本地化审查",
          body:
            "需要中文时，按本地语气与场景重写，不逐句翻译英文。",
          deliverables: ["中文语气", "字幕变体", "术语表", "最终校对"],
        },
      ],
    },
    designSystem: {
      kicker: "设计方式",
      title: "每个素材都应该有任务。",
      intro:
        "高级内容也要让下一个决定更容易做出。",
      sampleLabel: "内容类型示例",
      stages: [
        {
          title: "上线主视觉内容",
          body:
            "清晰呈现产品、卖点、证明点与创始人故事。",
        },
        {
          title: "社媒短片",
          body:
            "围绕钩子、节奏、字幕与平台习惯制作的短剪辑。",
        },
        {
          title: "信任素材",
          body:
            "产品细节、使用场景、幕后、支持者语境与可信度内容。",
        },
        {
          title: "文案系统",
          body:
            "字幕、号召行动、Kickstarter 页面文案、双语表达与使用说明。",
        },
      ],
    },
    network: {
      kicker: "制作网络",
      title: "高级内容背后的实际环节。",
      intro:
        "一次好的制作取决于计划、人员、场地、道具、后期和发布纪律。",
      pools: [
        ["创意方向", "策略先行", "先确定概念、语气、受众和卖点。"],
        ["制作执行", "精简团队", "适合产品、创始人、原型和使用场景的实际拍摄计划。"],
        ["剪辑", "上线优先", "适配 Kickstarter、竖版、方版、网页、广告和提案。"],
        ["文案", "双语", "英文与简体中文字幕、标题与号召行动。"],
        ["图片", "可用选择", "适合 Kickstarter、网站、广告、社媒、更新和销售材料。"],
        ["上线", "发布支持", "上线日历、文件命名和渠道建议。"],
        ["复盘", "清晰笔记", "观察留存、点击、收藏、回复、支持与咨询。"],
        ["隐私", "客户控制", "私密案例只在获批且相关时分享。"],
      ],
    },
    faq: {
      kicker: "常见问题",
      title: "预约前常见问题。",
      intro: "更具体的问题可以和项目简述一起发来，我们会直接回答。",
      items: [
        ["8,000 美元全案包含什么？", "Kickstarter 策略、制作计划、拍摄执行、剪辑、字幕、图片选择、英文文案、需要时的简体中文文案、上线日历建议与复盘。"],
        ["广告预算包含吗？", "不包含。8,000 美元仅含服务。广告、场地、演员、道具、差旅与付费分发单独确认。"],
        ["你们直接搭建 Kickstarter 页面吗？", "我们负责视频、视觉、文案、结构与素材库。页面实施取决于你的平台设置，可另行确认范围。"],
        ["中文文案够自然吗？", "够。简体中文按本地语感重写，不做机器式直译。"],
        ["项目最快多久？", "多数项目需 2-4 周，取决于拍摄复杂度、审批速度与产品素材就绪程度。"],
        ["保证播放量或销售吗？", "不保证。我们不承诺无法控制的结果，但提供高质量素材、清晰表达与严肃的上线系统，让内容有机会发挥。"],
        ["可以看私密客户案例吗？", "相关且获批时可以。部分上线项目不适合公开展示。"],
        ["如何开始？", "发送产品、Kickstarter 状态、时间线、渠道与预算范围。1 个工作日内回复。"],
      ],
    },
    quiz: {
      chip: "项目匹配 · 60 秒",
      title: "三个问题，一个明确下一步。",
      intro:
        "快速判断你需要诊断、内容冲刺、全案服务，还是另一条更合适的路径。",
      questions: ["你最需要什么？", "产品类型是什么？", "预算范围？"],
      options: [
        ["上线视频", "Kickstarter 页面素材", "广告短片", "创始人出镜视频"],
        ["消费科技", "设计产品", "智能家居", "可穿戴", "生活方式产品", "其他"],
        ["3,000 美元以下", "3,000 美元冲刺", "8,000 美元全案", "10,000 美元以上上线或月度计划"],
      ],
      emailTitle: "结果发到哪里？",
      emailIntro: "我们会在 1 个工作日内回复明确的接、不接或建议下一步。",
      emailPlaceholder: "you@yourproduct.com",
      submit: "获取判断",
      doneTitle: "收到。我们会回复。",
      doneBody: "我们会在 1 个工作日内发送明确下一步。",
      summaryLabels: ["需求", "业务", "预算"],
    },
    pledgeDemo: {
      chip: "互动演示 · 上线服务包",
      title: "选择一个服务包，看看上线逻辑如何变化。",
      intro:
        "不同上线阶段需要不同素材组合。合适范围取决于使用场景、节奏和证明需求。",
      pledgeLabel: "服务包",
      limited: "适合",
      unlimited: "灵活",
      claimed: "已规划",
      detailLabel: "所选服务包",
      save: "范围",
      button: "规划此服务包",
      note: "仅为演示。最终范围取决于场地、拍摄复杂度、使用权和审批。",
      tiers: [
        ["预热起步包", ["短视频剪辑组合", "字幕选项", "发布说明", "一次集中拍摄计划"]],
        ["Kickstarter 上线包", ["上线视频", "广告变体", "页面视觉", "双语文案支持"]],
        ["产品证明素材", ["使用场景", "创始人片段", "图片选择", "功能模块"]],
        ["全案上线系统", ["策略", "制作", "剪辑", "本地化", "上线复盘"]],
      ],
    },
    comparison: {
      kicker: "自己做 vs MIMO",
      title: "当一支团队负责 Kickstarter 上线素材，变化在哪里。",
      intro:
        "同一个产品，创意方向、制作清晰度和上线素材可用度会不同。",
      headers: ["工作流", "自己做", "MIMO 负责"],
      rows: [
        ["创意方向", "先拍再决定", "制作前明确上线表达、镜头与用途"],
        ["视频输出", "一个好看的剪辑", "多套按渠道适配的字幕版本"],
        ["社媒文案", "临发前再写", "钩子、字幕与号召行动与剪辑同步准备"],
        ["中文本地化", "直接翻译", "按中文语感重新编辑"],
        ["素材复用", "文件分散在多个聊天记录中", "整理成适合 Kickstarter、网站、广告、社媒与销售的素材库"],
        ["拍摄日", "场景不清，容易漏镜头", "精简拍摄计划覆盖必要瞬间"],
        ["上线", "有空再发", "上线日历与发布建议"],
        ["表达", "容易过度承诺或空泛", "更清楚也更可信的表达"],
      ],
    },
    origins: {
      kicker: "关于 MIMO",
      title: "让上线，配得上产品本身。",
      body1:
        "MIMO 在创意审美与上线压力之间工作。我们的任务，是做出能承载你产品的内容，贯穿 Kickstarter、社媒、网站、广告与销售沟通。",
      body2:
        "一支团队负责策略、拍摄、剪辑、双语文案与上线支持。语言直接、视觉精致，每一项声明都站得住脚。",
      awardKicker: "定位",
      awardText: "Kickstarter 视频、页面素材与上线系统的高级创意伙伴",
      highlights: [
        ["重点", "视频 · 页面 · 文案", "为准备产品上线的团队提供紧凑服务。"],
        ["语言", "EN · 中文", "英文与简体中文都按本地语感处理。"],
        ["客户", "产品 · 创始人 · 团队", "适合展示方式会影响信任的上线项目。"],
        ["标准", "范围清楚", "不做模糊月费、编造证明或夸张案例。"],
      ],
    },
    founder: {
      badge: "MIMO · 香港",
      kicker: "团队",
      title: "一支有制作纪律的小型创意团队。",
      body:
        "MIMO 结合策略、视频制作、剪辑、上线文案、双语本地化与实际发布支持，帮助产品团队完成更高级、更可用的上线内容。",
      linkedin: "LinkedIn",
    },
    founderSlack: {
      chip: "参考案例",
      title: "私密案例会谨慎处理。",
      body:
        "部分客户内容不能公开展示。确认匹配后，我们可以分享与品类相关且获授权的参考。",
      cta: "申请参考案例",
      note: "仅在相关且获批时分享。",
      channelLabel: "参考库",
      more: "+ 按品类提供私密示例",
    },
    videoTestimonials: {
      chip: "案例笔记",
      title: "公开视觉参考与案例笔记。",
      intro:
        "展示公开项目视觉及其代表的上线系统类型。私密参考仅在获批后分享。",
    },
    roi: {
      chip: "内容匹配",
      title: "估算你的项目可能需要哪类上线服务包。",
      intro:
        "基于产品类型、素材数量和上线使用场景的规划工具。它不是营收预测。",
      category: "产品类型",
      retailPrice: "需要的上线素材数量",
      audience: "需要支持的渠道",
      estimated: "可能范围",
      rangeNote: "估算基于素材数量、拍摄复杂度、本地化和上线需求。",
      unlock: "解锁建议",
      unlocking: "解锁中...",
      emailPlaceholder: "you@yourproduct.com",
      emailNote: "我们会发送建议和下一步。不发垃圾邮件。",
      sent: "已发送到邮箱。",
      unlocked: "建议已解锁。",
      validate: "想认真确认范围？预约 30 分钟沟通。",
      book: "预约沟通",
    },
    socialProof: {
      label: "上线证明",
    },
    exitIntent: {
      aria: "Kickstarter 上线清单",
      before: "离开前",
      title: "Kickstarter 上线清单。",
      body:
        "一份简洁清单，帮你规划 Kickstarter 拍摄：目标、页面版块、渠道、场景、审批、字幕、本地化与交付。",
      placeholder: "you@yourproduct.com",
      submit: "发送清单",
      note: "不发垃圾邮件。一封邮件，随时退订。",
      sentTitle: "清单已发送。",
      sentBody: "请查看你的邮箱。",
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
      ctaKicker: "想持续收到？",
      ctaTitle: "给产品团队的实用上线笔记。",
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
      howTitle: "MIMO 会如何搭建这类上线系统",
      bullets: [
        "明确支持者受众、卖点与证明点",
        "规划主视觉、细节与社媒剪辑镜头",
        "按渠道剪辑，而非一个版本到处发",
        "写出符合语气的字幕与号召行动",
        "整理适合 Kickstarter、网站、广告、社媒与销售使用的素材库",
      ],
      prompt: "想让你的产品也拥有这种上线质感？",
      start: "开始沟通",
      more: "更多公开参考：",
    },
  },
} as const;

export function getSiteCopy(locale: Locale) {
  return siteCopy[locale] ?? siteCopy.en;
}
