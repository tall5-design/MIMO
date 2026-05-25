const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mimofb.com";

export function JsonLd({ locale }: { locale: string }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${BASE}#organization`,
        name: "MIMO",
        legalName: "MIMO",
        url: BASE,
        logo: `${BASE}/icon.png`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hong Kong",
          addressCountry: "HK",
        },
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
        name: "Premium Video, Social, and Content Production",
        description:
          "MIMO creates cinematic video, social campaigns, bilingual copy, and full-service content systems for brands, founders, restaurants, hospitality, and lifestyle businesses.",
        provider: { "@id": `${BASE}#organization` },
        areaServed: "Worldwide",
        serviceType: [
          "Video production",
          "Social media content production",
          "Restaurant and hospitality content",
          "Lifestyle campaign assets",
          "Bilingual English and Simplified Chinese copy",
          "Content strategy and rollout support",
        ],
        offers: {
          "@type": "Offer",
          price: "8000",
          priceCurrency: "USD",
          name: "Full-service content package",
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
            name: locale === "zh" ? "8,000 美元全案包含什么？" : "What does the $8,000 package include?",
            acceptedAnswer: {
              "@type": "Answer",
              text: locale === "zh"
                ? "包含创意策略、制作计划、拍摄执行、剪辑、字幕、图片选择、英文文案、需要时的简体中文文案、内容日历建议和上线复盘。"
                : "It includes creative strategy, production planning, shoot execution, editing, subtitles, photo selects, English copy, Simplified Chinese copy when needed, content calendar support, and rollout review.",
            },
          },
          {
            "@type": "Question",
            name: locale === "zh" ? "是否保证播放量或销售？" : "Do you guarantee views or sales?",
            acceptedAnswer: {
              "@type": "Answer",
              text: locale === "zh"
                ? "不保证。MIMO 不编造确定性，而是提供高质量素材、清晰表达和可执行的上线系统。"
                : "No. MIMO does not promise results it cannot control. We provide high-quality assets, clear messaging, and a practical rollout system.",
            },
          },
          {
            "@type": "Question",
            name: locale === "zh" ? "可以做简体中文文案吗？" : "Can you handle Simplified Chinese copy?",
            acceptedAnswer: {
              "@type": "Answer",
              text: locale === "zh"
                ? "可以。简体中文会按本地语感重写，不做机器式直译。"
                : "Yes. Simplified Chinese copy is rewritten for native tone rather than translated line by line.",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      id="json-ld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
