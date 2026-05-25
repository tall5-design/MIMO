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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "zh"
    ? {
        title: "关于 MIMO · 视频、社媒与双语内容团队",
        description: "MIMO 来自香港，为品牌、创始人、餐饮、酒店和生活方式业务制作高质感内容。",
      }
    : {
        title: "About MIMO · Video, Social, and Bilingual Content Team",
        description: "MIMO is a Hong Kong-based creative partner for premium video, social, and bilingual content production.",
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

  return (
    <>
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
      </main>
      <Footer dict={dict} />
      <FloatingDock locale={locale as Locale} />
    </>
  );
}
