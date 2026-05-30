import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { Footer } from "@/components/sections/footer";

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
        title: "How we use information",
        body: "We use inquiry details to respond, prepare recommendations, prevent spam, measure site performance, and improve the website experience.",
      },
      {
        title: "Service providers",
        body: "The site may use providers such as Vercel, Web3Forms, and analytics or performance tools. These providers process data only to support the website and inquiry workflow.",
      },
      {
        title: "Your choices",
        body: "You can request access, correction, or deletion of your inquiry data by emailing hi@mimofb.com.",
      },
    ],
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
        title: "信息用途",
        body: "我们使用咨询信息来回复、准备建议、预防垃圾提交、衡量网站表现，并改善网站体验。",
      },
      {
        title: "服务提供商",
        body: "网站可能使用 Vercel、Web3Forms、分析或性能工具等服务。这些服务只为支持网站和咨询流程而处理数据。",
      },
      {
        title: "你的选择",
        body: "如需访问、更正或删除咨询数据，请发送邮件至 hi@mimofb.com。",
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
    title: locale === "zh" ? "隐私 · MIMO" : "Privacy · MIMO",
    description:
      locale === "zh"
        ? "MIMO 网站隐私说明。"
        : "Privacy information for the MIMO website.",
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
