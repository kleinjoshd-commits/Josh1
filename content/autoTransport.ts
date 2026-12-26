import type { FaqEntry } from "@/content/faq";
import { CANONICAL_ORIGIN } from "@/content/seo";

const organizationId = `${CANONICAL_ORIGIN}/#org`;
const websiteId = `${CANONICAL_ORIGIN}/#website`;
const pagePath = "/solutions/platforms/auto-transport";
const pageUrl = `${CANONICAL_ORIGIN}${pagePath}`;

export const autoTransportH1 =
  "Branded wallet and card for auto-transport dispatch platforms";

export const autoTransportFaq = [
  {
    question: "How can an auto-transport dispatch platform offer carriers a branded wallet and card?",
    answer:
      "An auto-transport dispatch platform can use Modern Pay Engine so carrier pay lands in a wallet and card that carry the platform's brand. The wallet can sit alongside the platform's existing faster-pay option and any existing fuel card. MPE never takes custody of the money. Licensed partners execute every payment.",
  },
  {
    question: "Who is behind this page?",
    answer: "Modern Pay Engine publishes this page. Modern Pay Engine is MPE Solutions, Inc.",
  },
] as const satisfies readonly FaqEntry[];

export const autoTransportJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Branded wallet and card for auto-transport dispatch platforms",
      description:
        "For auto-transport dispatch platforms: carrier pay into a wallet and card that carry the platform's brand, alongside faster pay the platform already offers. Modern Pay Engine is MPE Solutions, Inc.",
      isPartOf: { "@id": websiteId },
      publisher: { "@id": organizationId },
      about: { "@id": `${pageUrl}#service` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Branded wallet and card for auto-transport dispatch platforms",
      serviceType: "Payment orchestration software",
      url: pageUrl,
      provider: { "@id": organizationId },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Auto-transport and car-hauler dispatch platforms",
      },
      description:
        "Carrier pay into a wallet and card that carry the platform's brand, sitting alongside the platform's existing faster-pay option. MPE never takes custody of the money. Licensed partners execute every payment.",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${CANONICAL_ORIGIN}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Platforms",
          item: `${CANONICAL_ORIGIN}/solutions/platforms`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Auto-transport",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: autoTransportFaq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;
