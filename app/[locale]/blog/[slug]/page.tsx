import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { locales, type Locale } from "@/lib/i18n/config";
import {
  CATEGORY_SLUGS,
  findPost,
  formatPublishDate,
  getPostContent,
  POSTS,
  relatedPosts,
} from "@/lib/blog";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getSiteCopy } from "@/lib/i18n/site-copy";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mimofb.com";

export function generateStaticParams() {
  const out: { locale: string; slug: string }[] = [];
  for (const l of locales) {
    for (const p of POSTS) out.push({ locale: l, slug: p.slug });
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = findPost(slug);
  if (!p) return {};
  const activeLocale: Locale = locales.includes(locale as Locale) ? (locale as Locale) : "en";
  const post = getPostContent(p, activeLocale);
  return {
    title: `${post.title} · MIMO`,
    description: post.excerpt,
    alternates: {
      canonical: `/${activeLocale}/blog/${slug}`,
      languages: {
        en: `/en/blog/${slug}`,
        zh: `/zh/blog/${slug}`,
        "x-default": `/en/blog/${slug}`,
      },
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `${BASE}/${activeLocale}/blog/${slug}`,
      locale: activeLocale === "zh" ? "zh_CN" : "en_US",
      siteName: "MIMO",
      publishedTime: p.publishedAt,
      authors: [p.author],
      images: [
        {
          url: `/og`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [`/og`],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const activeLocale = locale as Locale;
  const p = findPost(slug);
  if (!p) notFound();
  const dict = getDictionary(activeLocale);
  const copy = getSiteCopy(activeLocale).blog;
  const post = getPostContent(p, activeLocale);
  const t = (en: string, zh: string) => (activeLocale === "zh" ? zh : en);
  const publishedLabel = formatPublishDate(p.publishedAt, activeLocale);
  const categorySlug = CATEGORY_SLUGS[p.category];
  const related = relatedPosts(slug);

  // Inline BlogPosting JSON-LD. All values are hardcoded, server-side data
  // from lib/blog.ts (no user input), serialized with JSON.stringify.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: p.publishedAt,
    dateModified: p.publishedAt,
    inLanguage: activeLocale === "zh" ? "zh-CN" : "en-US",
    author: { "@type": "Organization", name: p.author },
    publisher: {
      "@type": "Organization",
      name: "MIMO",
      logo: { "@type": "ImageObject", url: `${BASE}/icon.png` },
    },
    image: `${BASE}/og`,
    url: `${BASE}/${activeLocale}/blog/${slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE}/${activeLocale}/blog/${slug}`,
    },
    articleSection: post.category,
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
        <article className="py-12 md:py-20">
          <div className="container-x max-w-3xl">
            <Link
              href={`/${activeLocale}/blog`}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-ink-500)] hover:text-[var(--color-ink-900)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {copy.back}
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              <Link
                href={`/${activeLocale}/blog?category=${categorySlug}`}
                className="hover:underline underline-offset-2"
              >
                {post.category}
              </Link>
              <span className="text-[var(--color-ink-300)]">·</span>
              <span className="text-[var(--color-ink-400)]">{p.readMinutes} {copy.minRead}</span>
              <span className="text-[var(--color-ink-300)]">·</span>
              <time className="text-[var(--color-ink-400)] number-display" dateTime={p.publishedAt}>
                {publishedLabel}
              </time>
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] tracking-normal text-[var(--color-ink-900)]">
              {post.title}
            </h1>
            <p className="mt-4 text-[var(--color-ink-500)] text-lg leading-relaxed">
              {post.excerpt}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span
                aria-hidden
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] text-[12px] font-semibold tracking-tight"
              >
                {p.author.slice(0, 2).toUpperCase()}
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-semibold text-[var(--color-ink-900)]">
                  {t("By", "作者")} {p.author}
                </p>
                <p className="text-[12px] text-[var(--color-ink-400)]">
                  {t("Kickstarter launch team", "Kickstarter 上线团队")}
                </p>
              </div>
            </div>

            <hr className="my-10 border-[var(--color-ink-100)]" />

            <div className="prose-content space-y-5 text-[16px] md:text-[17px] leading-[1.65] text-[var(--color-ink-700)]">
              {post.blocks
                ? post.blocks.map((block, i) => {
                    if (block.type === "h2") {
                      return (
                        <h2
                          key={i}
                          className="font-display text-xl md:text-2xl font-semibold tracking-normal text-[var(--color-ink-900)] pt-3"
                        >
                          {block.text}
                        </h2>
                      );
                    }
                    if (block.type === "ul") {
                      return (
                        <ul key={i} className="space-y-2 pl-1">
                          {block.items.map((item, j) => (
                            <li key={j} className="flex gap-3">
                              <span
                                aria-hidden
                                className="mt-2.5 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={i}>{block.text}</p>;
                  })
                : post.body.map((para, i) => <p key={i}>{para}</p>)}
            </div>

            <hr className="my-12 border-[var(--color-ink-100)]" />

            <div className="rounded-lg bg-[var(--color-paper-warm)] border border-[var(--color-ink-100)] p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
                {t("Ready when you are", "随时可以开始")}
              </p>
              <p className="mt-2 font-display text-xl md:text-2xl font-semibold text-[var(--color-ink-900)]">
                {t(
                  "Want launch content this deliberate for your product?",
                  "想为你的产品做出这样有判断力的上线内容？",
                )}
              </p>
              <Link
                href={`/${activeLocale}/contact#contact-form`}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-5 h-11 text-[13px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
              >
                {t("Book a launch call", "预约上线沟通")} →
              </Link>
            </div>

            {related.length > 0 && (
              <section className="mt-14" aria-labelledby="keep-reading">
                <h2
                  id="keep-reading"
                  className="font-display text-lg md:text-xl font-semibold text-[var(--color-ink-900)]"
                >
                  {t("Keep reading", "继续阅读")}
                </h2>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {related.map((r) => {
                    const rc = getPostContent(r, activeLocale);
                    return (
                      <li key={r.slug}>
                        <Link
                          href={`/${activeLocale}/blog/${r.slug}`}
                          className="group block h-full rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-5 transition-colors hover:border-[var(--color-ink-900)]"
                        >
                          <div className="flex items-center gap-2 text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
                            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                            {rc.category}
                          </div>
                          <p className="mt-3 font-display text-base md:text-lg font-semibold leading-snug text-[var(--color-ink-900)] line-clamp-2">
                            {rc.title}
                          </p>
                          <p className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--color-ink-900)] group-hover:text-[var(--color-accent-deep)] transition-colors">
                            {copy.readPost}
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </p>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </div>
        </article>
      </main>
      <Footer dict={dict} locale={activeLocale} />
    </>
  );
}
