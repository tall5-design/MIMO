import Script from "next/script";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mimofb.com";

export function JsonLd({ locale }: { locale: string }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${BASE}#organization`,
        name: "MIMO",
        legalName: "MIMO Crowdfunding Agency",
        url: BASE,
        logo: `${BASE}/icon.png`,
        foundingDate: "2016",
        founders: [{ "@type": "Person", name: "MIMO Team" }],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hong Kong",
          addressCountry: "HK",
        },
        sameAs: [
          "https://www.kickstarter.com/profile/mimo",
          "https://www.indiegogo.com/individuals/mimo",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            email: "hi@mimofb.com",
            contactType: "Sales",
            areaServed: "Worldwide",
            availableLanguage: ["en", "zh"],
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${BASE}#service`,
        name: "Kickstarter & Indiegogo Crowdfunding Agency",
        description:
          "End-to-end crowdfunding agency operating Kickstarter and Indiegogo campaigns since 2016. Five $1M+ launches, $30M+ raised across 100+ projects, $10M+ ad spend on Meta and Google.",
        provider: { "@id": `${BASE}#organization` },
        areaServed: ["US", "GB", "DE", "JP", "KR", "TW"],
        serviceType: [
          "Crowdfunding campaign management",
          "Kickstarter campaign launch",
          "Indiegogo campaign launch",
          "Meta and Google ad management",
          "PR and influencer outreach",
          "BackerKit fulfillment",
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "100",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${BASE}#website`,
        url: BASE,
        name: "MIMO",
        inLanguage: locale,
        publisher: { "@id": `${BASE}#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How long does a Kickstarter campaign take from kickoff to launch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Typically 8–14 weeks. Week 1–2 strategy, Week 3–6 creative, Week 7–10 list-building, Week 11–14 verification and launch.",
            },
          },
          {
            "@type": "Question",
            name: "Do you refund if the campaign data is weak?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. If initial ad testing shows weak signal (high CPL, low engagement, poor landing conversion), we recommend no-launch and refund unused service fees.",
            },
          },
          {
            "@type": "Question",
            name: "Who owns the Kickstarter and ad accounts during the campaign?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The founder. We register all accounts under your brand email. You can revoke our access at any time.",
            },
          },
        ],
      },
    ],
  };

  return (
    <Script id="json-ld" type="application/ld+json" strategy="beforeInteractive">
      {JSON.stringify(data)}
    </Script>
  );
}
