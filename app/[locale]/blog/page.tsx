import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  CATEGORY_SLUGS,
  formatPublishDate,
  getPostContent,
  POSTS,
  type Post,
} from "@/lib/blog";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { PageHeader } from "@/components/page-header";
import { getSiteCopy } from "@/lib/i18n/site-copy";
import { cn } from "@/lib/utils";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mimofb.com";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "zh") {
    return {
      title: "洞察 · MIMO Kickstarter 上线与产品创意笔记",
      description:
        "关于高质感 Kickstarter 视频、页面素材、双语上线文案和产品转化创意的简洁笔记。",
      alternates: {
        canonical: "/zh/blog",
        languages: { en: "/en/blog", zh: "/zh/blog", "x-default": "/en/blog" },
      },
    };
  }

  return {
    title: "Insights · MIMO Kickstarter Launch and Product Creative Notes",
    description:
      "Practical notes on premium Kickstarter video, page assets, bilingual launch copy, and conversion-focused product creative.",
    alternates: {
      canonical: "/en/blog",
      languages: { en: "/en/blog", zh: "/zh/blog", "x-default": "/en/blog" },
    },
  };
}

export default async function BlogIndex({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale } = await params;
  const { category } = await searchParams;
  if (!locales.includes(locale as Locale)) notFound();
  const activeLocale = locale as Locale;
  const dict = getDictionary(activeLocale);
  const copy = getSiteCopy(activeLocale).blog;
  const t = (en: string, zh: string) => (activeLocale === "zh" ? zh : en);

  // Build the category filter list from the posts that actually exist.
  const categories = Array.from(
    new Map(POSTS.map((p) => [p.category, p] as const)).values(),
  ).map((p) => ({
    key: p.category,
    slug: CATEGORY_SLUGS[p.category],
    label: getPostContent(p, activeLocale).category,
  }));

  const activeCategorySlug =
    category && categories.some((c) => c.slug === category) ? category : null;

  const visible: Post[] = activeCategorySlug
    ? POSTS.filter((p) => CATEGORY_SLUGS[p.category] === activeCategorySlug)
    : POSTS;

  // Inline Blog JSON-LD. All values are hardcoded, server-side data from
  // lib/blog.ts (no user input), serialized with JSON.stringify.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "MIMO Insights",
    inLanguage: activeLocale === "zh" ? "zh-CN" : "en-US",
    url: `${BASE}/${activeLocale}/blog`,
    blogPost: POSTS.map((p) => {
      const c = getPostContent(p, activeLocale);
      return {
        "@type": "BlogPosting",
        headline: c.title,
        datePublished: p.publishedAt,
        url: `${BASE}/${activeLocale}/blog/${p.slug}`,
        author: { "@type": "Organization", name: p.author },
      };
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <Nav dict={dict} locale={activeLocale} />
      <main id="main" className="flex-1 bg-[var(--color-paper)]">
        <PageHeader locale={activeLocale} page="blog" />

        <section className="py-12 md:py-20">
          <div className="container-x">
            {/* Category filter — links keep the page crawlable and shareable. */}
            {categories.length > 0 && (
              <nav
                aria-label={t("Filter by topic", "按主题筛选")}
                className="mb-8 flex flex-wrap items-center gap-2"
              >
                <Link
                  href={`/${activeLocale}/blog`}
                  className={cn(
                    "inline-flex h-8 items-center rounded-full border px-3.5 text-[12px] font-semibold transition-colors",
                    !activeCategorySlug
                      ? "border-[var(--color-ink-900)] bg-[var(--color-ink-900)] text-[var(--color-paper)]"
                      : "border-[var(--color-ink-100)] text-[var(--color-ink-500)] hover:border-[var(--color-ink-900)] hover:text-[var(--color-ink-900)]",
                  )}
                >
                  {t("All", "全部")}
                </Link>
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/${activeLocale}/blog?category=${c.slug}`}
                    className={cn(
                      "inline-flex h-8 items-center rounded-full border px-3.5 text-[12px] font-semibold transition-colors",
                      activeCategorySlug === c.slug
                        ? "border-[var(--color-ink-900)] bg-[var(--color-ink-900)] text-[var(--color-paper)]"
                        : "border-[var(--color-ink-100)] text-[var(--color-ink-500)] hover:border-[var(--color-ink-900)] hover:text-[var(--color-ink-900)]",
                    )}
                  >
                    {c.label}
                  </Link>
                ))}
              </nav>
            )}

            <h2 className="sr-only">
              {activeCategorySlug
                ? t("Filtered insights", "已筛选的洞察")
                : t("All insights", "全部洞察")}
            </h2>

            {visible.length === 0 ? (
              <div className="rounded-lg border border-dashed border-[var(--color-ink-100)] bg-[var(--color-paper-warm)] p-10 md:p-14 text-center">
                <p className="font-display text-xl md:text-2xl font-semibold text-[var(--color-ink-900)]">
                  {t("Nothing here yet.", "这里暂时还没有内容。")}
                </p>
                <p className="mx-auto mt-3 max-w-md text-[14px] text-[var(--color-ink-500)]">
                  {activeCategorySlug
                    ? t(
                        "No notes in this topic yet. Browse everything, or tell us what you want us to write about.",
                        "这个主题暂时还没有笔记。看看全部内容，或者告诉我们你想看什么。",
                      )
                    : t(
                        "Fresh launch notes are on the way. In the meantime, tell us about your product.",
                        "新的上线笔记正在路上。在此期间，先和我们聊聊你的产品。",
                      )}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {activeCategorySlug && (
                    <Link
                      href={`/${activeLocale}/blog`}
                      className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--color-ink-100)] px-5 text-[13px] font-semibold text-[var(--color-ink-900)] hover:border-[var(--color-ink-900)] transition-colors"
                    >
                      {t("View all insights", "查看全部洞察")}
                    </Link>
                  )}
                  <Link
                    href={`/${activeLocale}/contact#contact-form`}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[var(--color-ink-900)] px-5 text-[13px] font-semibold text-[var(--color-paper)] hover:bg-[var(--color-ink-700)] transition-colors"
                  >
                    {t("Start a conversation", "开始沟通")} →
                  </Link>
                </div>
              </div>
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {visible.map((p) => {
                  const post = getPostContent(p, activeLocale);
                  return (
                    <li key={p.slug}>
                      <Link
                        href={`/${activeLocale}/blog/${p.slug}`}
                        className="group block h-full rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-6 md:p-7 transition-colors hover:border-[var(--color-ink-900)]"
                      >
                        <div className="flex items-center gap-2 text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
                          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                          {post.category}
                          <span className="text-[var(--color-ink-300)]">·</span>
                          <span className="text-[var(--color-ink-400)]">{p.readMinutes} {copy.minRead}</span>
                        </div>
                        <h3 className="mt-4 font-display text-xl md:text-2xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                          {post.title}
                        </h3>
                        <p className="mt-3 text-[14px] text-[var(--color-ink-500)] line-clamp-3">
                          {post.excerpt}
                        </p>
                        <div className="mt-5 flex items-center justify-between gap-3">
                          <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--color-ink-900)] group-hover:text-[var(--color-accent-deep)] transition-colors">
                            {copy.readPost} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </p>
                          <span className="text-[12px] text-[var(--color-ink-400)]">
                            {t("By", "作者")} {p.author} · {formatPublishDate(p.publishedAt, activeLocale)}
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </main>
      <Footer dict={dict} locale={activeLocale} />
    </>
  );
}
