import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { PageHeader } from "@/components/page-header";
import { QrContact } from "@/components/sections/qr-contact";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { FloatingDock } from "@/components/floating-dock";
import { CalModal } from "@/components/cal-modal";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Contact MIMO · hi@mimofb.com · WeChat alligator003",
  description:
    "Tell us about your product. We reply within one business day from Hong Kong. WeChat, email, or contact form.",
};

export default async function ContactPage({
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
        <PageHeader locale={locale as Locale} page="contact" />
        <QrContact />
        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
      <FloatingDock />
      <CalModal />
    </>
  );
}
