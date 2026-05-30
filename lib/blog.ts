import type { Locale } from "@/lib/i18n/config";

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
  body: string[];
  bodyZh: string[];
};

export const POSTS: Post[] = [
  {
    slug: "what-makes-content-feel-premium",
    title: "What makes Kickstarter launch content feel premium without sounding expensive for no reason.",
    titleZh: "Kickstarter 上线内容如何显得高级，而不是只显得昂贵。",
    excerpt:
      "Premium launch content is not longer copy, heavier color grading, or a bigger camera. It is cleaner intent, sharper scenes, and fewer weak assets.",
    excerptZh:
      "高级上线内容不是更长的文案、更重的调色或更大的机器，而是更清楚的目的、更准的场景和更少的无效素材。",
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
      "高级上线内容通常比想象中更克制。它不需要大声喊，而是需要让产品显得有判断、有质感。",
      "先明确素材的任务。它是为了让人理解、信任、比较、支持、加入名单，还是分享？如果任务不清楚，拍摄只会收集一堆好看的镜头，但没人知道怎么用。",
      "然后减少场景。一支强的产品上线短片，可能只需要一个问题、一个细节、一个证明点与一个清楚的号召行动。场景更多，不等于价值更高。",
      "文案要像一个有审美、也负责任的人写出来。短句更有力，具体名词更可信。虚假紧迫感、夸张承诺和套话，会让再好的画面也显得廉价。",
      "本地化也需要同样的标准。简体中文应该按节奏、语气和受众预期重写。直接翻译英文，几乎一定会显得二手。",
      "最后，把素材整理到团队真的能用。清楚命名、区分渠道版本、附上字幕，并说明每个素材适合放在哪里。高级不只体现在画面，也体现在它能否被真正发布出去。",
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
    };
  }

  return {
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    body: post.body,
  };
}
