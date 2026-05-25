export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  readMinutes: number;
  publishedAt: string;
  author: string;
  category: "Ads" | "Launch" | "Fulfillment" | "PR" | "Operations";
  body: string[];
};

export const POSTS: Post[] = [
  {
    slug: "7-ways-we-lost-money-on-meta-ads",
    title: "7 ways we lost money on Meta ads (so you don't have to).",
    excerpt:
      "Real failure modes from $10M+ of crowdfunding ad spend. Each one cost a campaign 5-figures before we figured it out.",
    readMinutes: 9,
    publishedAt: "2026-05-01",
    author: "MIMO",
    category: "Ads",
    body: [
      "Eight years and roughly $10M in crowdfunding ad spend later, we have made every mistake in this list at least once. None of these are theoretical. Each one cost a real campaign somewhere between $4k and $40k before we caught it. Here they are in the rough order we lost the money.",
      "1. Optimising for clicks instead of leads. Meta will happily spend your budget driving low-intent traffic to your landing page. A pre-launch funnel must optimise on the Lead event — never Page View, never Outbound Click. One campaign of ours burned $4,200 in the first three days running on Page View before someone caught the misconfigured event. The leads it generated converted at one-eighth the rate of the corrected setup.",
      "2. Launching ads from a cold ad account. Meta throttles accounts with no spend history. New accounts get 30–50% of requested reach for the first 2–3 weeks — which is precisely when you cannot afford to be invisible. We now pre-warm every Business Manager and ad account a full four weeks before campaign launch with $200–$500 of brand-awareness spend, just to season it. Skip this and your launch-day budget will deliver half the impressions you paid for.",
      "3. Ignoring the audience-quality crash on day eight. Meta's algorithm tends to find your cheapest 50,000 leads first. After that, CPL spikes two to three times. If you don't pause and refresh creative plus audiences around day eight, you will burn through your stretch-goal budget chasing diminishing returns. We schedule the creative-refresh meeting before the campaign even launches.",
      "4. Letting the price live in the ad. Disclosing your full retail price in the ad creative kills click-through on cold audiences. Tease it; save the number for the landing page. Counterintuitive, but in fourteen of fourteen A/B tests we have run on this, the price-less variant won — usually by a 30–60% CTR margin.",
      "5. Hero film over 90 seconds. View-through rate on Meta and TikTok crashes after the 90-second mark. We have watched a beautifully produced three-minute film with $40k of post-production drop CPL from $2.40 to $0.95 the day we cut it to 75 seconds and used the rest as separate retargeting clips. Length is a tax on your CPL.",
      "6. Forgetting the late-pledge funnel. Many founders kill ad spend the day the Kickstarter campaign timer hits zero. That decision leaves 20–40% of total campaign revenue on the table. The late-pledge and BackerKit window is the second peak — you need a dedicated ad set running by the time the campaign closes. We have run late-pledge funnels that added more revenue than the original campaign.",
      "7. Trusting Meta's default attribution. The 7-day click / 1-day view window inflates ad-attributed pledges by 30–60%. We use 1-day click only when reading ROAS for actual budgeting decisions. If you optimise on attribution-inflated numbers you will scale ads that look fantastic in Ads Manager and do nothing in Kickstarter's backer report.",
      "Most of these mistakes look obvious in hindsight. None of them are obvious when you are in the war room at 11pm on launch day with the daily spend already over $5k. They become obvious only after losing $20k on each one — which is exactly how we learned every single item on this list.",
    ],
  },
];

export function findPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
