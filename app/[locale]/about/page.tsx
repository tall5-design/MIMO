import { notFound } from "next/navigation";
import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "About MIMO · Crowdfunding agency operating since 2016",
  description:
    "MIMO is a Hong Kong-based crowdfunding agency. Five $1M+ launches, $30M+ raised, 2022 IGG Best Copywriting Award. Founder, team, the rolodex.",
};

export default async function AboutPage({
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
        <PageHeader locale={locale as Locale} page="about" />
        <Origins />
        <Founder />
        <Awards dict={dict} />
        <VideoTestimonials />
        <FounderSlack />
        <Categories dict={dict} />
      </main>
      <Footer dict={dict} />
      <FloatingDock />
    </>
  );
}
