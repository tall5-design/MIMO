import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getPostContent, POSTS } from "@/lib/blog";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { PageHeader } from "@/components/page-header";
import { getSiteCopy } from "@/lib/i18n/site-copy";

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
    };
  }

  return {
    title: "Insights · MIMO Kickstarter Launch and Product Creative Notes",
    description:
      "Practical notes on premium Kickstarter video, page assets, bilingual launch copy, and conversion-focused product creative.",
  };
}

export default async function BlogIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const copy = getSiteCopy(locale as Locale).blog;

  return (
    <>
      <ScrollProgress />
      <Nav dict={dict} locale={locale as Locale} />
      <main id="main" className="flex-1 bg-[var(--color-paper)]">
        <PageHeader locale={locale as Locale} page="blog" />

        <section className="py-12 md:py-20">
          <div className="container-x">
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {POSTS.map((p) => {
                const post = getPostContent(p, locale as Locale);
                return (
                  <li key={p.slug}>
                    <Link
                      href={`/${locale}/blog/${p.slug}`}
                      className="group block h-full rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-6 md:p-7 transition-colors hover:border-[var(--color-ink-900)]"
                    >
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
                        <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                        {post.category}
                        <span className="text-[var(--color-ink-300)]">·</span>
                        <span className="text-[var(--color-ink-400)]">{p.readMinutes} {copy.minRead}</span>
                      </div>
                      <h2 className="mt-4 font-display text-xl md:text-2xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                        {post.title}
                      </h2>
                      <p className="mt-3 text-[14px] text-[var(--color-ink-500)] line-clamp-3">
                        {post.excerpt}
                      </p>
                      <p className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--color-ink-900)] group-hover:text-[var(--color-accent-deep)] transition-colors">
                        {copy.readPost} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <Footer dict={dict} locale={locale as Locale} />
    </>
  );
}
