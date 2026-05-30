import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { PageHeader } from "@/components/page-header";
import { PushJourney } from "@/components/sections/push-journey";
import { Research } from "@/components/sections/research";
import { Services } from "@/components/sections/services";
import { DesignSystem } from "@/components/sections/design-system";
import { Network } from "@/components/sections/network";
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
        title: "服务 · MIMO Kickstarter 视频、页面素材与上线内容",
        description: "MIMO 覆盖 Kickstarter 策略、campaign 视频、页面素材、社媒剪辑、双语文案、本地化和上线支持。",
      }
    : {
        title: "Services · MIMO Kickstarter Video, Page Assets, and Launch Content",
        description: "Kickstarter strategy, campaign video, page assets, social edits, bilingual copy, localization, and rollout support under one team.",
      };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const dict = getDictionary(locale as Locale);

  return (
    <>
      <ScrollProgress />
      <Nav dict={dict} locale={locale as Locale} />
      <main id="main" className="flex-1">
        <PageHeader locale={locale as Locale} page="services" />
        <PushJourney locale={locale as Locale} />
        <Research locale={locale as Locale} />
        <Services dict={dict} />
        <DesignSystem locale={locale as Locale} />
        <Network locale={locale as Locale} />
      </main>
      <Footer dict={dict} locale={locale as Locale} />
      <FloatingDock locale={locale as Locale} />
    </>
  );
}
