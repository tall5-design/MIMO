import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { PageHeader } from "@/components/page-header";
import { Work } from "@/components/sections/work";
import { ProofGallery } from "@/components/sections/proof-gallery";
import { Compare } from "@/components/sections/compare";
import { CampaignMarquee } from "@/components/sections/campaign-marquee";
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
        title: "作品 · MIMO Kickstarter 上线内容与公开项目参考",
        description: "查看 MIMO 的公开视频、产品、创始人和 Kickstarter-style campaign 参考，以及可按品类筛选的作品。",
      }
    : {
        title: "Work · MIMO Kickstarter Launch Content and Public Project References",
        description: "Browse selected public project references across video, Kickstarter page assets, product, founder, and campaign work.",
      };
}

export default async function WorkPage({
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
        <PageHeader locale={locale as Locale} page="work" />
        <ProofGallery locale={locale as Locale} />
        <Work dict={dict} />
        <CampaignMarquee locale={locale as Locale} />
        <Compare locale={locale as Locale} />
      </main>
      <Footer dict={dict} locale={locale as Locale} />
      <FloatingDock locale={locale as Locale} />
    </>
  );
}
