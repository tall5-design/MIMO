import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { LiveTicker } from "@/components/live-ticker";
import { Hero } from "@/components/sections/hero";
import { LiveStats } from "@/components/sections/live-stats";
import { PressLogos } from "@/components/sections/press-logos";
import { WhyMimo } from "@/components/sections/why-mimo";
import { Featured } from "@/components/sections/featured";
import { Awards } from "@/components/sections/awards";
import { CapacityStrip } from "@/components/sections/capacity-strip";
import { Testimonials } from "@/components/sections/testimonials";
import { QrContact } from "@/components/sections/qr-contact";
import { Footer } from "@/components/sections/footer";
import { FloatingDock } from "@/components/floating-dock";
import { SocialProof } from "@/components/social-proof";
import { MobileCta } from "@/components/mobile-cta";
import { ExitIntent } from "@/components/exit-intent";
import { CalModal } from "@/components/cal-modal";

export default async function Page({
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
      <LiveTicker />
      <main id="main" className="flex-1">
        <Hero dict={dict} />
        <PressLogos />
        <LiveStats />
        <WhyMimo />
        <Featured dict={dict} />
        <Awards dict={dict} />
        <Testimonials dict={dict} />
        <CapacityStrip />
        <QrContact />
      </main>
      <Footer dict={dict} />
      <FloatingDock />
      <SocialProof />
      <MobileCta />
      <ExitIntent />
      <CalModal />
    </>
  );
}
