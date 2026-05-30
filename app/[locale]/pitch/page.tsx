import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import { locales, type Locale } from "@/lib/i18n/config";
import { PitchDeck } from "@/components/pitch-deck";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title:
      locale === "zh"
        ? "MIMO · 客户提案 Kickstarter 上线方案"
        : "MIMO · Client pitch · Kickstarter launch plan",
    description:
      locale === "zh"
        ? "向潜在客户介绍 MIMO 如何把产品带上 Kickstarter：流程、团队、设计、视频、广告。"
        : "How MIMO takes a product to Kickstarter — process, team, design, video, ads.",
    robots: { index: false, follow: false },
  };
}

export default async function PitchPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  return (
    <Suspense fallback={null}>
      <PitchDeck locale={locale as Locale} />
    </Suspense>
  );
}
