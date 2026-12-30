/**
 * Homepage copy. Short on purpose.
 */

import { earnOnSpendLine } from "@/content/faq";
import { mfamByMpe, mfamDroneLine, mfamStatusLine } from "@/content/mfam";

export const homepageCopy = {
  heroKicker:
    "One integration for every way money moves. For people today, for machines tomorrow.",
  bookCta: "Book a call",
  filmHeading: "Watch the film",
  playCta: "Play film",
  closeCta: "Close",
  heroFine: "MPE never holds funds.",

  capabilities: {
    heading: "What MPE does",
    items: [
      {
        icon: "route",
        title: "Smart routing",
        body: "Scores every route, then signs it.",
      },
      {
        icon: "payout",
        title: "Payouts",
        body: "Bank, card, wallet, or cross-border.",
      },
      {
        icon: "wallet",
        title: "Wallets",
        body: `Your branded wallet and card for the people you pay. ${earnOnSpendLine} MPE never holds the balances.`,
      },
      {
        icon: "card",
        title: "Cards",
        body: `Your branded card, with spend controls. ${earnOnSpendLine}`,
      },
      {
        icon: "identity",
        title: "Identity",
        body: "Document and selfie checks, in your app.",
      },
      {
        icon: "machine",
        title: "Machine payments",
        body: "MFAM is identity and authority.",
      },
    ],
  },

  who: {
    heading: "Who it's for",
  },

  mfam: {
    eyebrow: "Machines",
    heading: "When the payer is a machine.",
    category: "Payments for physical autonomous machines.",
    lede: `${mfamByMpe} is designed to give each machine its own identity, with no custom hardware to add. MFAM is designed to initiate and sign only the payments that fit the owner's signed rules. Payment is designed to be made from the owner's own account.`,
    status: mfamStatusLine,
    drone: mfamDroneLine,
    points: [
      "The operator sets the rules, the limits, and who the machine may pay.",
      "Each payment is designed to be signed for the machine and kept in one tamper-evident record.",
    ],
    cta: "Talk to us about machines",
  },

  developers: {
    eyebrow: "Developers",
    heading: "Pay out, then listen for webhooks.",
    lede: "API docs and embeds come with access.",
    cta: "Talk to us",
  },

  closing: {
    heading: "Talk to us.",
    lede: "Tell us what you pay out, issue, or check.",
    cta: "Talk to us",
  },
} as const;
