import type { Locale } from "@/lib/i18n/config";

/**
 * Structured content blocks. Posts may render real structure (headings, lists,
 * paragraphs) when the data supports it. When a post only has flat paragraphs,
 * the renderer falls back to the `body` / `bodyZh` string arrays.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  titleZh: string;
  excerpt: string;
  excerptZh: string;
  readMinutes: number;
  publishedAt: string;
  author: string;
  category: "Creative" | "Social" | "Localization" | "Production" | "Strategy";
  categoryZh: string;
  /** Flat paragraph fallback (always present). */
  body: string[];
  bodyZh: string[];
  /** Optional structured content. When present it is rendered instead of `body`. */
  blocks?: Block[];
  blocksZh?: Block[];
};

export const CATEGORY_SLUGS: Record<Post["category"], string> = {
  Creative: "creative",
  Social: "social",
  Localization: "localization",
  Production: "production",
  Strategy: "strategy",
};

export const POSTS: Post[] = [
  {
    slug: "what-makes-content-feel-premium",
    title: "What makes Kickstarter launch content feel premium without sounding expensive for no reason.",
    titleZh: "Kickstarter 上线内容怎样才算高级，而不只是看起来花了大钱。",
    excerpt:
      "Premium launch content is not longer copy, heavier color grading, or a bigger camera. It is cleaner intent, sharper scenes, and fewer weak assets.",
    excerptZh:
      "高级的上线内容，不在于文案更长、调色更重或机器更大，而在于目的更清晰、镜头更精准、无效素材更少。",
    readMinutes: 5,
    publishedAt: "2026-05-01",
    author: "MIMO",
    category: "Creative",
    categoryZh: "创意",
    body: [
      "Premium launch content usually feels quieter than people expect. It does not need to shout. It needs to make the product look intentional.",
      "Start with the job. Is the asset meant to make someone understand, trust, compare, pledge, join the list, or share? If the job is unclear, the shoot will collect pretty footage that nobody knows how to use.",
      "Then reduce the scene. A strong product launch cut may need one problem, one detail, one proof point, and one clean CTA. More scenes do not automatically create more value.",
      "Copy should sound like a person with taste and responsibility wrote it. Short sentences help. Specific nouns help. False urgency, inflated claims, and generic brand language make even good visuals feel cheap.",
      "Localization deserves the same care. Simplified Chinese copy should be rewritten for rhythm, tone, and audience expectation. A direct English translation almost always feels second-hand.",
      "Finally, package the assets so the team can use them. Label the cuts, separate channel versions, include captions, and explain where each piece belongs. Premium work is not only how it looks. It is how easy it is to put into the world.",
    ],
    bodyZh: [
      "高级的上线内容，往往比你想的更克制。它不靠喊，而是让产品看起来是经过思考、有分寸的。",
      "先想清楚这条素材要干什么：是让人看懂、建立信任、做对比、下单支持、留资进名单，还是转发分享？任务不明确，拍出来的只是一堆好看却没人会用的镜头。",
      "再把场景做减法。一支真正打动人的上线短片，可能只需要一个痛点、一个细节、一个站得住的证明点，加一个干净利落的号召。镜头堆得多，并不会自动变得更值钱。",
      "文案要写得像一个有审美、也肯负责的人亲手写的。句子短一点更有力，名词具体一点更可信。虚假的紧迫感、夸大的承诺和空话套话，会让再好的画面都跌价。",
      "本地化也是一样的标准。简体中文要按中文的节奏、语气和受众习惯重写，而不是照着英文逐句翻——直译出来的东西，一读就知道是二手的。",
      "最后，把素材整理成团队拿来就能用的样子：命名清楚、按渠道分好版本、配好字幕，并标明每条素材该用在哪里。高级不只看画面好不好，也看它能不能顺顺当当地真正发出去。",
    ],
    blocks: [
      {
        type: "p",
        text: "Premium launch content usually feels quieter than people expect. It does not need to shout. It needs to make the product look intentional.",
      },
      { type: "h2", text: "Start with the job, not the camera" },
      {
        type: "p",
        text: "Is the asset meant to make someone understand, trust, compare, pledge, join the list, or share? If the job is unclear, the shoot will collect pretty footage that nobody knows how to use.",
      },
      { type: "h2", text: "Reduce the scene" },
      {
        type: "p",
        text: "A strong product launch cut may need only a few moving parts. More scenes do not automatically create more value.",
      },
      {
        type: "ul",
        items: [
          "One problem the backer actually has",
          "One detail that proves the craft",
          "One proof point you can defend",
          "One clean call to action",
        ],
      },
      { type: "h2", text: "Write copy a person with taste would sign" },
      {
        type: "p",
        text: "Copy should sound like a person with taste and responsibility wrote it. Short sentences help. Specific nouns help. False urgency, inflated claims, and generic brand language make even good visuals feel cheap.",
      },
      { type: "h2", text: "Localize, do not translate" },
      {
        type: "p",
        text: "Localization deserves the same care. Simplified Chinese copy should be rewritten for rhythm, tone, and audience expectation. A direct English translation almost always feels second-hand.",
      },
      { type: "h2", text: "Package it so the team can use it" },
      {
        type: "p",
        text: "Label the cuts, separate channel versions, include captions, and explain where each piece belongs. Premium work is not only how it looks. It is how easy it is to put into the world.",
      },
    ],
    blocksZh: [
      {
        type: "p",
        text: "高级的上线内容，往往比你想的更克制。它不靠喊，而是让产品看起来是经过思考、有分寸的。",
      },
      { type: "h2", text: "先想清楚任务，而不是先纠结用什么机器" },
      {
        type: "p",
        text: "这条素材是让人看懂、建立信任、做对比、下单支持、留资进名单，还是转发分享？任务不明确，拍出来的只是一堆好看却没人会用的镜头。",
      },
      { type: "h2", text: "把场景做减法" },
      {
        type: "p",
        text: "一支真正打动人的上线短片，往往只需要很少几个要素。镜头堆得多，并不会自动变得更值钱。",
      },
      {
        type: "ul",
        items: [
          "一个支持者真正在意的痛点",
          "一个体现做工的细节",
          "一个站得住脚的证明点",
          "一个干净利落的号召",
        ],
      },
      { type: "h2", text: "文案要写得有人肯署名" },
      {
        type: "p",
        text: "文案要写得像一个有审美、也肯负责的人亲手写的。句子短一点更有力，名词具体一点更可信。虚假的紧迫感、夸大的承诺和空话套话，会让再好的画面都跌价。",
      },
      { type: "h2", text: "做本地化，而不是逐句直译" },
      {
        type: "p",
        text: "本地化也是一样的标准。简体中文要按中文的节奏、语气和受众习惯重写，而不是照着英文逐句翻——直译出来的东西，一读就知道是二手的。",
      },
      { type: "h2", text: "整理成团队拿来就能用的样子" },
      {
        type: "p",
        text: "命名清楚、按渠道分好版本、配好字幕，并标明每条素材该用在哪里。高级不只看画面好不好，也看它能不能顺顺当当地真正发出去。",
      },
    ],
  },
];

export function findPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

export function getPostContent(post: Post, locale: Locale) {
  if (locale === "zh") {
    return {
      title: post.titleZh,
      excerpt: post.excerptZh,
      category: post.categoryZh,
      body: post.bodyZh,
      blocks: post.blocksZh,
    };
  }

  return {
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    body: post.body,
    blocks: post.blocks,
  };
}

/** Locale-aware, humanized publish date (e.g. "May 1, 2026" / "2026年5月1日"). */
export function formatPublishDate(iso: string, locale: Locale) {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** Other posts to surface as "keep reading", same category first, then recent. */
export function relatedPosts(slug: string, limit = 3) {
  const current = findPost(slug);
  const rest = POSTS.filter((p) => p.slug !== slug);
  if (!current) return rest.slice(0, limit);
  return rest
    .slice()
    .sort((a, b) => {
      const sameA = a.category === current.category ? 0 : 1;
      const sameB = b.category === current.category ? 0 : 1;
      if (sameA !== sameB) return sameA - sameB;
      return b.publishedAt.localeCompare(a.publishedAt);
    })
    .slice(0, limit);
}
