import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { PageHeader } from "@/components/page-header";
import { Pricing } from "@/components/sections/pricing";
import { Guarantee } from "@/components/sections/guarantee";
import { CapacityStrip } from "@/components/sections/capacity-strip";
import { RoiCalculator } from "@/components/sections/roi";
import { Quiz } from "@/components/sections/quiz";
import { FAQ } from "@/components/sections/faq";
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
        title: "价格 · MIMO Kickstarter 上线诊断、冲刺与全案服务",
        description: "选择 Kickstarter 上线诊断、上线冲刺或 8,000 美元全案服务。范围、交付物和硬成本提前确认。",
      }
    : {
        title: "Pricing · MIMO Kickstarter Launch Audit, Sprint, and Full-Service Package",
        description: "Kickstarter launch audit, focused sprint, and USD $8,000 full-service launch package with clear scope and deliverables.",
      };
}

export default async function PricingPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const dict = getDictionary(locale as Locale);

  const sp = await searchParams;
  const rawPackage = Array.isArray(sp.package) ? sp.package[0] : sp.package;
  const highlightPackage =
    rawPackage && dict.pricing.tiers.some((t) => t.name === rawPackage)
      ? rawPackage
      : undefined;

  // Offer catalog for the priced tiers. Prices are USD-denominated in both
  // locales; the numeric value is parsed from the dictionary so it stays in
  // sync with the displayed price (no separately invented numbers).
  const offerCatalog = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name:
      locale === "zh"
        ? "MIMO Kickstarter 上线服务"
        : "MIMO Kickstarter launch services",
    itemListElement: dict.pricing.tiers.map((t) => ({
      "@type": "Offer",
      name: t.name,
      description: t.body,
      price: t.price.replace(/[^0-9.]/g, ""),
      priceCurrency: "USD",
      category: t.period,
      availability: "https://schema.org/InStock",
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalog) }}
      />
      <ScrollProgress />
      <Nav dict={dict} locale={locale as Locale} />
      <main id="main" className="flex-1">
        <PageHeader locale={locale as Locale} page="pricing" />
        <Pricing dict={dict} highlightPackage={highlightPackage} />
        <Guarantee dict={dict} />
        <CapacityStrip locale={locale as Locale} />
        <RoiCalculator locale={locale as Locale} />
        <Quiz locale={locale as Locale} />
        <FAQ locale={locale as Locale} />
      </main>
      <Footer dict={dict} locale={locale as Locale} />
      <FloatingDock locale={locale as Locale} />
    </>
  );
}
