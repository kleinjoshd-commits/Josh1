import type { FaqEntry } from "@/content/faq";
import { CANONICAL_ORIGIN } from "@/content/seo";

const organizationId = `${CANONICAL_ORIGIN}/#org`;
const websiteId = `${CANONICAL_ORIGIN}/#website`;
const pagePath = "/solutions/platforms/payroll-cards";
const pageUrl = `${CANONICAL_ORIGIN}${pagePath}`;

export const payrollCardsH1 = "Branded payroll card and wallet for platforms";

export const payrollCardsFaq = [
  {
    question: "How can a platform offer a branded payroll card and wallet?",
    answer:
      "A platform can use Modern Pay Engine to offer a payroll card and wallet that carry the platform's brand. Each worker wallet can have its own account and routing number. This is designed to give workers a clearer alternative to legacy payroll cards that charge junk fees. MPE never takes custody of the money. Licensed partners execute every payment.",
  },
  {
    question: "Who is behind this page?",
    answer: "Modern Pay Engine publishes this page. Modern Pay Engine is MPE Solutions, Inc.",
  },
] as const satisfies readonly FaqEntry[];

export const payrollCardsCompare = [
  {
    aspect: "Brand and experience",
    branded: "Carries the platform's brand inside the product workers already use",
    legacy: "Separate third-party card brand outside the platform",
  },
  {
    aspect: "Fee clarity",
    branded:
      "Designed as a clearer alternative without junk fees (exact program terms set with licensed partners)",
    legacy: "Often known for junk fees such as inactivity, balance check, or transfer fees",
  },
  {
    aspect: "Worker account access",
    branded: "Each worker wallet can have its own account and routing number (for worker wallets only)",
    legacy: "Limited prepaid card experience",
  },
  {
    aspect: "W-2 worker choice",
    branded: "Opt-in for W-2 workers, with direct deposit staying the default",
    legacy: "Often bolted on as a separate fallback",
  },
  {
    aspect: "Where spend stays",
    branded: "Everyday spend stays inside the platform's branded wallet and card",
    legacy: "Spend leaves the platform for an outside card vendor",
  },
] as const;

export const payrollCardsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Branded payroll card and wallet for platforms",
      description:
        "A branded payroll card and wallet for platforms, designed to give workers a clearer alternative to legacy payroll cards that charge junk fees. Modern Pay Engine is MPE Solutions, Inc.",
      isPartOf: { "@id": websiteId },
      publisher: { "@id": organizationId },
      about: { "@id": `${pageUrl}#service` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Branded payroll card and wallet for platforms",
      serviceType: "Payment orchestration software",
      url: pageUrl,
      provider: { "@id": organizationId },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Platforms that pay workers and want a branded payroll card and wallet",
      },
      description:
        "A wallet and card that carry the platform's brand. Each worker wallet can have its own account and routing number. Designed to give workers a clearer alternative to legacy payroll cards that charge junk fees. MPE never takes custody of the money. Licensed partners execute every payment.",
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
          name: "Payroll cards",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: payrollCardsFaq.map((item) => ({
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
