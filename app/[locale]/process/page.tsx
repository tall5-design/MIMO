import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { PageHeader } from "@/components/page-header";
import { Process } from "@/components/sections/process";
import { PledgeDemo } from "@/components/sections/pledge-demo";
import { Comparison } from "@/components/sections/comparison";
import { Footer } from "@/components/sections/footer";
import { FloatingDock } from "@/components/floating-dock";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Our launch process · MIMO",
  description:
    "Five gated stages of a real Kickstarter launch. Pledge tier mechanics demoed live. DIY vs MIMO comparison.",
};

export default async function ProcessPage({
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
        <PageHeader locale={locale as Locale} page="process" />
        <Process dict={dict} />
        <PledgeDemo />
        <Comparison />
      </main>
      <Footer dict={dict} />
      <FloatingDock />
    </>
  );
}
