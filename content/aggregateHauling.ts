import type { FaqEntry } from "@/content/faq";
import { CANONICAL_ORIGIN } from "@/content/seo";

const organizationId = `${CANONICAL_ORIGIN}/#org`;
const websiteId = `${CANONICAL_ORIGIN}/#website`;
const pagePath = "/solutions/platforms/aggregate-hauling";
const pageUrl = `${CANONICAL_ORIGIN}${pagePath}`;

export const aggregateHaulingH1 =
  "Branded wallet and card for aggregate and dump-truck hauling platforms";

export const aggregateHaulingFaq = [
  {
    question: "How can an aggregate hauling platform pay owner-operator haulers into a branded wallet?",
    answer:
      "An aggregate, dump-truck, or bulk-haul platform can use Modern Pay Engine to pay per load or per ticket into a wallet and card that carry the platform's brand. Each worker wallet can have its own account and routing number. If the platform already runs quick pay, the wallet can sit alongside it. MPE never takes custody of the money. Licensed partners execute every payment.",
  },
  {
    question: "Who is behind this page?",
    answer: "Modern Pay Engine publishes this page. Modern Pay Engine is MPE Solutions, Inc.",
  },
] as const satisfies readonly FaqEntry[];

export const aggregateHaulingJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Branded wallet and card for aggregate and dump-truck hauling platforms",
      description:
        "For aggregate, dump-truck, and bulk-haul platforms: pay per load or per ticket into a wallet and card that carry the platform's brand. Modern Pay Engine is MPE Solutions, Inc.",
      isPartOf: { "@id": websiteId },
      publisher: { "@id": organizationId },
      about: { "@id": `${pageUrl}#service` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Branded wallet and card for aggregate hauling platforms",
      serviceType: "Payment orchestration software",
      url: pageUrl,
      provider: { "@id": organizationId },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Aggregate, dump-truck, and bulk-haul platforms",
      },
      description:
        "Pay per load or per ticket into a wallet and card that carry the platform's brand. Each worker wallet can have its own account and routing number. MPE never takes custody of the money. Licensed partners execute every payment.",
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
          name: "Aggregate hauling",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: aggregateHaulingFaq.map((item) => ({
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
