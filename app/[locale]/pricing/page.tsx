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

export const metadata: Metadata = {
  title: "Pricing & engagement · MIMO Kickstarter agency",
  description:
    "Three ways to work with us — audit, pre-launch, full-campaign. Refund clause if data is weak. Capacity capped at 4 campaigns per quarter.",
};

export default async function PricingPage({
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
        <PageHeader locale={locale as Locale} page="pricing" />
        <Pricing dict={dict} />
        <Guarantee dict={dict} />
        <CapacityStrip />
        <RoiCalculator />
        <Quiz />
        <FAQ />
      </main>
      <Footer dict={dict} />
      <FloatingDock />
    </>
  );
}
