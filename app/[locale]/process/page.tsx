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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "zh"
    ? {
        title: "流程 · MIMO Kickstarter 上线制作方法",
        description: "从产品 brief、campaign 方向、拍摄、剪辑到交付与复盘的清晰 Kickstarter 上线制作流程。",
      }
    : {
        title: "Process · MIMO Kickstarter Launch Production Workflow",
        description: "A clear Kickstarter launch workflow from product brief, campaign direction, shoot, and edits to delivery and rollout review.",
      };
}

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
        <PledgeDemo locale={locale as Locale} />
        <Comparison locale={locale as Locale} />
      </main>
      <Footer dict={dict} locale={locale as Locale} />
      <FloatingDock locale={locale as Locale} />
    </>
  );
}
