import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { Footer } from "@/components/sections/footer";

// Owner: update when the policy changes. Defaults to when this copy was set.
const LAST_UPDATED = "2026-05-30";

const CONTACT_EMAIL = "hi@mimofb.com";

const copy = {
  en: {
    title: "Privacy",
    intro:
      "MIMO collects only the information needed to reply to launch inquiries and operate this website.",
    sections: [
      {
        title: "Information we collect",
        body: "When you contact us, we may receive your name, email, company, launch details, budget range, and message. We also receive basic technical data from hosting, analytics, and anti-abuse systems.",
      },
      {
        title: "IP address and abuse prevention",
        body: "When you submit the contact form, our contact API logs your IP address and uses it to rate-limit submissions and block automated abuse. IP data is processed only for security and to keep the inquiry channel available.",
      },
      {
        title: "Contact channels",
        body: "You can reach us by email or through our WeChat contact channel. If you message us on WeChat, that platform processes your data under its own privacy policy, and we receive only the contact details and messages you choose to share.",
      },
      {
        title: "How we use information",
        body: "We use inquiry details to respond, prepare recommendations, prevent spam, measure site performance, and improve the website experience.",
      },
      {
        title: "Service providers",
        body: "The site may use providers such as Vercel, Web3Forms, and analytics or performance tools. These providers process data only to support the website and inquiry workflow.",
      },
    ],
    lastUpdatedLabel: "Last updated",
  },
  zh: {
    title: "隐私",
    intro: "MIMO 只收集回复上线咨询和运营网站所需的信息。",
    sections: [
      {
        title: "我们收集的信息",
        body: "当你联系我们时，我们可能收到姓名、邮箱、公司、上线需求、预算范围和留言。托管、分析和反滥用系统也会提供基础技术数据。",
      },
      {
        title: "IP 地址与防滥用",
        body: "当你提交联系表单时，我们的联系 API 会记录你的 IP 地址，用于限制提交频率并拦截自动化滥用。IP 数据仅用于安全防护和保持咨询渠道可用。",
      },
      {
        title: "联系渠道",
        body: "你可以通过邮箱或我们的微信联系渠道与我们沟通。如果你通过微信联系我们，该平台会依据其自身隐私政策处理你的数据，我们只会收到你选择分享的联系方式和留言。",
      },
      {
        title: "信息用途",
        body: "我们使用咨询信息来回复、准备建议、预防垃圾提交、衡量网站表现，并改善网站体验。",
      },
      {
        title: "服务提供商",
        body: "网站可能使用 Vercel、Web3Forms、分析或性能工具等服务。这些服务只为支持网站和咨询流程而处理数据。",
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
    title: locale === "zh" ? "隐私 · MIMO" : "Privacy · MIMO",
    description:
      locale === "zh"
        ? "MIMO 网站隐私说明。"
        : "Privacy information for the MIMO website.",
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: {
        en: "/en/privacy",
        zh: "/zh/privacy",
        "x-default": "/en/privacy",
      },
    },
  };
}

export default async function PrivacyPage({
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
                {locale === "zh" ? "你的选择" : "Your choices"}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-600)]">
                {locale === "zh"
                  ? "如需访问、更正或删除咨询数据，请发送邮件至 "
                  : "You can request access, correction, or deletion of your inquiry data by emailing "}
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
                href={`/${locale}/terms`}
                className="font-medium text-[var(--color-accent)] underline underline-offset-2 hover:text-[var(--color-accent-hover)]"
              >
                {locale === "zh" ? "使用条款" : "Terms"}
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
