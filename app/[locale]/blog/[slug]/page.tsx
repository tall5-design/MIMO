import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { locales, type Locale } from "@/lib/i18n/config";
import { findPost, POSTS } from "@/lib/blog";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { getDictionary } from "@/lib/i18n/dictionaries";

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
  const { slug } = await params;
  const p = findPost(slug);
  if (!p) return {};
  return {
    title: `${p.title} · MIMO blog`,
    description: p.excerpt,
    openGraph: {
      title: p.title,
      description: p.excerpt,
      type: "article",
      publishedTime: p.publishedAt,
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
  const p = findPost(slug);
  if (!p) notFound();
  const dict = getDictionary(locale as Locale);

  return (
    <>
      <ScrollProgress />
      <Nav dict={dict} locale={locale as Locale} />
      <main id="main" className="flex-1 bg-[var(--color-paper)]">
        <article className="py-12 md:py-20">
          <div className="container-x max-w-3xl">
            <Link
              href={`/${locale}/blog`}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-ink-500)] hover:text-[var(--color-ink-900)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to blog
            </Link>

            <div className="mt-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-accent-deep)]">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              {p.category}
              <span className="text-[var(--color-ink-300)]">·</span>
              <span className="text-[var(--color-ink-400)]">{p.readMinutes} min read</span>
              <span className="text-[var(--color-ink-300)]">·</span>
              <time className="text-[var(--color-ink-400)] number-display" dateTime={p.publishedAt}>
                {p.publishedAt}
              </time>
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--color-ink-900)]">
              {p.title}
            </h1>
            <p className="mt-4 text-[var(--color-ink-500)] text-lg leading-relaxed">
              {p.excerpt}
            </p>

            <hr className="my-10 border-[var(--color-ink-100)]" />

            <div className="prose-content space-y-5 text-[16px] md:text-[17px] leading-[1.65] text-[var(--color-ink-700)]">
              {p.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <hr className="my-12 border-[var(--color-ink-100)]" />

            <div className="rounded-2xl bg-[var(--color-paper-warm)] border border-[var(--color-ink-100)] p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-accent-deep)]">
                Want one of these in your inbox each week?
              </p>
              <p className="mt-2 font-display text-xl md:text-2xl font-semibold text-[var(--color-ink-900)]">
                1 launch teardown / week. No fluff.
              </p>
              <Link
                href={`/${locale}#newsletter`}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-5 h-11 text-[13px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
              >
                Subscribe →
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer dict={dict} />
    </>
  );
}
