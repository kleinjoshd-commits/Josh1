import type { FaqEntry } from "@/content/faq";
import { CANONICAL_ORIGIN } from "@/content/seo";

const organizationId = `${CANONICAL_ORIGIN}/#org`;
const pageUrl = `${CANONICAL_ORIGIN}/tools/card-revenue-calculator`;

export const cardRevenueFaq = [
  {
    question: "What does this calculator estimate?",
    answer:
      "It estimates illustrative annual card revenue to a platform when contractors and crews spend from a platform-branded wallet and card. Every input is an illustrative assumption the visitor can change. The result is an illustrative estimate, not a quote or a forecast.",
  },
  {
    question: "What if our platform already offers early pay?",
    answer:
      "The branded wallet and card can sit alongside an early pay program the platform already offers. The calculator is about card spend from the wallet, not about replacing early pay.",
  },
  {
    question: "Who publishes this calculator?",
    answer:
      "Modern Pay Engine publishes this calculator. Modern Pay Engine is MPE Solutions, Inc. MPE never takes custody of the money. Licensed partners execute every payment.",
  },
] as const satisfies readonly FaqEntry[];

export const cardRevenueDisclaimer =
  "Every input on this calculator is an illustrative assumption you can change. The result is an illustrative estimate, not a quote, a forecast, or a statement of MPE revenue.";

export const cardRevenueStandardCopy =
  "Payouts can land in a branded wallet. Crews can then spend from that wallet on the branded card. The figures below follow only the assumptions you set.";

export const cardRevenueEarlyPayCopy =
  "The branded wallet and card can sit alongside an early pay program the platform already offers. The calculator is about card spend from the wallet, not about replacing early pay.";

export const cardRevenueEarlyPayCallout =
  "Keep your existing early pay. Add a second revenue stream on everyday spend (fuel, supplies, payroll spend), or use card revenue to cut cash-out fees and boost worker retention.";

export const cardRevenueJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${pageUrl}#app`,
      name: "Branded card revenue calculator",
      url: pageUrl,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Illustrative calculator for platforms. It estimates card revenue when contractors and crews spend from a platform-branded wallet and card. Every input is an illustrative assumption. The result is an illustrative estimate, not a quote or a forecast. Modern Pay Engine is MPE Solutions, Inc.",
      publisher: { "@id": organizationId },
      provider: { "@id": organizationId },
      isAccessibleForFree: true,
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
          name: "Card revenue calculator",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: cardRevenueFaq.map((item) => ({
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
