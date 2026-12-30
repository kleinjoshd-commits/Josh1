/**
 * Homepage copy. Short on purpose.
 */

import {
  b2bMfamBridge,
  b2bOutcomes,
  marketingSettlementLine,
} from "@/content/claims";
import { mfamDroneLine, mfamStatusLine } from "@/content/mfam";

export const homepageCopy = {
  heroKicker: "Modern Pay Engine (MPE)",
  bookCta: "Talk to us",
  filmHeading: "Watch the film",
  playCta: "Play film",
  closeCta: "Close",
  heroFine: marketingSettlementLine,
  heroBridge: b2bMfamBridge,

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
        body: "Automated B2B payouts inside the platform.",
      },
      {
        icon: "wallet",
        title: "Wallets",
        body: `Branded wallets for the people you pay. ${b2bOutcomes}`,
      },
      {
        icon: "card",
        title: "Cards",
        body: "Virtual commercial cards with spend controls. Platforms can turn worker and contractor spend into a new revenue line. Launch without building your own payments stack.",
      },
      {
        icon: "identity",
        title: "Identity",
        body: "Document and selfie checks, in your app.",
      },
      {
        icon: "machine",
        title: "Machine payments",
        body: "MFAM is MPE's financial authority layer for autonomous machines.",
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
    lede: "MFAM (Machine Financial Authority Module) is MPE's financial authority layer for autonomous vehicles, drones, vessels, depots and connected fleets. MFAM is designed to run through existing operations control, telematics, and back-office software, or on the hardware a machine already carries, with no custom hardware to manufacture or add. MFAM is designed to turn verified flights, deliveries, charging, landing and site fees, and completed work into automated billing and payments.",
    independence:
      "MFAM is designed so that the owner sets and signs spending limits once, MPE independently verifies each job or session so the payee never approves its own charges, and both sides receive the same tamper-evident record.",
    designedTo:
      "MFAM is designed to let depots, vehicles, vessels and satellites pay within the owner's signed rules. Payment is designed to come from the owner's own account.",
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
