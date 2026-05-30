import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { Footer } from "@/components/sections/footer";

const copy = {
  en: {
    title: "Terms",
    intro:
      "These terms summarize how MIMO's website and inquiry process should be used before a project agreement is signed.",
    sections: [
      {
        title: "Website use",
        body: "You may browse the site and submit genuine launch inquiries. Do not misuse forms, attempt to disrupt the website, or submit unlawful content.",
      },
      {
        title: "Project work",
        body: "Any production, copywriting, strategy, or campaign work requires a separate written agreement that defines scope, timeline, fees, approvals, and ownership.",
      },
      {
        title: "Content and examples",
        body: "Portfolio examples, estimates, and performance references are informational. They are not guarantees of funding, revenue, views, or platform approval.",
      },
      {
        title: "Contact",
        body: "Questions about these terms can be sent to hi@mimofb.com.",
      },
    ],
  },
  zh: {
    title: "条款",
    intro: "这些条款说明在签署项目协议前，如何使用 MIMO 网站和咨询流程。",
    sections: [
      {
        title: "网站使用",
        body: "你可以浏览网站并提交真实上线咨询。请勿滥用表单、干扰网站运行，或提交违法内容。",
      },
      {
        title: "项目合作",
        body: "任何制作、文案、策略或上线工作都需要单独的书面协议，明确范围、时间、费用、审批和所有权。",
      },
      {
        title: "内容与案例",
        body: "作品案例、估算和表现参考仅供了解，并不保证众筹金额、收入、播放量或平台审核结果。",
      },
      {
        title: "联系",
        body: "如对条款有疑问，请发送邮件至 hi@mimofb.com。",
      },
    ],
  },
} as const;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "zh" ? "条款 · MIMO" : "Terms · MIMO",
    description:
      locale === "zh"
        ? "MIMO 网站使用条款。"
        : "Terms for using the MIMO website.",
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const activeLocale = locale as Locale;
  const dict = getDictionary(activeLocale);
  const page = copy[activeLocale];

  return (
    <>
      <ScrollProgress />
      <Nav dict={dict} locale={activeLocale} />
      <main id="main" className="flex-1 bg-[var(--color-paper)]">
        <section className="border-b border-[var(--color-ink-100)] bg-[var(--color-paper-warm)]">
          <div className="container-x py-14 md:py-24">
            <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
              MIMO
            </p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight text-[var(--color-ink-900)]">
              {page.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base md:text-xl leading-relaxed text-[var(--color-ink-500)]">
              {page.intro}
            </p>
          </div>
        </section>
        <section className="container-x py-14 md:py-20">
          <div className="max-w-3xl space-y-8">
            {page.sections.map((section) => (
              <article key={section.title} className="rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-6">
                <h2 className="font-display text-2xl font-semibold text-[var(--color-ink-900)]">
                  {section.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-600)]">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer dict={dict} locale={activeLocale} />
    </>
  );
}
