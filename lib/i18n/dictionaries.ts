import type { Locale } from "./config";

export type Dictionary = typeof en;

const en = {
  nav: {
    work: "Work",
    services: "Services",
    process: "Process",
    results: "Results",
    pricing: "Pricing",
    contact: "Contact",
    cta: "Start a campaign",
  },
  hero: {
    eyebrow: "Crowdfunding agency · Hong Kong · Since 2016",
    title: "We launch hardware founders",
    titleAccent: "into seven-figure campaigns.",
    subtitle:
      "MIMO operates Kickstarter and Indiegogo campaigns end-to-end. Five campaigns past $1M each. $30M+ raised across 100+ projects. $10M+ in Meta and Google spend, daily. One team — no hand-offs, no surprises.",
    primaryCta: "Start a campaign",
    secondaryCta: "Browse $30M raised",
    note: "2022 Indiegogo Best Copywriting Award · Featured at IGG San Francisco · CES alongside the IGG team",
  },
  stats: {
    title: "Numbers we can show on a Kickstarter page.",
    subtitle: "Eight years of operating overseas crowdfunding — pulled straight from the platform dashboards we sign into every morning.",
    items: [
      { value: 30, prefix: "$", suffix: "M+", label: "Pledged across all campaigns" },
      { value: 100, suffix: "+", label: "Campaigns operated since 2016" },
      { value: 5, suffix: "", label: "Campaigns over $1M each" },
      { value: 10, prefix: "$", suffix: "M+", label: "Meta + Google ad spend" },
    ],
  },
  featured: {
    title: "Five campaigns past the million-dollar line.",
    subtitle:
      "Every one of these we ran from research through fulfillment. Pledge totals and backer counts pulled directly from the live Kickstarter and Indiegogo dashboards.",
    items: [
      {
        name: "CZUR ET Max",
        category: "Professional Book Scanner",
        amount: "$1,129,386",
        url: "https://www.kickstarter.com/projects/czur-notebook/czur-et-max-the-unprecedented-professional-book-scanner",
      },
      {
        name: "Lofree Flow 2",
        category: "Mechanical Keyboard",
        amount: "$1,036,106",
        url: "https://www.kickstarter.com/discover/advanced?term=lofree+flow+2",
      },
      {
        name: "CZUR ET24 Pro",
        category: "Smart Scanner",
        amount: "$1,115,000",
        url: "https://www.kickstarter.com/projects/czur-notebook",
      },
      {
        name: "VIZO Z1 Pro",
        category: "AR Glasses · SteamVR",
        amount: "$662K",
        url: "https://www.indiegogo.com/projects/vizo-z1-pro",
      },
    ],
  },
  awards: {
    title: "Recognised on the platforms we operate on.",
    items: [
      "2022 Indiegogo Best Campaign Copywriting Award",
      "Featured case at IGG San Francisco — invited to share our playbook on stage",
      "Recurring CES presence alongside the Indiegogo team",
      "Direct working relationship with Kickstarter and Indiegogo reps · Project We Love and Trust Team Proven badges across our portfolio",
    ],
  },
  markets: {
    title: "We launch in the markets that actually pledge.",
    subtitle:
      "Localised funnels for English-speaking backers and the three Asian markets that matter most for hardware.",
    items: ["United States", "United Kingdom", "Germany", "Japan", "South Korea", "Taiwan"],
  },
  categories: {
    title: "Four categories where we have real reps.",
    subtitle:
      "Roughly half the projects that come to us, we send away. We only take what we have already operated through funding and fulfillment.",
    items: [
      { title: "Consumer Electronics", body: "Smart home, audio, projectors, displays, scanners, e-readers." },
      { title: "Geek & Tech Hardware", body: "Smart rings, wearables, AR/VR, robotics, AI devices, niche peripherals." },
      { title: "Imaging & Photography", body: "Cameras, lenses, lighting, video accessories, document and book scanners." },
      { title: "Outdoor & EDC", body: "Tools, electric mobility, sports tech, expedition gear, everyday carry." },
    ],
  },
  services: {
    title: "Three pillars. One team. One invoice.",
    subtitle:
      "Every crowdfunding launch decomposes into the same three workstreams. We staff all three under one roof — no agency-of-agencies, no finger-pointing when day one goes sideways.",
    items: [
      {
        kicker: "Pillar 1",
        title: "Creative",
        body: "Campaign page, hero film, product photography, ad creative, email sequences. If you arrive with usable footage, we cut straight to ad testing. If not, our studio team produces from scratch — the same way we produced for the campaigns that wrote the playbook.",
        bullets: [
          "Kickstarter and Indiegogo campaign page production",
          "60–90 second hero film + 10–20 short clips for paid social",
          "5+ ad creative variants, tested against each other in market",
          "Email sequence (announce, soft-launch, launch day, mid-campaign, closing)",
          "Social kit for Reddit, Discord, niche communities",
        ],
      },
      {
        kicker: "Pillar 2",
        title: "Ads — test first, then scale",
        body: "We open with a small, price-disclosed test budget ($200–$2,000) in developed markets. We watch cost-per-lead, post engagement, and landing page conversion. If the numbers hold up, we ramp toward 10,000+ qualified emails before launch. If they don't, we recommend not launching — and refund what's left.",
        bullets: [
          "Meta, Google, TikTok, Reddit, X — whichever your category actually backs",
          "Pre-launch target: 10,000+ qualified email leads",
          "Daily CPL, CTR, landing-conversion reporting throughout",
          "Honest no-launch recommendation when the data calls for it",
          "Daily war room through the campaign — comments, optimisation, scaling",
        ],
      },
      {
        kicker: "Pillar 3",
        title: "PR & creators",
        body: "Crowdfunding cannot survive on paid alone — backers want to see independent reviews and demos. We pitch your product to outlets we have placed campaigns in before, negotiate transparent rates with vetted creators, and ship review samples on a schedule that lines up with launch day.",
        bullets: [
          "Earned coverage: TechCrunch, Engadget, Yanko, Gadget Flow, GearJunkie, niche blogs",
          "Paid creators: vetted YouTube, TikTok, Reddit, and newsletter operators by category",
          "Sample logistics + demo video production for outlets without studios",
          "Transparent rate cards — we pass through, no hidden margin",
          "Coverage timeline calibrated to your launch window",
        ],
      },
    ],
  },
  process: {
    title: "How a launch actually runs.",
    subtitle: "Five gates. Each one earns the next. We do not move forward on faith.",
    steps: [
      {
        n: "01",
        title: "You take control of every account",
        body: "On day one you provide a brand-controlled email — marketing@yourbrand.com or similar. We register every account underneath it: Kickstarter, Indiegogo, Meta Business Manager, Google Ads, BackerKit. You hold the keys. You can revoke our access in a single click.",
      },
      {
        n: "02",
        title: "Product, paperwork, and money rails",
        body: "Working samples or your first photo and video set (we shoot if not). Entity documents, founder passport, bank account, credit card. Crowdfunding verification needs the lot — most delays we have seen at other agencies are missing paperwork, not bad strategy.",
      },
      {
        n: "03",
        title: "Heavy lifting — verification + page build",
        body: "We authenticate the account, build the campaign page, and walk the project through Kickstarter's verification flow. Can take a week, can take a month. We absorb the back-and-forth so you don't lose sleep over compliance forms.",
      },
      {
        n: "04",
        title: "Pre-launch / landing page",
        body: "Once approved we ship the pre-launch page. From there, ad traffic compounds into an email list — the difference between a campaign that hits funded on day one and a campaign that limps to 60% after three weeks.",
      },
      {
        n: "05",
        title: "Run ads · ship the page · launch · sell",
        body: "Final creative push to the warm list. Campaign page polished with stretch goals and social proof. Launch day operated as a war room. Daily optimisation through the funding window and the late-pledge tail.",
      },
    ],
  },
  work: {
    title: "100+ campaigns we have operated. Recent slice below.",
    subtitle: "Filter by category. Full sortable list and case-study decks for any shortlist on request.",
    viewLabel: "View on Kickstarter",
    tiers: ["$1M+", "$700K+", "$600K+", "$500K+", "$400K+", "$300K+", "$200K+", "$100K+"],
  },
  results: {
    title: "Daily numbers from Ads Manager and the campaign back-end.",
    subtitle:
      "Screenshots from Meta Ads Manager and Kickstarter / Indiegogo dashboards — the same screens our team is staring at right now.",
  },
  testimonials: {
    title: "From founders, after the campaign closed.",
    subtitle: "Edited for length and anonymity at the founders' request. Full case studies on request once we are under NDA.",
    items: [
      {
        quote:
          "We funded on day one in under three hours and broke past the stretch goal by Friday. The MIMO team handled comments, ads, and PR — we mostly answered backer DMs and approved the next ad cut.",
        name: "Hardware founder",
        role: "Smart scanner · $1.1M raised",
      },
      {
        quote:
          "Our pre-launch list reached 12,400 emails before we opened. That alone justified the engagement. Day-one funded happened in the first four hours and the algorithm carried us from there.",
        name: "Wearables founder",
        role: "AR glasses · $662K raised",
      },
      {
        quote:
          "They told us not to launch one of our products after the ad test came back weak — and refunded the unused fee. I'd worked with two crowdfunding agencies before MIMO. Neither would have done that.",
        name: "EDC founder",
        role: "Outdoor tools · post-test refund",
      },
    ],
  },
  guarantee: {
    title: "We test before you scale. If the signal is weak, we refund.",
    body: "Initial ad test runs $200–$2,000. We measure real numbers: cost per lead, post engagement, landing page conversion. If those numbers are weak we say so — and refund the unused service fee after the hard costs we have already spent. We would rather lose the invoice than ship you into a bad launch.",
    bullets: [
      "Initial test budget: USD 200 – 2,000",
      "Target before scaling: 10,000+ qualified email leads",
      "Weak signal → written no-launch recommendation + refund",
      "Itemised invoicing — every dollar accounted for",
    ],
  },
  pricing: {
    title: "Three ways to engage. Pricing stated up front.",
    subtitle: "No procurement dance, no surprise change orders mid-campaign.",
    tiers: [
      {
        name: "Audit",
        price: "$1,500",
        period: "one-time",
        body: "We tear down your product, your draft page, your funding target, your competition. You leave with a written go / no-go and a prioritised fix list.",
        cta: "Book an audit",
        features: [
          "60-minute deep-dive call with our team",
          "Written 12-page audit report",
          "Competitor + market sizing for your category",
          "Go / no-go recommendation in writing",
        ],
      },
      {
        name: "Pre-launch",
        price: "$10k+",
        period: "monthly retainer",
        body: "We build the list, the page, and the ad creative. You arrive at launch day with traction already baked in. Ad spend is on top of retainer and itemised separately.",
        cta: "Talk pre-launch",
        features: [
          "Landing page + email automation",
          "Meta + Google lead-gen ads",
          "10,000+ qualified email leads as the target",
          "Campaign page production",
          "Test-or-refund clause in the contract",
        ],
        featured: true,
      },
      {
        name: "Full campaign",
        price: "Revenue share",
        period: "performance-based",
        body: "We run the launch end-to-end. We only get paid when the campaign funds. The interests are aligned from day one.",
        cta: "Discuss full campaign",
        features: [
          "Everything in Pre-launch",
          "Live campaign operations through the funding window",
          "PR + paid creator outreach",
          "Fulfillment + BackerKit handover",
          "Post-campaign D2C transition support",
        ],
      },
    ],
  },
  contact: {
    title: "Tell us about your product.",
    subtitle:
      "Reply inside one business day from Hong Kong. No automated sequence. No sales loop. Just a clear yes, no, or referral.",
    name: "Your name",
    email: "Email",
    company: "Company / brand",
    stage: "Product stage",
    stageOptions: [
      "Idea / concept",
      "Working prototype",
      "Manufacturing ready",
      "Already launched somewhere",
    ],
    budget: "Estimated marketing budget",
    budgetOptions: [
      "Under $10k",
      "$10k – $50k",
      "$50k – $200k",
      "$200k+",
      "Revenue share preferred",
    ],
    category: "Product category",
    categoryOptions: [
      "Consumer electronics",
      "Geek / tech hardware",
      "Imaging / photography",
      "Outdoor / EDC",
      "Other",
    ],
    message: "Tell us about the product",
    submit: "Send message",
    submitting: "Sending…",
    successTitle: "Received.",
    successBody: "Reply inside one business day. Check your inbox.",
    errorTitle: "Something broke.",
    errorBody: "Mail hi@mimofb.com directly — we will pick it up.",
    or: "or",
    emailUs: "Email hi@mimofb.com",
    wechat: "WeChat: alligator003",
  },
  pageHeaders: {
    work: {
      kicker: "Portfolio · 48 campaigns shown",
      title: "The work.",
      intro: "Every campaign on this page was operated end-to-end — research, creative, ads, PR, fulfillment. Backer counts and raised totals come straight from each platform's public dashboard.",
    },
    services: {
      kicker: "What we do",
      title: "One team. Three pillars. Six stages.",
      intro: "Every crowdfunding campaign breaks down into the same three workstreams — creative, ads, PR — sequenced across six stages from research to fulfillment. We staff all of it in-house.",
    },
    process: {
      kicker: "How a launch actually runs",
      title: "Five gates. No gate, no go.",
      intro: "A typical 8–14 week schedule from kickoff to launch day. Each stage has its own outputs and its own honest checkpoint before we move forward.",
    },
    pricing: {
      kicker: "Money + risk · stated up front",
      title: "Three ways to engage.",
      intro: "Audit, pre-launch retainer, or revenue-share. The refund clause is in the contract, not the brochure. Capacity is capped — four campaigns per quarter, not forty.",
    },
    about: {
      kicker: "Hong Kong · operating since 2016",
      title: "The team behind the launches.",
      intro: "Eight years operating overseas crowdfunding out of Hong Kong. Direct lines into Kickstarter and Indiegogo. A rolodex new agencies cannot rent.",
    },
    contact: {
      kicker: "Reply within one business day · Hong Kong",
      title: "Tell us about your product.",
      intro: "Three ways to reach us. Pick whichever is fastest for you. No bots, no sales sequence — just a clear yes, no, or referral inside one business day.",
    },
    blog: {
      kicker: "Field notes from the war room",
      title: "The MIMO blog.",
      intro: "Tactical lessons from operating 100+ crowdfunding campaigns. Opinionated, specific, written by the people running the launches — not a content team.",
    },
  },
  footer: {
    tagline: "Kickstarter and Indiegogo agency · Hong Kong · operating since 2016.",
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
    title: "MIMO — Kickstarter & Indiegogo agency · End-to-end campaigns since 2016",
    description:
      "MIMO operates Kickstarter and Indiegogo campaigns end-to-end out of Hong Kong. Five $1M+ launches, $30M+ raised across 100+ projects, $10M+ in Meta & Google spend. Strategy, creative, ads, PR, fulfillment — one team.",
  },
} as const;

const zh = {
  nav: {
    work: "案例",
    services: "服务",
    process: "流程",
    results: "数据",
    pricing: "合作方式",
    contact: "联系",
    cta: "开始合作",
  },
  hero: {
    eyebrow: "海外众筹代运营 · 香港 · 2016 年至今",
    title: "我们帮硬件团队",
    titleAccent: "在 Kickstarter 上做出七位数的项目。",
    subtitle:
      "MIMO 全链路操盘 Kickstarter 与 Indiegogo。5 个项目突破 100 万美元,累计认筹 3000 万+ 美元,Meta 与 Google 投放经验 1000 万+ 美元。一支团队跑完从立项到出货的所有环节 —— 没有外包甩锅,没有中途变价。",
    primaryCta: "开始合作",
    secondaryCta: "看 3000 万美元怎么做出来",
    note: "2022 Indiegogo 年度最佳众筹文案奖 · IGG San Francisco 受邀分享 · 与 IGG 团队同台参展 CES",
  },
  stats: {
    title: "拿得出手、放在众筹页上的数据。",
    subtitle: "8 年海外众筹一线操盘。下面这些数字,直接来自我们每天登录的平台后台。",
    items: [
      { value: 30, prefix: "$", suffix: "M+", label: "累计认筹金额" },
      { value: 100, suffix: "+", label: "操盘项目(2016 至今)" },
      { value: 5, suffix: "", label: "百万美元级项目" },
      { value: 10, prefix: "$", suffix: "M+", label: "Meta + Google 累计投放" },
    ],
  },
  featured: {
    title: "五个突破百万美元的项目。",
    subtitle:
      "下面每一个,我们都从调研做到履约。认筹金额与支持者数据,直接来自 Kickstarter 与 Indiegogo 的实时后台。",
    items: [
      {
        name: "CZUR ET Max",
        category: "专业书籍扫描仪",
        amount: "$1,129,386",
        url: "https://www.kickstarter.com/projects/czur-notebook/czur-et-max-the-unprecedented-professional-book-scanner",
      },
      {
        name: "Lofree Flow 2",
        category: "机械键盘",
        amount: "$1,036,106",
        url: "https://www.kickstarter.com/discover/advanced?term=lofree+flow+2",
      },
      {
        name: "CZUR ET24 Pro",
        category: "智能扫描仪",
        amount: "$1,115,000",
        url: "https://www.kickstarter.com/projects/czur-notebook",
      },
      {
        name: "VIZO Z1 Pro",
        category: "AR 眼镜 · 支持 SteamVR",
        amount: "$662K",
        url: "https://www.indiegogo.com/projects/vizo-z1-pro",
      },
    ],
  },
  awards: {
    title: "平台的官方背书,不是我们自己说的。",
    items: [
      "2022 Indiegogo 年度最佳众筹文案奖",
      "Indiegogo San Francisco 年会受邀分享我们的操盘方法",
      "连续受邀参加 CES,与 IGG 团队同台展出",
      "与 KS 和 IGG 项目经理保持长期对接 · Project We Love 与 Trust Team Proven 多次入选",
    ],
  },
  markets: {
    title: "我们只进真正会下单的市场。",
    subtitle:
      "面向英语市场的本地化转化路径,以及对硬件最重要的三个亚洲市场。",
    items: ["美国", "英国", "德国", "日本", "韩国", "台湾"],
  },
  categories: {
    title: "四个我们真正有打过仗的品类。",
    subtitle:
      "找上门的项目,我们大约一半会推回去。只接我们自己跑过完整周期、有过认筹和履约经验的品类。",
    items: [
      { title: "消费电子", body: "智能家居、音频设备、投影、显示屏、扫描设备、电纸书。" },
      { title: "极客 / 科技硬件", body: "智能戒指、可穿戴、AR/VR、机器人、AI 设备、垂类外设。" },
      { title: "影像与摄影", body: "相机、镜头、灯光、视频配件、书籍与文件扫描仪。" },
      { title: "户外与 EDC", body: "工具、电动出行、运动科技、户外装备、随身装备。" },
    ],
  },
  services: {
    title: "三个板块。一支团队。一份发票。",
    subtitle:
      "每个众筹项目都能拆成相同的三条工作流。我们三条都自营 —— 不外包、不二次分包,不会在 launch day 出问题时互相甩锅。",
    items: [
      {
        kicker: "板块一",
        title: "创意素材",
        body: "众筹页面、主视频、产品图、广告素材、邮件序列。如果你已有可用素材,我们直接进入广告测试。没有的话,我们的工作室团队从零拍 —— 用的就是当年帮百万美元项目操盘的同一套流程。",
        bullets: [
          "Kickstarter 与 Indiegogo 众筹页面制作",
          "60–90 秒主视频 + 10–20 条社交媒体短视频",
          "5+ 条广告素材变体,投放中互相对比测试",
          "完整邮件序列(预告、内测、上线、中段、收尾)",
          "Reddit、Discord、垂类社群专用素材包",
        ],
      },
      {
        kicker: "板块二",
        title: "广告 —— 先测后放量",
        body: "我们先用 200 – 2,000 美元的小预算,在发达市场公开标价测试。盯三个指标:每条邮件成本、广告互动率、落地页转化。数据扎实就放量到 1 万+ 优质邮件名单;数据不行就建议不上线,服务费按已发生成本扣除后退还。",
        bullets: [
          "Meta、Google、TikTok、Reddit、X —— 看品类决定打哪几个",
          "上线前目标:1 万+ 优质邮件名单",
          "每日跟踪 CPL、CTR、落地页转化率",
          "数据弱我们会如实建议:别上线",
          "众筹期每日作战室:评论、优化、放量",
        ],
      },
      {
        kicker: "板块三",
        title: "PR 与达人",
        body: "众筹光靠付费广告活不下来 —— 支持者一定会查独立测评和上手视频。我们把项目推给曾经合作过的媒体,与垂类达人透明议价,样机按对齐 launch day 的时间表发出。",
        bullets: [
          "免费媒体:TechCrunch、Engadget、Yanko、Gadget Flow、GearJunkie、垂类博客",
          "付费达人:按品类筛选过的 YouTube、TikTok、Reddit、垂类 newsletter",
          "样机物流 + 为无拍摄能力的媒体补 Demo 视频",
          "透明价目表 —— 我们直接转报价,不藏佣金",
          "测评时间线对齐 launch 窗口",
        ],
      },
    ],
  },
  process: {
    title: "一次真实的众筹是怎么跑的。",
    subtitle: "五个关卡。每一关都要赚到下一关。不过关就不进。",
    steps: [
      {
        n: "01",
        title: "所有账户都在你名下",
        body: "第一天你准备一个品牌邮箱(例如 marketing@yourbrand.com)。我们用它注册所有账户:Kickstarter、Indiegogo、Meta Business Manager、Google Ads、BackerKit。所有权在你这里,随时可以收回我们的权限。",
      },
      {
        n: "02",
        title: "产品、文件、支付通道齐全",
        body: "可用样机(或第一批产品图/视频,没有的话我们拍)。公司资料、法人护照、银行账户、信用卡。众筹审核要的就是这些 —— 我们见过的其他代运营最大的延期都不是策略问题,是缺一份资料。",
      },
      {
        n: "03",
        title: "我们干重活 —— 认证 + 建页面",
        body: "走完所有信息认证、搭建众筹页面、过 Kickstarter 审核流程。可能几天,也可能几周。所有跟平台的来回都由我们吃掉,你不需要为合规表格失眠。",
      },
      {
        n: "04",
        title: "预热页 / Landing Page",
        body: "审核通过后我们上预热页。广告流量从这里沉淀成邮件名单 —— 这是 launch day 几小时达成目标,跟三周拖到 60% 的根本区别。",
      },
      {
        n: "05",
        title: "投放 · 装修 · 发射 · 出货",
        body: "最终广告素材推向已经预热的邮件名单。众筹页面装修上 Stretch Goal 和社交证明。Launch day 作战室级别操盘。整个众筹窗口和 late pledge 阶段每日优化。",
      },
    ],
  },
  work: {
    title: "100+ 操盘项目。近期节选如下。",
    subtitle: "按品类筛选。完整可排序清单 + 入围项目案例 deck 可索取。",
    viewLabel: "查看 Kickstarter 页面",
    tiers: ["100 万美元以上", "70 万美元以上", "60 万美元以上", "50 万美元以上", "40 万美元以上", "30 万美元以上", "20 万美元以上", "10 万美元以上"],
  },
  results: {
    title: "Ads Manager 与众筹后台的每日数据。",
    subtitle:
      "Meta Ads Manager 和 Kickstarter / Indiegogo 后台的真实截图 —— 我们团队此刻正盯着的那几个界面。",
  },
  testimonials: {
    title: "众筹结束之后,创始人说的话。",
    subtitle: "按创始人要求做了节选和匿名处理。签 NDA 之后可看完整案例。",
    items: [
      {
        quote:
          "上线第一天 3 小时内达成目标,周五就突破了 Stretch Goal。MIMO 团队处理广告、评论、PR,我们基本只回复支持者私信、审一下下一条广告素材。",
        name: "硬件创始人",
        role: "智能扫描仪 · $1.1M",
      },
      {
        quote:
          "我们的预热名单上线前已经是 12,400 个邮箱。光这一项就值回服务费。Launch day 前 4 小时达成目标,后面就是算法在推。",
        name: "可穿戴创始人",
        role: "AR 眼镜 · $662K",
      },
      {
        quote:
          "我们一个产品的广告测试结果不好,他们建议我们不要上线 —— 把未消耗的服务费退了。在 MIMO 之前我们合作过两家代运营,这种事另外两家不会做。",
        name: "EDC 创始人",
        role: "户外工具 · 测试后退款",
      },
    ],
  },
  guarantee: {
    title: "我们先测再放量。信号弱,服务费退。",
    body: "初始测试预算 200 – 2,000 美元。我们看真实数据:每条邮件成本、广告互动率、落地页转化。数据弱我们会如实说,扣除已发生硬成本后退还未消耗服务费。我们宁可少收一张发票,也不想把你推上一个会失败的项目。",
    bullets: [
      "初始测试预算:USD 200 – 2,000",
      "放量前的目标:1 万+ 优质邮件名单",
      "信号弱 → 书面不上线建议 + 退款",
      "明细发票 —— 每一块钱都说得清楚",
    ],
  },
  pricing: {
    title: "三种合作方式。价格写在前面。",
    subtitle: "没有招投标流程,众筹中途不会突然加价。",
    tiers: [
      {
        name: "诊断",
        price: "$1,500",
        period: "一次性",
        body: "拆解你的产品、页面草稿、目标金额、竞争格局。输出书面 Go / No-Go 建议和一份按优先级排的修改清单。",
        cta: "预约诊断",
        features: [
          "60 分钟深度通话",
          "12 页书面诊断报告",
          "竞品 + 品类市场容量分析",
          "书面 Go / No-Go 建议",
        ],
      },
      {
        name: "预热",
        price: "$10k+",
        period: "月度服务费",
        body: "我们建名单、做页面、出广告素材。Launch day 之前流量已经沉淀成型。广告投放费用另计,与服务费分开走账。",
        cta: "聊聊预热",
        features: [
          "落地页 + 邮件自动化",
          "Meta + Google 引流广告",
          "1 万+ 优质邮件名单(目标值)",
          "众筹页面制作",
          "合同含先测后退款条款",
        ],
        featured: true,
      },
      {
        name: "全包",
        price: "收入分成",
        period: "效果付费",
        body: "全程代运营。项目达成目标我们才赚钱。从第一天开始,利益就跟你绑在一起。",
        cta: "聊聊全包",
        features: [
          "包含全部预热服务",
          "众筹期实时操盘",
          "PR + 付费达人",
          "履约 + BackerKit 衔接",
          "众筹后 D2C 转型支持",
        ],
      },
    ],
  },
  contact: {
    title: "告诉我们你的产品。",
    subtitle:
      "1 个工作日内从香港回复。没有自动序列,没有销售轰炸,只有一个清楚的:接、不接、或推荐给更合适的人。",
    name: "姓名",
    email: "邮箱",
    company: "公司 / 品牌",
    stage: "产品阶段",
    stageOptions: ["想法 / 概念", "可用样机", "可量产", "已在别处上线"],
    budget: "预估营销预算",
    budgetOptions: [
      "1 万美元以下",
      "1 万 – 5 万美元",
      "5 万 – 20 万美元",
      "20 万美元以上",
      "倾向分成合作",
    ],
    category: "产品品类",
    categoryOptions: ["消费电子", "极客 / 科技硬件", "影像 / 摄影", "户外 / EDC", "其他"],
    message: "介绍一下你的产品",
    submit: "发送",
    submitting: "发送中…",
    successTitle: "收到。",
    successBody: "1 个工作日内回复,请留意收件箱。",
    errorTitle: "提交出错。",
    errorBody: "请直接发邮件到 hi@mimofb.com,我们会跟进。",
    or: "或",
    emailUs: "邮件 hi@mimofb.com",
    wechat: "微信:alligator003",
  },
  pageHeaders: {
    work: {
      kicker: "案例 · 展示 48 个项目",
      title: "我们做过的项目。",
      intro: "页面上每一个项目都是我们端到端操盘的 —— 调研、创意、广告、PR、履约。支持者数据与认筹金额,直接来自各平台的公开后台。",
    },
    services: {
      kicker: "我们做什么",
      title: "一支团队。三个板块。六个阶段。",
      intro: "每一次众筹都能拆成相同的三条工作流 —— 创意、广告、PR —— 在六个阶段里依次推进,从调研到履约。我们三条都自营。",
    },
    process: {
      kicker: "一次众筹是怎么跑的",
      title: "五个关卡。不过关就不进。",
      intro: "从立项到 launch day 通常 8 – 14 周。每一阶段都有具体交付物,也有诚实的检查点 —— 通不过我们不往下推进。",
    },
    pricing: {
      kicker: "钱和风险都写在前面",
      title: "三种合作方式。",
      intro: "诊断、预热服务费、收入分成。退款条款写在合同里,不写在宣传里。产能有上限 —— 每个季度只接 4 个项目,不接 40 个。",
    },
    about: {
      kicker: "香港 · 2016 年起",
      title: "项目背后的团队。",
      intro: "8 年海外众筹一线操盘,基地在香港。与 Kickstarter 和 Indiegogo 长期直接对接。一份新代运营公司租不到的 Rolodex。",
    },
    contact: {
      kicker: "1 个工作日内回复 · 香港",
      title: "告诉我们你的产品。",
      intro: "三种联系方式,挑最快的那种。没有机器人、没有销售序列 —— 只有一个清楚的:接、不接、或推荐给更合适的人。",
    },
    blog: {
      kicker: "作战室里的笔记",
      title: "MIMO 博客。",
      intro: "100+ 众筹项目操盘出来的战术经验。观点明确、数字具体,由跑项目的人写,不是内容运营写。",
    },
  },
  footer: {
    tagline: "Kickstarter 与 Indiegogo 代运营 · 香港 · 2016 年起。",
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
    title: "MIMO — Kickstarter 与 Indiegogo 海外众筹代运营 · 2016 年起",
    description:
      "MIMO 来自香港,2016 年起做海外众筹代运营。5 个项目突破 100 万美元,累计认筹 3000 万+ 美元,100+ 项目操盘经验,Meta 与 Google 投放经验 1000 万+ 美元。策略、创意、广告、PR、履约 —— 一支团队全包。",
  },
} as const;

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  zh: zh as unknown as Dictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
