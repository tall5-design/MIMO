import "../globals.css";
import { notFound } from "next/navigation";
import { Toaster } from "sonner";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { JsonLd } from "@/components/json-ld";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mimofb.com";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-jb",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const dict = getDictionary(locale as Locale);

  return {
    metadataBase: new URL(BASE),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        zh: "/zh",
        "x-default": "/en",
      },
      types: {
        "application/rss+xml": `/${locale}/blog/rss.xml`,
      },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: "website",
      url: `${BASE}/${locale}`,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      siteName: "MIMO",
      images: [
        {
          url: `/og`,
          width: 1200,
          height: 630,
          alt: "MIMO - premium Kickstarter video and launch content",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [`/og`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    keywords: [
      "Kickstarter video production",
      "Kickstarter campaign page assets",
      "product launch video",
      "crowdfunding launch content",
      "Kickstarter copywriting",
      "bilingual launch agency",
      "Simplified Chinese copywriting",
      "premium product launch studio",
    ],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const htmlLang = locale === "zh" ? "zh-CN" : "en";

  return (
    <html
      lang={htmlLang}
      className={`${inter.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* No-flash theme bootstrap: a render-blocking static script that
            applies the saved theme before first paint. Sync is intentional. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
        <link rel="preconnect" href="https://img1.wsimg.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://img1.wsimg.com" />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-[var(--color-paper)] text-[var(--color-ink-900)]">
        <a href="#main" className="skip-link">Skip to content</a>
        <JsonLd locale={locale} />
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: "16px",
              border: "1px solid var(--color-ink-100)",
              background: "var(--color-paper)",
              color: "var(--color-ink-900)",
            },
          }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
