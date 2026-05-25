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
        "Cinematic short-form video",
        "Restaurant and hospitality content",
        "Founder-led brand stories",
        "Product launch assets",
        "Paid social creative variants",
        "English and Simplified Chinese copy",
        "Content calendars and rollout support",
        "Photo selects for web, menus, decks, and social",
      ],
    },
    pressLogos: {
      heading: "Content built for the channels where brands are judged",
    },
    liveStats: {
      chip: "At a glance",
      title: "A lean content system with clear deliverables.",
      labels: ["Full-service", "Outputs", "Languages", "Team"],
      values: ["$8K", "Video + social", "EN / 中文", "One senior team"],
      subs: ["USD package", "for web, ads, and social", "localized, not translated", "strategy through delivery"],
      lastSync: "Updated",
      source: "source: project scope",
      agoSeconds: (n: number) => `${n}s ago`,
      agoMinutes: (n: number) => `${n}m ago`,
    },
    whyMimo: {
      chip: "Why MIMO",
      title: "Premium content without the usual friction.",
      intro:
        "We keep the team small, the scope clear, and the output usable across the places your audience sees you.",
      reasons: [
        {
          kicker: "Creative clarity",
          title: "The idea comes first",
          body:
            "We define the message, audience, offer, and shot list before production starts.",
        },
        {
          kicker: "Production craft",
          title: "Cinematic, but practical",
          body:
            "The work looks polished and still fits social, ads, web, menus, decks, and sales conversations.",
        },
        {
          kicker: "Speed",
          title: "Built for active teams",
          body:
            "Strategy, shoot, edit, subtitles, captions, and delivery stay under one project rhythm.",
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
            "Every asset needs a role: explain, attract, build trust, drive inquiry, or support sales.",
        },
        {
          kicker: "Honesty",
          title: "No inflated proof",
          body:
            "We do not invent metrics, testimonials, awards, or case-study numbers to decorate the page.",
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
        "Send the brief by email or WeChat. Include your brand, channel, timeline, and target launch date if you have one.",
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
        "Selected public project visuals and content formats. We share private hospitality and lifestyle references during fit review.",
    },
    campaignMarquee: {
      kicker: "Selected work",
      title: "Public projects and content systems MIMO can build around.",
      intro:
        "Names shown here are public references. Private client work stays private unless approved.",
    },
    compare: {
      chip: "Compare scopes",
      title: "See how different content needs change the package.",
      intro:
        "A launch, a restaurant, and a founder-led brand do not need the same assets. The system adapts to the business.",
      selectors: ["Scope A", "Scope B"],
      rows: ["Category", "Core output", "Primary use", "Best channel"],
      note: "The right package is based on usage, timeline, and production complexity.",
      caseStudy: "details",
    },
    pushJourney: {
      chip: "Start to finish",
      title: "From brief to publish-ready content.",
      intro:
        "Six practical stages. Each one creates something the team can approve, use, or learn from.",
      stages: [
        {
          weeks: "Step 1",
          title: "Position the content",
          body:
            "Clarify audience, offer, channel, tone, and the business outcome the content needs to support.",
          outputs: ["Creative brief", "Content pillars", "Audience notes", "Message angle"],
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
            "Shoot the main scenes, product details, venue moments, service flow, and founder-led material.",
          outputs: ["Video footage", "Photo selects", "B-roll", "Audio notes"],
        },
        {
          weeks: "Step 4",
          title: "Cut by channel",
          body:
            "Edit each asset for the place it will actually run: Reels, TikTok, Shorts, ads, site, deck, or menu.",
          outputs: ["Vertical edits", "Web cuts", "Ad variants", "Subtitles"],
        },
        {
          weeks: "Step 5",
          title: "Write and localize",
          body:
            "Prepare captions, hooks, CTA lines, and Chinese copy where the brand needs it.",
          outputs: ["Caption set", "Hook options", "CTA lines", "Chinese copy"],
        },
        {
          weeks: "Step 6",
          title: "Deliver and review",
          body:
            "Package the files, publishing notes, and a simple read on what to improve after the first rollout.",
          outputs: ["Asset library", "Posting notes", "File map", "Review plan"],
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
            "We look at the business, current content, customer language, channels, and visual gaps.",
          deliverables: ["Content audit", "Audience notes", "Channel read", "Visual gap list"],
        },
        {
          title: "Offer and story angle",
          body:
            "We decide what the content needs to say, why it matters, and how direct the CTA should be.",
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
        "Good content should look premium and make the next customer decision easier.",
      sampleLabel: "Example asset types",
      stages: [
        {
          title: "Hero content",
          body:
            "The clearest version of the brand, offer, place, product, or founder story.",
        },
        {
          title: "Social cuts",
          body:
            "Short edits built around hooks, attention, pacing, captions, and platform fit.",
        },
        {
          title: "Proof assets",
          body:
            "Product details, service moments, behind-the-scenes, customer context, and trust builders.",
        },
        {
          title: "Copy system",
          body:
            "Captions, CTA lines, landing copy, bilingual wording, and usage notes.",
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
        ["Production", "Lean crew", "Practical shooting plans for restaurants, venues, founders, and products."],
        ["Editing", "Social-first", "Cuts built for vertical, square, web, paid social, and presentation use."],
        ["Copy", "Bilingual", "English and Simplified Chinese captions, headlines, and CTA lines."],
        ["Photography", "Useful selects", "Images for web, menu, ads, social, listings, and sales decks."],
        ["Rollout", "Publishing support", "Content calendar, file naming, and channel-specific recommendations."],
        ["Performance", "Review notes", "Simple reads on retention, clicks, saves, replies, and inquiries."],
        ["Privacy", "Client control", "Private examples are shared only when approved and relevant."],
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Questions before you book.",
      intro: "Send anything more specific with the brief. We answer directly.",
      items: [
        ["What does the $8,000 package include?", "Creative strategy, production planning, shoot execution, editing, subtitles, photo selects, English copy, Simplified Chinese copy when needed, content calendar support, and rollout review."],
        ["Is ad spend included?", "No. The $8,000 is the service package. Any ad spend, location fees, talent, props, travel, or paid distribution is approved separately."],
        ["Do you work with restaurants and hospitality brands?", "Yes. We can build menu launches, venue stories, service moments, founder clips, seasonal campaigns, and recurring social content."],
        ["Can you handle Chinese copy?", "Yes. Simplified Chinese is rewritten for native tone. It is not a direct machine translation from English."],
        ["How fast can a project move?", "Most focused projects need 2-4 weeks depending on shoot complexity, approvals, and how quickly brand assets are ready."],
        ["Do you guarantee views or sales?", "No. We do not sell certainty we cannot control. We create high-quality assets, clear messaging, and a rollout system that gives the content a serious chance to work."],
        ["Can you share private client examples?", "When relevant and approved, yes. Some hospitality and lifestyle work cannot be shown publicly."],
        ["How do we start?", "Send the brand, content need, timeline, channels, and budget range. We reply within one business day."],
      ],
    },
    quiz: {
      chip: "Project fit · 60 seconds",
      title: "Three questions. One clear next step.",
      intro:
        "This helps us recommend an audit, sprint, full-service package, or a better path.",
      questions: ["What do you need most?", "What kind of business is it?", "What budget range fits?"],
      options: [
        ["Sharper social content", "Launch assets", "Restaurant or venue content", "Founder-led videos"],
        ["Restaurant / hospitality", "Lifestyle brand", "Founder-led business", "Product launch", "Other"],
        ["Under $3k", "$3k sprint", "$8k full service", "$10k+ campaign or monthly plan"],
      ],
      emailTitle: "Where should we send the answer?",
      emailIntro: "A clear yes, no, or recommended next step within one business day.",
      emailPlaceholder: "you@yourbrand.com",
      submit: "Get my answer",
      doneTitle: "Received. We will reply.",
      doneBody: "We will send a clear next step within one business day.",
      summaryLabels: ["Need", "Business", "Budget"],
    },
    pledgeDemo: {
      chip: "Interactive demo · content package",
      title: "Pick a package. See how the content logic changes.",
      intro:
        "Different brands need different asset mixes. The right scope depends on usage, pace, and proof.",
      pledgeLabel: "Package",
      limited: "Best for",
      unlimited: "Flexible",
      claimed: "ready",
      detailLabel: "Selected package",
      save: "Scope",
      button: "Plan this package",
      note: "Demo only. Final scope depends on location, shoot complexity, usage, and approvals.",
      tiers: [
        ["Social Starter", ["Short-form edit set", "Caption options", "Posting notes", "One focused shoot plan"]],
        ["Launch Kit", ["Hero video", "Paid social variants", "Landing page visuals", "Bilingual copy support"]],
        ["Hospitality Month", ["Menu and venue reels", "Founder or chef clips", "Photo selects", "Content calendar"]],
        ["Full-Service System", ["Strategy", "Production", "Editing", "Localization", "Rollout review"]],
      ],
    },
    comparison: {
      kicker: "DIY vs MIMO",
      title: "What changes when one team owns the content system.",
      intro:
        "Same business. Better creative direction, cleaner production, and more usable assets.",
      headers: ["Workstream", "Doing it yourself", "With MIMO"],
      rows: [
        ["Creative direction", "Shoot first and decide later", "Message, shot list, and usage mapped before production"],
        ["Video output", "One nice edit", "Multiple channel-specific cuts with subtitles"],
        ["Social copy", "Captions written last minute", "Hook, caption, and CTA options prepared with the edits"],
        ["Chinese localization", "Direct translation", "Native Simplified Chinese rewrite"],
        ["Asset reuse", "Files scattered across chats", "Organized library for web, ads, social, and sales"],
        ["Production day", "Unclear scenes and missed shots", "Lean shoot plan with required moments covered"],
        ["Rollout", "Post when there is time", "Content calendar and publishing recommendations"],
        ["Claims", "Risky or vague language", "Cleaner wording that stays believable"],
      ],
    },
    origins: {
      kicker: "About MIMO",
      title: "Built for brands that need content to feel more considered.",
      body1:
        "MIMO works at the point where creative taste meets business use. The goal is not more content. It is better content that can carry the brand across social, web, ads, and sales conversations.",
      body2:
        "The team is structured for strategy, production, editing, bilingual copy, and rollout support. We keep the language direct, the visuals polished, and the claims defensible.",
      awardKicker: "Positioning",
      awardText: "Premium creative partner for video, social, and content systems",
      highlights: [
        ["Focus", "Video · Social · Copy", "A compact service for teams that need a sharper content presence."],
        ["Markets", "EN · 中文", "English and Simplified Chinese copy shaped for native tone."],
        ["Clients", "Brands · Founders · Hospitality", "Built for businesses where presentation affects trust."],
        ["Standard", "Clear scope", "No vague retainers, invented proof, or inflated case claims."],
      ],
    },
    founder: {
      badge: "MIMO · Hong Kong",
      kicker: "The team",
      title: "A small creative team with production discipline.",
      body:
        "MIMO combines strategy, video production, editing, social copy, bilingual localization, and practical rollout support for brands that need content to feel premium and usable.",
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
        "Public project visuals and the kind of content system they represent. Private references are shared only when approved.",
    },
    roi: {
      chip: "Content fit",
      title: "Estimate the content package your project likely needs.",
      intro:
        "A planning tool based on business type, content volume, and usage needs. It is not a revenue forecast.",
      category: "Business type",
      retailPrice: "Content pieces needed",
      audience: "Channels to support",
      estimated: "Likely scope",
      rangeNote: "Estimate based on content volume, shoot complexity, localization, and rollout needs.",
      unlock: "Unlock recommendation",
      unlocking: "Unlocking...",
      emailPlaceholder: "you@yourbrand.com",
      emailNote: "We email the recommendation and practical next steps. No spam.",
      sent: "Sent to your inbox.",
      unlocked: "Recommendation unlocked.",
      validate: "Want us to scope this properly? Book a 30-minute call.",
      book: "Book a call",
    },
    socialProof: {
      label: "Content proof",
    },
    exitIntent: {
      aria: "Content brief checklist",
      before: "Before you go",
      title: "Content brief checklist.",
      body:
        "A concise checklist for planning a shoot: goals, channels, scenes, approvals, captions, localization, and delivery.",
      placeholder: "you@yourbrand.com",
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
      label: "Book a content consult",
      title: "Book a 30-minute content consult",
    },
    blog: {
      minRead: "min read",
      readPost: "Read post",
      back: "Back to insights",
      ctaKicker: "Want this in your inbox?",
      ctaTitle: "Practical content notes for premium brands.",
      ctaButton: "Subscribe",
    },
    workDetail: {
      back: "Back to all work",
      operated: "Public project reference",
      view: "View project page",
      stats: ["Project type", "Public link", "Creative role"],
      operator: "MIMO · content and launch assets",
      howTitle: "How MIMO would structure this content system",
      bullets: [
        "Clarify the audience, offer, and proof",
        "Build a shot list for hero, detail, and social cuts",
        "Edit assets by channel instead of one-size-fits-all",
        "Write captions and CTA lines in the right tone",
        "Package files for web, ads, social, and sales use",
      ],
      prompt: "Want this level of content for your brand?",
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
        "电影感短视频",
        "餐饮与酒店内容",
        "创始人品牌故事",
        "产品上线素材",
        "广告创意变体",
        "英文与简体中文文案",
        "内容日历与上线支持",
        "适合网站、菜单、提案和社媒的图片",
      ],
    },
    pressLogos: {
      heading: "为品牌被审视的渠道而制作",
    },
    liveStats: {
      chip: "快速了解",
      title: "交付清楚的精简内容系统。",
      labels: ["全案服务", "输出", "语言", "团队"],
      values: ["$8K", "视频 + 社媒", "EN / 中文", "一支资深团队"],
      subs: ["美元服务包", "适配网站、广告和社媒", "本地化，不直译", "从策略到交付"],
      lastSync: "更新于",
      source: "来源：项目范围",
      agoSeconds: (n: number) => `${n} 秒前`,
      agoMinutes: (n: number) => `${n} 分钟前`,
    },
    whyMimo: {
      chip: "为什么选 MIMO",
      title: "更高级的内容，更少的沟通摩擦。",
      intro:
        "我们保持团队精简、范围清楚，并把内容做成品牌真正能在不同场景使用的资产。",
      reasons: [
        {
          kicker: "创意清晰",
          title: "先有想法，再拍摄",
          body:
            "拍摄前先明确卖点、受众、表达重点和镜头清单。",
        },
        {
          kicker: "制作质感",
          title: "电影感，但不脱离实际",
          body:
            "内容要好看，也要适配社媒、广告、网站、菜单、提案和销售沟通。",
        },
        {
          kicker: "节奏",
          title: "适合正在运营的团队",
          body:
            "策略、拍摄、剪辑、字幕、文案和交付在同一个项目节奏里推进。",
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
            "每个素材都需要承担一个作用：解释、吸引、建立信任、带来咨询或支持销售。",
        },
        {
          kicker: "真实",
          title: "不做夸张证明",
          body:
            "不编造数据、评价、奖项或案例数字来装饰页面。",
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
        "通过邮件或微信发送 brief。请包含品牌、渠道、时间线，以及预计上线日期。",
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
        "这里展示公开项目视觉和内容形态。餐饮、酒店与生活方式类私密案例，会在确认匹配后单独查看。",
    },
    campaignMarquee: {
      kicker: "作品参考",
      title: "MIMO 可围绕公开项目与内容系统建立素材。",
      intro:
        "页面上的名称为公开参考。未获授权的私密客户内容不会公开展示。",
    },
    compare: {
      chip: "范围对比",
      title: "不同内容需求，对应不同服务包。",
      intro:
        "上线、餐饮、创始人品牌需要的素材并不一样。系统应跟着业务变化。",
      selectors: ["范围 A", "范围 B"],
      rows: ["类别", "核心输出", "主要用途", "适合渠道"],
      note: "合适的服务范围取决于使用场景、时间线和制作复杂度。",
      caseStudy: "详情",
    },
    pushJourney: {
      chip: "从开始到交付",
      title: "从 brief 到可发布内容。",
      intro:
        "六个实际阶段，每一步都产出可确认、可使用或可复盘的内容。",
      stages: [
        {
          weeks: "步骤 1",
          title: "定位内容",
          body:
            "明确受众、卖点、渠道、语气和内容需要支持的业务结果。",
          outputs: ["创意 brief", "内容栏目", "受众笔记", "信息角度"],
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
            "拍摄主要场景、产品细节、空间氛围、服务流程和创始人内容。",
          outputs: ["视频素材", "图片选择", "B-roll", "声音记录"],
        },
        {
          weeks: "步骤 4",
          title: "按渠道剪辑",
          body:
            "为 Reels、TikTok、Shorts、广告、网站、提案或菜单分别剪辑。",
          outputs: ["竖版剪辑", "网页版本", "广告变体", "字幕"],
        },
        {
          weeks: "步骤 5",
          title: "文案与本地化",
          body:
            "准备 captions、hook、CTA 文案，以及需要的中文表达。",
          outputs: ["caption 组", "hook 选项", "CTA 文案", "中文文案"],
        },
        {
          weeks: "步骤 6",
          title: "交付与复盘",
          body:
            "整理文件、发布说明，并给出第一轮上线后要观察和优化的方向。",
          outputs: ["素材库", "发布说明", "文件地图", "复盘计划"],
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
          title: "品牌与受众判断",
          body:
            "查看业务、现有内容、客户语言、渠道表现和视觉缺口。",
          deliverables: ["内容诊断", "受众笔记", "渠道判断", "视觉缺口"],
        },
        {
          title: "卖点与叙事角度",
          body:
            "决定内容要说什么、为什么重要，以及 CTA 应该多直接。",
          deliverables: ["核心信息", "证明点", "hook 清单", "CTA 方向"],
        },
        {
          title: "制作计划",
          body:
            "确认拍什么、在哪里拍、需要哪些人和物，以及哪些素材可以复用。",
          deliverables: ["镜头清单", "日程", "素材地图", "使用计划"],
        },
        {
          title: "本地化 review",
          body:
            "需要中文时，我们按语气和场景重写，不逐句对应英文。",
          deliverables: ["中文语气", "caption 变体", "术语表", "最终校对"],
        },
      ],
    },
    designSystem: {
      kicker: "设计方式",
      title: "每个素材都应该有任务。",
      intro:
        "好内容既要高级，也要让客户的下一个决定更容易。",
      sampleLabel: "内容类型示例",
      stages: [
        {
          title: "主视觉内容",
          body:
            "最清楚地呈现品牌、卖点、空间、产品或创始人故事。",
        },
        {
          title: "社媒短片",
          body:
            "围绕 hook、节奏、字幕和平台习惯制作的短剪辑。",
        },
        {
          title: "信任素材",
          body:
            "产品细节、服务瞬间、幕后、使用场景和可信度内容。",
        },
        {
          title: "文案系统",
          body:
            "captions、CTA、落地页文案、双语表达和使用说明。",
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
        ["制作执行", "精简团队", "适合餐饮、空间、创始人和产品的实际拍摄计划。"],
        ["剪辑", "社媒优先", "适配竖版、方版、网页、广告和提案。"],
        ["文案", "双语", "英文与简体中文 captions、标题和 CTA。"],
        ["图片", "可用选择", "适合网站、菜单、广告、社媒、列表和销售材料。"],
        ["上线", "发布支持", "内容日历、文件命名和渠道建议。"],
        ["复盘", "清楚笔记", "观察留存、点击、收藏、回复和咨询。"],
        ["隐私", "客户控制", "私密案例只在获批且相关时分享。"],
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "预约前常见问题。",
      intro: "更具体的问题可以和 brief 一起发来，我们会直接回答。",
      items: [
        ["8,000 美元全案包含什么？", "包含创意策略、制作计划、拍摄执行、剪辑、字幕、图片选择、英文文案、需要时的简体中文文案、内容日历建议和上线复盘。"],
        ["广告预算包含在里面吗？", "不包含。8,000 美元是服务包。广告预算、场地、演员、道具、差旅或付费分发会单独确认。"],
        ["可以做餐饮和酒店内容吗？", "可以。我们可以做新品菜单、空间故事、服务瞬间、主理人短片、季节 campaign 和持续社媒内容。"],
        ["中文文案可以自然吗？", "可以。简体中文会按本地语感重写，不做机器式直译。"],
        ["项目最快多久？", "多数集中项目需要 2-4 周，取决于拍摄复杂度、审批速度和品牌素材是否准备好。"],
        ["保证播放量或销售吗？", "不保证。我们不承诺无法控制的结果。我们提供高质量素材、清晰表达和严肃的上线系统，让内容有机会认真发挥。"],
        ["可以看私密客户案例吗？", "相关且获批时可以。部分餐饮、酒店和生活方式案例不适合公开展示。"],
        ["如何开始？", "发送品牌、内容需求、时间线、渠道和预算范围。我们 1 个工作日内回复。"],
      ],
    },
    quiz: {
      chip: "项目匹配 · 60 秒",
      title: "三个问题，一个明确下一步。",
      intro:
        "快速判断应该做诊断、内容冲刺、全案服务，还是换一条更适合的路径。",
      questions: ["你最需要什么？", "业务类型是什么？", "预算范围？"],
      options: [
        ["更好的社媒内容", "上线素材", "餐饮或空间内容", "创始人出镜视频"],
        ["餐饮 / 酒店", "生活方式品牌", "创始人品牌", "产品上线", "其他"],
        ["3,000 美元以下", "3,000 美元冲刺", "8,000 美元全案", "10,000 美元以上 campaign 或月度计划"],
      ],
      emailTitle: "结果发到哪里？",
      emailIntro: "我们会在 1 个工作日内回复明确的接、不接或建议下一步。",
      emailPlaceholder: "you@yourbrand.com",
      submit: "获取判断",
      doneTitle: "收到。我们会回复。",
      doneBody: "我们会在 1 个工作日内发送明确下一步。",
      summaryLabels: ["需求", "业务", "预算"],
    },
    pledgeDemo: {
      chip: "互动演示 · 内容服务包",
      title: "选择一个服务包，看看内容逻辑如何变化。",
      intro:
        "不同品牌需要不同素材组合。合适范围取决于使用场景、节奏和证明需求。",
      pledgeLabel: "服务包",
      limited: "适合",
      unlimited: "灵活",
      claimed: "已规划",
      detailLabel: "所选服务包",
      save: "范围",
      button: "规划此服务包",
      note: "仅为演示。最终范围取决于场地、拍摄复杂度、使用权和审批。",
      tiers: [
        ["社媒起步包", ["短视频剪辑组合", "caption 选项", "发布说明", "一次集中拍摄计划"]],
        ["上线内容包", ["主视频", "广告变体", "落地页视觉", "双语文案支持"]],
        ["餐饮月度内容", ["菜单与空间短片", "主理人或厨师片段", "图片选择", "内容日历"]],
        ["全案内容系统", ["策略", "制作", "剪辑", "本地化", "上线复盘"]],
      ],
    },
    comparison: {
      kicker: "自己做 vs MIMO",
      title: "当一支团队负责内容系统，变化在哪里。",
      intro:
        "同一个业务，创意方向、制作清晰度和素材可用度会不同。",
      headers: ["工作流", "自己做", "MIMO 负责"],
      rows: [
        ["创意方向", "先拍了再决定", "制作前明确表达、镜头和用途"],
        ["视频输出", "一个好看的剪辑", "多套按渠道适配的字幕版本"],
        ["社媒文案", "临发前再写", "hook、caption 和 CTA 与剪辑同步准备"],
        ["中文本地化", "直接翻译", "按中文语感重新编辑"],
        ["素材复用", "文件散落在聊天记录", "整理成适合网站、广告、社媒和销售的素材库"],
        ["拍摄日", "场景不清，容易漏镜头", "精简拍摄计划覆盖必要瞬间"],
        ["上线", "有空再发", "内容日历与发布建议"],
        ["表达", "容易过度承诺或空泛", "更清楚、更可信的语言"],
      ],
    },
    origins: {
      kicker: "关于 MIMO",
      title: "为需要更有质感内容的品牌而建。",
      body1:
        "MIMO 关注创意审美与商业使用之间的连接。目标不是做更多内容，而是做能承载社媒、网站、广告和销售沟通的更好内容。",
      body2:
        "团队覆盖策略、拍摄、剪辑、双语文案和上线支持。语言直接，视觉精致，所有声明保持可证明。",
      awardKicker: "定位",
      awardText: "视频、社媒与内容系统的高级创意伙伴",
      highlights: [
        ["重点", "视频 · 社媒 · 文案", "为需要提升内容质感的团队提供紧凑服务。"],
        ["语言", "EN · 中文", "英文与简体中文都按本地语感处理。"],
        ["客户", "品牌 · 创始人 · 酒店餐饮", "适合展示方式会影响信任的业务。"],
        ["标准", "范围清楚", "不做模糊月费、编造证明或夸张案例。"],
      ],
    },
    founder: {
      badge: "MIMO · 香港",
      kicker: "团队",
      title: "一支有制作纪律的小型创意团队。",
      body:
        "MIMO 结合策略、视频制作、剪辑、社媒文案、双语本地化和实际发布支持，帮助品牌做出更高级也更可用的内容。",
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
        "这里展示公开项目视觉，以及它们代表的内容系统类型。私密参考只在获批后分享。",
    },
    roi: {
      chip: "内容匹配",
      title: "估算你的项目可能需要哪类内容服务包。",
      intro:
        "基于业务类型、内容数量和使用场景的规划工具。它不是营收预测。",
      category: "业务类型",
      retailPrice: "需要的内容数量",
      audience: "需要支持的渠道",
      estimated: "可能范围",
      rangeNote: "估算基于内容数量、拍摄复杂度、本地化和上线需求。",
      unlock: "解锁建议",
      unlocking: "解锁中...",
      emailPlaceholder: "you@yourbrand.com",
      emailNote: "我们会发送建议和下一步。不发垃圾邮件。",
      sent: "已发送到邮箱。",
      unlocked: "建议已解锁。",
      validate: "想认真确认范围？预约 30 分钟沟通。",
      book: "预约沟通",
    },
    socialProof: {
      label: "内容证明",
    },
    exitIntent: {
      aria: "内容 brief 清单",
      before: "离开前",
      title: "内容 brief 清单。",
      body:
        "一份简洁清单，帮助你规划拍摄：目标、渠道、场景、审批、captions、本地化和交付。",
      placeholder: "you@yourbrand.com",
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
      label: "预约内容沟通",
      title: "预约 30 分钟内容沟通",
    },
    blog: {
      minRead: "分钟阅读",
      readPost: "阅读全文",
      back: "返回洞察",
      ctaKicker: "想持续收到？",
      ctaTitle: "给高级品牌的实用内容笔记。",
      ctaButton: "订阅",
    },
    workDetail: {
      back: "返回全部作品",
      operated: "公开项目参考",
      view: "查看项目页面",
      stats: ["项目类型", "公开链接", "创意角色"],
      operator: "MIMO · 内容与上线素材",
      howTitle: "MIMO 会如何搭建这类内容系统",
      bullets: [
        "明确受众、卖点和证明点",
        "规划主视觉、细节和社媒剪辑镜头",
        "按渠道剪辑，而不是一个版本到处发",
        "写出符合语气的 captions 和 CTA",
        "整理适合网站、广告、社媒和销售使用的素材库",
      ],
      prompt: "想让你的品牌也拥有这种质感？",
      start: "开始沟通",
      more: "更多公开参考：",
    },
  },
} as const;

export function getSiteCopy(locale: Locale) {
  return siteCopy[locale] ?? siteCopy.en;
}
