import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { Footer } from "@/components/sections/footer";

// Owner: update when the terms change. Defaults to the date this copy was set.
const LAST_UPDATED = "2026-05-30";

// Defaults to Hong Kong (MIMO's stated base). Owner: confirm with counsel.
const GOVERNING_JURISDICTION = "Hong Kong SAR";

const CONTACT_EMAIL = "hi@mimofb.com";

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
        title: "Governing law",
        body: `These terms and any dispute relating to the MIMO website are governed by the laws of ${GOVERNING_JURISDICTION}, without regard to conflict-of-law rules.`,
      },
      {
        title: "Limitation of liability",
        body: "To the maximum extent permitted by law, MIMO is not liable for any indirect, incidental, or consequential damages arising from use of this website or reliance on its informational content. Nothing here limits any liability that cannot be limited under applicable law.",
      },
      {
        title: "Refunds and cancellation",
        body: "Browsing the site and submitting an inquiry are free. Fees, deposits, refunds, and cancellation terms for paid engagements are defined in the separate written project agreement signed before work begins.",
      },
    ],
    lastUpdatedLabel: "Last updated",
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
        title: "适用法律",
        body: `这些条款及与 MIMO 网站相关的任何争议，受 ${GOVERNING_JURISDICTION}（香港特别行政区）法律管辖，不适用其冲突法规则。`,
      },
      {
        title: "责任限制",
        body: "在法律允许的最大范围内，MIMO 对因使用本网站或依赖其参考性内容而产生的任何间接、偶发或后果性损失不承担责任。本条款不限制依适用法律不可限制的任何责任。",
      },
      {
        title: "退款与取消",
        body: "浏览网站和提交咨询均为免费。付费合作的费用、定金、退款和取消条款以工作开始前签署的单独书面项目协议为准。",
      },
    ],
    lastUpdatedLabel: "最后更新",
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
    alternates: {
      canonical: `/${locale}/terms`,
      languages: {
        en: "/en/terms",
        zh: "/zh/terms",
        "x-default": "/en/terms",
      },
    },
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
            <p className="mt-6 text-[13px] text-[var(--color-ink-400)]">
              {page.lastUpdatedLabel}: {LAST_UPDATED}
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
            <article className="rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-6">
              <h2 className="font-display text-2xl font-semibold text-[var(--color-ink-900)]">
                {locale === "zh" ? "联系" : "Contact"}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-600)]">
                {locale === "zh"
                  ? "如对条款有疑问，请发送邮件至 "
                  : "Questions about these terms can be sent to "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-[var(--color-accent)] underline underline-offset-2 hover:text-[var(--color-accent-hover)]"
                >
                  {CONTACT_EMAIL}
                </a>
                {locale === "zh" ? "。" : "."}
              </p>
            </article>
            <p className="text-[14px] leading-relaxed text-[var(--color-ink-500)]">
              {locale === "zh" ? "另见我们的 " : "See also our "}
              <a
                href={`/${locale}/privacy`}
                className="font-medium text-[var(--color-accent)] underline underline-offset-2 hover:text-[var(--color-accent-hover)]"
              >
                {locale === "zh" ? "隐私说明" : "Privacy"}
              </a>
              {locale === "zh" ? "，或前往 " : ", or visit "}
              <a
                href={`/${locale}/contact`}
                className="font-medium text-[var(--color-accent)] underline underline-offset-2 hover:text-[var(--color-accent-hover)]"
              >
                {locale === "zh" ? "联系页面" : "Contact"}
              </a>
              {locale === "zh" ? " 与我们沟通。" : " to get in touch."}
            </p>
          </div>
        </section>
      </main>
      <Footer dict={dict} locale={activeLocale} />
    </>
  );
}
