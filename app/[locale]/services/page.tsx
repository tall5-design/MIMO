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

export const metadata: Metadata = {
  title: "Services · MIMO Kickstarter agency",
  description:
    "Three pillars (creative, ads, PR) backed by 4 research lenses, a 6-stage launch journey, and the rolodex eight years of relationships have built.",
};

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
        <PushJourney />
        <Research />
        <Services dict={dict} />
        <DesignSystem />
        <Network />
      </main>
      <Footer dict={dict} />
      <FloatingDock />
    </>
  );
}
