import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { PageHeader } from "@/components/page-header";
import { Origins } from "@/components/sections/origins";
import { Founder } from "@/components/sections/founder";
import { FounderSlack } from "@/components/sections/founder-slack";
import { Awards } from "@/components/sections/awards";
import { Categories } from "@/components/sections/categories";
import { VideoTestimonials } from "@/components/sections/video-testimonials";
import { Footer } from "@/components/sections/footer";
import { FloatingDock } from "@/components/floating-dock";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "zh"
    ? {
        title: "关于 MIMO · Kickstarter 视频与双语上线内容团队",
        description: "MIMO 来自香港，为准备上 Kickstarter 的产品团队制作高质感视频、页面素材和双语上线文案。",
      }
    : {
        title: "About MIMO · Kickstarter Video and Bilingual Launch Content Team",
        description: "MIMO is a Hong Kong-based creative partner for premium Kickstarter video, page assets, and bilingual launch copy.",
      };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const t = (en: string, zh: string) => (locale === "zh" ? zh : en);

  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mimofb.com";
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base}#organization`,
    name: "MIMO",
    legalName: "MIMO",
    url: base,
    logo: `${base}/icon.png`,
    description: t(
      "Hong Kong-based creative partner for premium Kickstarter video, page assets, and bilingual launch copy.",
      "来自香港的创意伙伴,为产品团队制作高质感的 Kickstarter 视频、页面素材与双语上线文案。",
    ),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hong Kong",
      addressCountry: "HK",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: "hi@mimofb.com",
        contactType: "Sales",
        areaServed: "Worldwide",
        availableLanguage: ["en", "zh"],
      },
    ],
  };

  const jsonLd = JSON.stringify(orgJsonLd);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <ScrollProgress />
      <Nav dict={dict} locale={locale as Locale} />
      <main id="main" className="flex-1">
        <PageHeader locale={locale as Locale} page="about" />
        <Origins locale={locale as Locale} />
        <Founder locale={locale as Locale} />
        <Awards dict={dict} />
        <VideoTestimonials locale={locale as Locale} />
        <FounderSlack locale={locale as Locale} />
        <Categories dict={dict} />

        <section className="py-20 md:py-28 bg-[var(--color-ink-900)] text-[var(--color-paper)]">
          <div className="container-x">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent)]">
                {t("Work with MIMO", "与 MIMO 合作")}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-normal">
                {t(
                  "Planning a launch? Let's talk before you film.",
                  "正在筹备上线?开拍之前,先聊一聊。",
                )}
              </h2>
              <p className="mt-5 text-[var(--color-paper)]/70 text-base md:text-lg leading-relaxed">
                {t(
                  "Tell us about your product and timeline. We'll walk through your video, page, and bilingual copy plan, and where we can move the needle.",
                  "和我们聊聊你的产品与时间表。我们会一起梳理视频、页面与双语文案的方案,看看在哪些环节能真正带来提升。",
                )}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href={`/${locale}/contact#contact-form`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] text-[var(--color-ink-900)] px-6 h-12 text-[14px] font-semibold hover:bg-[var(--color-accent-deep)] hover:text-[var(--color-paper)] transition-colors"
                >
                  {t("Book a call", "预约通话")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="mailto:hi@mimofb.com"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-paper)]/25 text-[var(--color-paper)] px-6 h-12 text-[14px] font-semibold hover:border-[var(--color-paper)] transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  hi@mimofb.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer dict={dict} locale={locale as Locale} />
      <FloatingDock locale={locale as Locale} />
    </>
  );
}
