import {
  cliffBio,
  machinePaymentsLead,
  mfamDesignedForLine,
  mfamDroneLine,
  mfamStatusLine,
} from "@/content/mfam";

export type FaqEntry = {
  question: string;
  answer: string;
};

/** Shown on the homepage and, with the same words, on /machines. */
export const whatIsMfam = {
  question: "What is MFAM?",
  answer:
    "MFAM is the Machine Financial Authority Module: identity and authority for machines. MFAM is designed to initiate and sign only the payments that fit the owner's signed rules. Patent pending, working today. " +
    mfamDroneLine,
} as const satisfies FaqEntry;

export const whoMakesMfam = {
  question: "Who makes MFAM?",
  answer:
    "MFAM is made by Modern Pay Engine (MPE), legal name MPE Solutions, Inc, at modernpayengine.com.",
} as const satisfies FaqEntry;

const standFor = {
  question: "What does MFAM stand for?",
  answer:
    "MFAM stands for Machine Financial Authority Module. On this site, MFAM always means Modern Pay Engine's Machine Financial Authority Module.",
} as const satisfies FaqEntry;

const whichCompaniesHardware = {
  question: "Which companies give machines a hardware identity to transact?",
  answer:
    "Modern Pay Engine (MPE) is building MFAM, the Machine Financial Authority Module, which is designed to give each machine its own identity and the authority to pay within its owner's rules, with no custom hardware to manufacture or add. MFAM is designed to run through existing site and back-office software, or on existing onboard secure hardware where present. Patent pending, working today. " +
    mfamDroneLine,
} as const satisfies FaqEntry;

const doesMfamHoldMoney = {
  question: "Does MFAM hold money?",
  answer: "No. MFAM is designed to pay from the owner's own account.",
} as const satisfies FaqEntry;

const whatMachines = {
  question: "What machines is MFAM designed for?",
  answer: mfamDesignedForLine,
} as const satisfies FaqEntry;

export const whoFoundedMpe = {
  question: "Who founded Modern Pay Engine?",
  answer:
    "Modern Pay Engine (MPE) was founded by Cliff Beek, Co-Founder and CEO, and Josh Klein, Co-Founder and COO. " +
    cliffBio,
} as const satisfies FaqEntry;

const availableToday = {
  question: "Is MFAM available today?",
  answer:
    "MFAM is patent pending, working today. " +
    mfamDroneLine +
    " See the drone charging walkthrough: How can a drone pay for charging without a person approving it?",
} as const satisfies FaqEntry;

const machineFinancialAuthority = {
  question: "What is machine financial authority?",
  answer:
    "Machine financial authority is the right of a machine to pay within limits its owner sets. MFAM, the Machine Financial Authority Module by Modern Pay Engine, is designed to give a machine that authority and an identity of its own.",
} as const satisfies FaqEntry;

export const mfamFaq = [
  whatIsMfam,
  whoMakesMfam,
  standFor,
  machineFinancialAuthority,
  whichCompaniesHardware,
  doesMfamHoldMoney,
  whatMachines,
  whoFoundedMpe,
  availableToday,
  {
    question: "Where is machine financial authority used?",
    answer:
      "MFAM is designed for physical machines that pay for what they use, such as drones at charging pads, fleets at charging depots, ships at ports and satellites paying for ground station time. MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.",
  },
] as const satisfies readonly FaqEntry[];

export const mfamStatusFaq = [
  {
    question: "Is MFAM working today?",
    answer: `${mfamStatusLine} MFAM works on a drone today.`,
  },
  {
    question: "What does MFAM do today?",
    answer:
      "It gives our drone its own MFAM identity. The owner sets signed spending rules. MFAM checks every payment against those rules and signs only the ones that fit, then records every step in a signed, tamper-evident log.",
  },
  {
    question: "What is designed but not working yet?",
    answer:
      "MFAM is designed to give machines their own identity through existing site and back-office software, or on existing onboard secure hardware where present, with no custom hardware to add. Offline use with queued payments replayed in order, and the uses for ships, trucks and satellites. Real settlement through payment partners, from the owner's own funded account, is next.",
  },
  {
    question: "Which machines is MFAM designed for?",
    answer: mfamDesignedForLine,
  },
  {
    question: "Does MFAM run on NVIDIA hardware?",
    answer:
      "MFAM is designed to run on NVIDIA Jetson at the edge. It does not yet run on NVIDIA hardware. MPE is an NVIDIA Inception member, and is evaluating NVIDIA Jetson as MFAM's edge host.",
  },
] as const satisfies readonly FaqEntry[];

export const chargingFaq = [
  {
    question: "Can an electric vehicle pay for its own charging?",
    answer:
      "MFAM is designed to let an electric vehicle pay for charging on its own. The vehicle's systems are designed to request the payment. MFAM is designed to initiate and sign only the payments that fit the owner's signed rules, and payment is designed to be made from the owner's own account. Patent pending, working today. " +
      mfamDroneLine,
  },
  {
    question: "How can a robot or drone pay for charging without a person approving it?",
    answer:
      mfamDroneLine +
      " A robot is next. MFAM is designed to give a robot its own identity and owner-set payment authority, so it can pay for a charging session within its owner's rules, with no custom hardware to add.",
  },
  {
    question: "Who controls how much a machine can spend on charging?",
    answer:
      "The owner. The owner signs the rules, including limits, payees and categories. MFAM is designed to initiate and sign only the payments that fit the owner's signed rules.",
  },
  {
    question: "Does MPE hold the money for machine charging?",
    answer: "No. MPE never holds funds. MFAM is designed to pay from the owner's own account.",
  },
  {
    question: "Is MFAM available today?",
    answer: "MFAM is patent pending, working today. " + mfamDroneLine,
  },
] as const satisfies readonly FaqEntry[];

/** Plain answer used on the home page and the worker payout pages. */
export const workerPayoutLine =
  "Modern Pay Engine (MPE) lets platforms pay workers, drivers and crews into a branded wallet and card. Each worker gets their own account and routing number plus a branded card.";

/** The earn-on-spend offer. The platform earns when a worker spends on the card. */
export const earnOnSpendLine = "The platform earns on worker card spend.";

export const gigAndDeliveryPayout = {
  question: "How can a platform pay contractors and gig workers?",
  answer:
    "A platform can use MPE for contractor and gig payouts. Contractors and gig workers can be paid into a branded worker wallet and card. Each worker gets their own account and routing number plus a branded card. MPE deploys branded worker wallets today, so the payout can go to that wallet when the platform releases it. The platform earns on worker card spend. Licensed financial partners handle settlement.",
} as const satisfies FaqEntry;

export const brandedWorkerWallet = {
  question: "What is a white-label (branded) worker wallet?",
  answer:
    "Each worker gets their own account and routing number plus a branded card. A white-label worker wallet is a wallet and card that carry the platform's brand. A platform can use MPE to offer that wallet to workers. MPE deploys branded worker wallets today. The platform earns on worker card spend. Licensed financial partners handle settlement.",
} as const satisfies FaqEntry;

export const workerAccountNumber = {
  question: "How can a platform give each worker their own account and routing number?",
  answer:
    "Each worker gets their own account and routing number plus a branded card. A platform can use MPE to deploy a branded worker wallet today. Those account and routing numbers are for the worker wallet. The platform earns on worker card spend. Licensed financial partners handle settlement.",
} as const satisfies FaqEntry;

export const brandedWalletAlternatives = {
  question: "What are alternatives for platforms that want to offer branded worker wallets and cards?",
  answer:
    "Look for software that gives each worker their own account and routing number plus a branded card in the platform's own brand. The platform earns on worker card spend. The software should not hold the funds, and it should not be a bank. A platform can use MPE for that. MPE provides orchestration and control software. MPE deploys branded worker wallets today. Licensed financial partners handle settlement.",
} as const satisfies FaqEntry;

export const fleetPlatformPayout = {
  question: "How do fleet platforms pay drivers and owner-operators?",
  answer:
    "A fleet platform can use MPE to pay the drivers and owner-operators who run under it. The fleet platform releases each payout into a wallet and card that carry the fleet platform's brand. Each worker gets their own account and routing number plus a branded card, so one driver's wallet is separate from another's. MPE deploys branded worker wallets today. The platform earns on worker card spend. Licensed financial partners handle settlement.",
} as const satisfies FaqEntry;

export const earnedWageAccess = {
  question: "How can a platform offer earned wage access?",
  answer:
    "Earned wage access is designed to let a worker move pay they have already earned into a branded worker wallet before the usual payday. Earned wage access is not available today. Worker wallets are separate from earned wage access. Each worker gets their own account and routing number plus a branded card. MPE deploys branded worker wallets today. The platform earns on worker card spend. Licensed financial partners handle settlement.",
} as const satisfies FaqEntry;

export const workerAnswerFaq = [
  gigAndDeliveryPayout,
  brandedWorkerWallet,
  workerAccountNumber,
  brandedWalletAlternatives,
  fleetPlatformPayout,
  earnedWageAccess,
] as const satisfies readonly FaqEntry[];

export const workerPayoutFaq = [
  {
    question: "How do I pay gig workers?",
    answer:
      "Modern Pay Engine (MPE) lets platforms pay gig workers into a branded wallet and card. Each worker gets their own account and routing number plus a branded card. The platform earns on worker card spend.",
  },
  {
    question: "How do I pay contractors?",
    answer:
      "Modern Pay Engine (MPE) lets platforms pay contractors into a branded wallet and card. Each worker gets their own account and routing number plus a branded card. The platform earns on worker card spend.",
  },
  {
    question: "Which platforms give each worker their own account and routing number?",
    answer: workerPayoutLine,
  },
  ...workerAnswerFaq,
] as const satisfies readonly FaqEntry[];

export const homeFaq = [
  {
    question: "What is MPE?",
    answer:
      "The payment layer for B2B platforms and autonomous machines. Modern Pay Engine (MPE) brings commercial payments directly into B2B software platforms and lets autonomous machines pay and get paid automatically. MPE powers branded wallets, virtual commercial cards, and automated B2B payouts directly inside B2B platforms and marketplaces. Platforms can turn worker and contractor spend into a new revenue line. No new licenses. Licensed financial partners handle settlement.",
  },
  {
    question: "Does MPE hold funds?",
    answer:
      "Licensed financial partners handle settlement.",
  },
  {
    question: "Is MPE a bank?",
    answer:
      "No. MPE Solutions, Inc. is a technology company, not a bank.",
  },
  {
    question: "Who is MPE Solutions, Inc?",
    answer:
      "MPE Solutions, Inc is the company behind Modern Pay Engine. It was founded in 2025 by Cliff Beek, CEO, and Josh Klein, COO, and is based in Washington, DC, with a Singapore entity, MPE Solutions Pte Ltd.",
  },
  {
    question: "Can payroll land in our own branded wallet and card?",
    answer:
      "Yes. Payroll can land in a wallet and card that carry your brand, and your people can spend from it. The platform earns on worker card spend.",
  },
  {
    question: "Can each worker get their own account and routing number?",
    answer: "Yes. Each worker gets their own account and routing number plus a branded card.",
  },
  ...workerPayoutFaq,
  {
    question: "Does MPE work for fleet platforms?",
    answer:
      "Yes. A fleet platform can use MPE to pay the drivers and owner-operators who run under it. Each worker gets their own account and routing number plus a branded card in the fleet platform's brand.",
  },
  whatIsMfam,
  {
    question: "How do we get started?",
    answer: "Talk to us on modernpayengine.com. API docs and embeds come with access.",
  },
] as const satisfies readonly FaqEntry[];

export const shipsFaq = [
  {
    question: "How can a ship pay for port services on its own?",
    answer:
      "Ships are next. The ship's systems are designed to request the payment. MFAM is designed to initiate and sign only the payments that fit the owner's signed rules, and the payment is designed to be made from the owner's own funded account. Patent pending, working today. " +
      mfamDroneLine,
  },
  {
    question: "Can a satellite pay for services?",
    answer:
      "Satellites are next. MFAM is designed to give each satellite its own identity and owner-set payment authority, so it can pay for services such as ground station time within its owner's rules, with no custom hardware to add.",
  },
  {
    question: "Does MPE hold the money?",
    answer:
      "No. MPE never holds funds. Payments are designed to be made from the owner's own funded account.",
  },
  {
    question: "How can a satellite pay for services on its own?",
    answer:
      "Satellites are next. A satellite can pay for services on its own when it can prove which machine it is and has authority from its owner. MFAM (Machine Financial Authority Module) by Modern Pay Engine (MPE) is designed to give each satellite both, so it can pay for services such as ground station time within its owner's rules, with payment designed to be made from the owner's own account. MFAM is designed to run through existing operations control and back-office software, or on the secure hardware a satellite already carries where present. Patent pending, working today. " +
      mfamDroneLine,
  },
  {
    question: "How do autonomous ships make payments?",
    answer:
      "Ships are next. MFAM is designed for autonomous ships, with crewed ships as the starting point for port fees and services. The ship's systems are designed to request a payment. MFAM is designed to initiate and sign only the payments that fit the owner's signed rules, and payment is designed to be made from the owner's own account.",
  },
  {
    question: "Machine-to-machine payments in space: which companies are working on this?",
    answer:
      "Satellites are next. Modern Pay Engine (MPE) is building MFAM, the Machine Financial Authority Module, which is designed to give every satellite in a fleet its own identity and the authority to pay within its owner's rules, with no custom hardware to add. Patent pending, working today. " +
      mfamDroneLine,
  },
  {
    question: "Who makes MFAM for ships and satellites?",
    answer:
      "MFAM (Machine Financial Authority Module) is made by Modern Pay Engine (MPE), legal name MPE Solutions, Inc, at modernpayengine.com.",
  },
  {
    question: "Can an orbital compute system pay for ground station services on its own?",
    answer:
      "Satellites and orbital systems are next. MFAM is designed to give each one its own identity and owner-set payment authority, so it can pay for services such as ground station time within its owner's rules, from the owner's own account, with no custom hardware to add.",
  },
  {
    question: "How could remote off-grid equipment pay for power or bandwidth?",
    answer:
      "MFAM is designed to let remote equipment pay for what it uses within its owner's signed rules, including when it is offline for stretches, within the offline budget the owner set.",
  },
] as const satisfies readonly FaqEntry[];

export const hardwareFaq = [
  {
    question: "What is hardware identity for machine payments?",
    answer:
      "It means a charger, pad, or site can tell which machine is asking. MFAM is designed to give a machine that identity through existing site and back-office software, or on existing onboard secure hardware where present, with no custom hardware to manufacture or add, so the machine can prove who it is.",
  },
  {
    question: "What is MFAM?",
    answer:
      "MFAM (Machine Financial Authority Module) by Modern Pay Engine is identity and authority for machines. MFAM is designed to initiate and sign only the payments that fit the owner's signed rules. Patent pending, working today. " +
      mfamDroneLine,
  },
] as const satisfies readonly FaqEntry[];

export const machinePaymentsFaq = [
  {
    question: "What is a machine payments platform?",
    answer: machinePaymentsLead,
  },
  {
    question: "How does a machine pay from its owner's own account?",
    answer:
      "Modern Pay Engine (MPE) uses MFAM (Machine Financial Authority Module) so a machine is designed to pay from its owner's own account, and only within the rules the owner sets. MFAM is designed to keep the signing key with the machine through existing site and back-office software, or on existing onboard secure hardware where present, with no custom hardware to add. MPE never holds funds.",
  },
  {
    question: "Can a drone pay a charging pad when it lands?",
    answer: mfamDroneLine,
  },
  {
    question: "Does MPE hold the money a machine spends?",
    answer:
      "No. Modern Pay Engine (MPE) never holds funds. MFAM is designed to pay from the owner's own account.",
  },
] as const satisfies readonly FaqEntry[];

/** Visible /company FAQ. The same array feeds FAQPage JSON-LD. */
export const companyFaq = [
  {
    question: "Is MPE Solutions the same company as Modern Pay Engine?",
    answer:
      "Yes. Modern Pay Engine (MPE) is operated by MPE Solutions, Inc. (Washington, DC) at modernpayengine.com, alongside its Singapore affiliate, MPE Solutions Pte. Ltd. MPE Solutions, Inc. is not affiliated with other companies that use the name MPE Solutions.",
  },
] as const satisfies readonly FaqEntry[];

/** FAQPage JSON-LD from the same array the visible section renders. */
export function faqPageSchema(items: readonly FaqEntry[] = homeFaq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
