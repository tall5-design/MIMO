import { locales, type Locale } from "@/lib/i18n/config";
import { getPostContent, POSTS } from "@/lib/blog";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mimofb.com";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

function escape(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) {
    return new Response("Not Found", { status: 404 });
  }

  const isZh = locale === "zh";
  const title = isZh
    ? "MIMO · Kickstarter 上线笔记"
    : "MIMO · Kickstarter Launch Notes";
  const description = isZh
    ? "高质感 Kickstarter 视频、页面素材与双语上线文案的实用笔记。"
    : "Practical notes on premium Kickstarter video, page assets, and bilingual launch copy.";

  const items = POSTS.map((post) => {
    const content = getPostContent(post, locale as Locale);
    const url = `${BASE}/${locale}/blog/${post.slug}`;
    return `
    <item>
      <title>${escape(content.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <description>${escape(content.excerpt)}</description>
      <category>${escape(content.category)}</category>
    </item>`;
  }).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(title)}</title>
    <link>${BASE}/${locale}/blog</link>
    <atom:link href="${BASE}/${locale}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escape(description)}</description>
    <language>${isZh ? "zh-CN" : "en"}</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
