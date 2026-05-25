import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Presenter } from "@/components/presenter";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata = {
  title: "MIMO · Sales presentation",
  description: "Fullscreen pitch mode for in-person meetings.",
  robots: { index: false, follow: false },
};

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
