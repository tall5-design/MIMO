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
    title: "What makes content feel premium without sounding expensive for no reason.",
    titleZh: "内容如何显得高级，而不是只显得昂贵。",
    excerpt:
      "Premium content is not longer copy, heavier color grading, or a bigger camera. It is cleaner intent, sharper scenes, and fewer weak assets.",
    excerptZh:
      "高级内容不是更长的文案、更重的调色或更大的机器，而是更清楚的目的、更准的场景和更少的无效素材。",
    readMinutes: 5,
    publishedAt: "2026-05-01",
    author: "MIMO",
    category: "Creative",
    categoryZh: "创意",
    body: [
      "Premium content usually feels quieter than people expect. It does not need to shout. It needs to make the brand look intentional.",
      "Start with the job. Is the asset meant to make someone book, visit, trust, understand, compare, or remember? If the job is unclear, the shoot will collect pretty footage that nobody knows how to use.",
      "Then reduce the scene. A strong restaurant reel may need one table, one hand movement, one sound cue, and one line of copy. A product launch cut may need one problem, one detail, one proof point, and one clean CTA. More scenes do not automatically create more value.",
      "Copy should sound like a person with taste and responsibility wrote it. Short sentences help. Specific nouns help. False urgency, inflated claims, and generic brand language make even good visuals feel cheap.",
      "Localization deserves the same care. Simplified Chinese copy should be rewritten for rhythm, tone, and audience expectation. A direct English translation almost always feels second-hand.",
      "Finally, package the assets so the team can use them. Label the cuts, separate channel versions, include captions, and explain where each piece belongs. Premium work is not only how it looks. It is how easy it is to put into the world.",
    ],
    bodyZh: [
      "高级内容通常比想象中更克制。它不需要大声喊，而是需要让品牌显得有判断、有质感。",
      "先明确素材的任务。它是为了让人预约、到店、信任、理解、比较，还是记住？如果任务不清楚，拍摄只会收集一堆好看的镜头，但没人知道怎么用。",
      "然后减少场景。一个强的餐厅短片，可能只需要一张桌子、一个手部动作、一段声音和一句文案。一个产品上线短片，可能只需要一个问题、一个细节、一个证明点和一个清楚 CTA。场景更多，不等于价值更高。",
      "文案要像一个有审美、也负责任的人写出来。短句更有力，具体名词更可信。虚假紧迫感、夸张承诺和套话，会让再好的画面也显得廉价。",
      "本地化也需要同样的标准。简体中文应该按节奏、语气和受众预期重写。直接翻译英文，几乎一定会显得二手。",
      "最后，把素材整理到团队真的能使用。清楚命名，区分渠道版本，附上 captions，并说明每个素材适合放在哪里。高级不只体现在画面，也体现在它是否容易被真正发布出去。",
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
