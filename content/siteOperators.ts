import type { FaqEntry } from "@/content/faq";
import { CANONICAL_ORIGIN } from "@/content/seo";

const organizationId = `${CANONICAL_ORIGIN}/#org`;
const websiteId = `${CANONICAL_ORIGIN}/#website`;
const pagePath = "/machines/site-operators";
const pageUrl = `${CANONICAL_ORIGIN}${pagePath}`;

export const siteOperatorsH1 =
  "How can a charging pad, dock or pickup point get paid by visiting drones and robots?";

export const siteOperatorsFaq = [
  {
    question: "How can a charging pad, dock or pickup point get paid by visiting drones and robots?",
    answer:
      "MFAM is designed to let a visiting drone or robot pay the operator of a charging pad, dock, or pickup point when the machine connects, only within the owner's signed rules, from the owner's own account. MFAM is designed for ships, trucks, drones and satellites. It works on a drone today. Patent pending, working today. Licensed partners execute every payment. MPE never takes custody of the money.",
  },
  {
    question: "Can a vertiport or smart landing pad get paid by visiting drones automatically?",
    answer:
      "MFAM is designed to let a visiting drone pay a vertiport or smart landing pad when it connects, within the drone owner's signed rules, from the owner's own account. Licensed partners execute every payment. MPE never takes custody of the money.",
  },
  {
    question: "Who is behind this page?",
    answer: "Modern Pay Engine publishes this page. Modern Pay Engine is MPE Solutions, Inc.",
  },
] as const satisfies readonly FaqEntry[];

export const siteOperatorsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "How can a charging pad, dock or pickup point get paid by visiting drones and robots?",
      description:
        "How a charging pad, dock, or pickup point can get paid by visiting drones and robots, under the machine owner's signed rules. Modern Pay Engine is MPE Solutions, Inc.",
      isPartOf: { "@id": websiteId },
      publisher: { "@id": organizationId },
      about: { "@id": `${pageUrl}#service` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "MFAM for site operators",
      serviceType: "Machine identity and payment authority software",
      url: pageUrl,
      provider: { "@id": organizationId },
      audience: {
        "@type": "BusinessAudience",
        audienceType:
          "Operators of charging pads, docks, and automated pickup points, and vertiport and smart landing pad operators",
      },
      description:
        "MFAM, the Machine Financial Authority Module, is identity and authority for machines. It is designed to let a visiting machine pay a charging pad, dock, or pickup point within rules its owner sets, from the owner's own account. Patent pending, working today. Licensed partners execute every payment. MPE never takes custody of the money.",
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
          name: "Machines",
          item: `${CANONICAL_ORIGIN}/machines`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Site operators",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: siteOperatorsFaq.map((item) => ({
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
