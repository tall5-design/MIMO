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

export const metadata: Metadata = {
  title: "Campaigns we have operated · MIMO",
  description:
    "Browse 100+ Kickstarter & Indiegogo campaigns MIMO has operated end-to-end since 2016. Filter by category. Compare any two side by side.",
};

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
        <ProofGallery />
        <Work dict={dict} />
        <CampaignMarquee />
        <Compare />
      </main>
      <Footer dict={dict} />
      <FloatingDock />
    </>
  );
}
