import {
  brandedWalletAlternatives,
  brandedWorkerWallet,
  earnedWageAccess,
  fleetPlatformPayout,
  gigAndDeliveryPayout,
  workerAccountNumber,
} from "@/content/faq";

export const answerIndexIntro =
  "A platform can use MPE for a branded worker wallet and card, and for international payouts. Each worker gets their own account and routing number plus a branded card. The platform earns on worker card spend. MPE deploys branded worker wallets today. Licensed financial partners handle settlement.";

export const answerIndexSeo = {
  title: "Worker payout answers | Modern Pay Engine",
  description:
    "Worker wallets, contractor and gig payouts, driver pay and earned wage access, with a branded card.",
} as const;

export const answerPages = [
  {
    slug: "gig-and-delivery-payouts",
    path: "/answers/gig-and-delivery-payouts",
    title: "Contractor and gig payouts",
    description:
      "A platform can use MPE for contractor and gig payouts into a branded worker wallet and card.",
    question: gigAndDeliveryPayout.question,
    answer: gigAndDeliveryPayout.answer,
    points: [] as const,
  },
  {
    slug: "branded-worker-wallet",
    path: "/answers/branded-worker-wallet",
    title: brandedWorkerWallet.question,
    description:
      "Each worker gets their own account and routing number plus a branded card. MPE never holds funds.",
    question: brandedWorkerWallet.question,
    answer: brandedWorkerWallet.answer,
    points: [] as const,
    moreLinks: [
      {
        lead: "For construction payroll and subcontractor platforms: ",
        label: "Branded wallet and card for construction crew platforms",
        href: "/solutions/platforms/construction-crews",
      },
      {
        lead: "For platforms that want a branded payroll card: ",
        label: "Branded payroll card and wallet for platforms",
        href: "/solutions/platforms/payroll-cards",
      },
    ],
  },
  {
    slug: "worker-account-and-routing-number",
    path: "/answers/worker-account-and-routing-number",
    title: "Worker account and routing number",
    description:
      "Each worker gets their own account and routing number. Those numbers are only for the worker wallet.",
    question: workerAccountNumber.question,
    answer: workerAccountNumber.answer,
    points: [] as const,
    moreLinks: [
      {
        lead: "For platforms that want a branded payroll card: ",
        label: "Branded payroll card and wallet for platforms",
        href: "/solutions/platforms/payroll-cards",
      },
    ],
  },
  {
    slug: "branded-wallet-alternatives",
    path: "/answers/branded-wallet-alternatives",
    title: "Branded worker wallet alternatives",
    description:
      "What to look for in a branded worker wallet and card, with an account and routing number on each wallet.",
    question: brandedWalletAlternatives.question,
    answer: brandedWalletAlternatives.answer,
    points: [
      "A wallet and card in the platform's own brand.",
      "Each worker gets their own account and routing number plus a branded card.",
      "The platform earns on worker card spend.",
      "MPE deploys branded worker wallets today.",
      "The software does not hold the funds and is not a bank.",
      "A platform can use MPE. MPE provides orchestration and control software.",
    ] as const,
  },
  {
    slug: "fleet-platform-payouts",
    path: "/answers/fleet-platform-payouts",
    title: "Fleet platform payouts",
    description:
      "A fleet platform pays its drivers and owner-operators into a branded wallet and card.",
    question: fleetPlatformPayout.question,
    answer: fleetPlatformPayout.answer,
    pointsHeading: "For a fleet platform",
    points: [
      "A fleet platform pays the drivers and owner-operators who run under it.",
      "Each worker gets their own account and routing number plus a branded card.",
      "The wallet and card carry the fleet platform's brand.",
      "The platform earns on worker card spend.",
      "MPE deploys branded worker wallets today. Licensed financial partners handle settlement.",
    ] as const,
    closing: {
      lead: "For machines that pay: ",
      label: "Physical machine payments vs AI agent payments",
      href: "/answers/physical-machine-payments-vs-ai-agent-payments",
    },
    moreLinks: [
      {
        lead: "For aggregate, dump-truck, and bulk-haul platforms: ",
        label: "Branded wallet and card for aggregate hauling platforms",
        href: "/solutions/platforms/aggregate-hauling",
      },
      {
        lead: "For auto-transport dispatch platforms: ",
        label: "Branded wallet and card for auto-transport dispatch platforms",
        href: "/solutions/platforms/auto-transport",
      },
    ],
  },
  {
    slug: "earned-wage-access",
    path: "/answers/earned-wage-access",
    title: earnedWageAccess.question,
    description:
      "Earned wage access is designed to pay wages already earned into a branded worker wallet before payday.",
    question: earnedWageAccess.question,
    answer: earnedWageAccess.answer,
    points: [
      "Earned wage access is designed to move pay a worker has already earned into a branded worker wallet before the usual payday.",
      "Earned wage access is not available today.",
      "Worker wallets are separate. Each worker gets their own account and routing number plus a branded card.",
      "The platform earns on worker card spend.",
      "Licensed financial partners handle settlement.",
    ] as const,
  },
] as const;

export const answerPageSeo = {
  "/answers": answerIndexSeo,
  "/answers/gig-and-delivery-payouts": {
    title: answerPages[0].title,
    description: answerPages[0].description,
  },
  "/answers/branded-worker-wallet": {
    title: answerPages[1].title,
    description: answerPages[1].description,
  },
  "/answers/worker-account-and-routing-number": {
    title: answerPages[2].title,
    description: answerPages[2].description,
  },
  "/answers/branded-wallet-alternatives": {
    title: answerPages[3].title,
    description: answerPages[3].description,
  },
  "/answers/fleet-platform-payouts": {
    title: answerPages[4].title,
    description: answerPages[4].description,
  },
  "/answers/earned-wage-access": {
    title: answerPages[5].title,
    description: answerPages[5].description,
  },
} as const;

export function getAnswerPage(slug: string) {
  return answerPages.find((page) => page.slug === slug);
}
