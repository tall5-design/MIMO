import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Presenter } from "@/components/presenter";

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
    title: locale === "zh" ? "MIMO · 销售演示" : "MIMO · Sales presentation",
    description: locale === "zh" ? "面向客户会议的全屏案例演示。" : "Fullscreen pitch mode for customer meetings.",
    robots: { index: false, follow: false },
  };
}

export default async function PresentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const dict = getDictionary(locale as Locale);
  return <Presenter dict={dict} locale={locale as Locale} />;
}
