import type { FaqEntry } from "@/content/faq";
import { CANONICAL_ORIGIN } from "@/content/seo";

const organizationId = `${CANONICAL_ORIGIN}/#org`;
const websiteId = `${CANONICAL_ORIGIN}/#website`;
const pagePath = "/solutions/platforms/construction-crews";
const pageUrl = `${CANONICAL_ORIGIN}${pagePath}`;

export const constructionCrewsH1 =
  "Branded wallet and card for construction payroll and crew platforms";

export const constructionCrewsFaq = [
  {
    question: "How can a construction payroll platform offer crews a branded wallet and card?",
    answer:
      "A construction payroll or subcontractor platform can use Modern Pay Engine so crew pay lands in a wallet and card that carry the platform's brand. The wallet can sit alongside any early pay the platform already offers. For W-2 crews, the wallet is opt-in and direct deposit stays the default. MPE never takes custody of the money. Licensed partners execute every payment.",
  },
  {
    question: "Who is behind this page?",
    answer: "Modern Pay Engine publishes this page. Modern Pay Engine is MPE Solutions, Inc.",
  },
] as const satisfies readonly FaqEntry[];

export const constructionCrewsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Branded wallet and card for construction payroll and crew platforms",
      description:
        "For construction payroll and subcontractor platforms: crew pay into a wallet and card that carry the platform's brand. Modern Pay Engine is MPE Solutions, Inc.",
      isPartOf: { "@id": websiteId },
      publisher: { "@id": organizationId },
      about: { "@id": `${pageUrl}#service` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Branded wallet and card for construction crew platforms",
      serviceType: "Payment orchestration software",
      url: pageUrl,
      provider: { "@id": organizationId },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Construction payroll and subcontractor platforms",
      },
      description:
        "Crew pay into a wallet and card that carry the platform's brand, alongside any early pay the platform already offers. For W-2 crews, the wallet is opt-in and direct deposit stays the default. MPE never takes custody of the money. Licensed partners execute every payment.",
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
          name: "Construction crews",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: constructionCrewsFaq.map((item) => ({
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
