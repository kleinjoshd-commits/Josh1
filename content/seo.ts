import { answerPageSeo } from "@/content/answers";
import { siteConfig } from "@/lib/siteConfig";

/** Chosen canonical host. www and mpesolutions.ai stay aliases. See docs/host-cutover.md. */
export const CANONICAL_ORIGIN = `https://${siteConfig.domain}`;

export const pageSeo = {
  "/": {
    title: "The payment layer for B2B platforms and autonomous machines | MPE",
    description:
      "The payment layer for B2B platforms and autonomous machines. Branded wallets, virtual commercial cards, and automated B2B payouts.",
  },
  "/platform": {
    title: "Platform: payouts, wallets, cards and identity in one API",
    description:
      "MPE | One API to authorize, route and sign payouts, branded wallets, cards and identity. MPE never holds funds.",
  },
  "/machines": {
    title: "MFAM (Machine Financial Authority Module) by Modern Pay Engine",
    description:
      "MFAM (Machine Financial Authority Module) by Modern Pay Engine is designed for identity and owner-set payment authority. Patent pending, working today.",
  },
  "/machines/ships-and-satellites": {
    title: "How can a ship or satellite pay for services? | MFAM by Modern Pay Engine",
    description:
      "How a ship, satellite or orbital system is designed to pay for port services or ground station time, within rules its owner sets. MFAM by MPE.",
  },
  "/machines/hardware-identity": {
    title: "Hardware identity for machine payments | MFAM by Modern Pay Engine",
    description:
      "How MFAM is designed to give a paying machine an identity with no custom hardware to add, using existing site software or onboard secure hardware.",
  },
  "/machines/charging": {
    title: "How can an EV, robot or drone pay for charging on its own? | MFAM by Modern Pay Engine",
    description:
      "An EV, robot or drone can pay for its own charging with its own identity and owner-set authority. MFAM by Modern Pay Engine is designed to give it both.",
  },
  "/machines/ev-depot-charging": {
    title: "EV Depot and Fleet Charging Payments | MFAM by MPE",
    description:
      "How an autonomous EV fleet or yard tractor is designed to pay for charging at a shared depot, within its owner's rules, from the owner's own account.",
  },
  "/machines/drone-charging": {
    title: "How a Drone Pays for Charging on Its Own | MFAM by MPE",
    description:
      "A drone lands at a charging pad or vertiport and pays within its owner's rules, with no person approving each charge. How MFAM by MPE is designed to work.",
  },
  "/machines/mfam": {
    title: "What is MFAM? Machine Financial Authority Module by Modern Pay Engine",
    description:
      "MFAM is identity and authority for machines by MPE. Payments are designed to come from the owner's own account. Patent pending, working today.",
  },
  "/machines/mfam/status": {
    title: "MFAM status | Modern Pay Engine",
    description:
      "MFAM status. Patent pending, working today. MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.",
  },
  "/machines/payments": {
    title: "What is a machine payments platform? | Modern Pay Engine (MPE)",
    description:
      "A machine payments platform lets a machine pay within its owner's rules. Modern Pay Engine (MPE) builds one with MFAM. Patent pending, working today.",
  },
  "/machines/site-operators": {
    title: "Site Operators Paid by Visiting Drones and Robots | MPE",
    description:
      "How a charging pad, smart landing pad, vertiport, dock or pickup point can get paid by visiting drones and robots, under the machine owner's signed rules.",
  },
  "/solutions": {
    title: "Solutions for platforms, fintechs, businesses and machines",
    description:
      "MPE | One API, four ways to use it: platforms, fintechs, businesses without an app, and operators of machines. See which fits you.",
  },
  "/solutions/platforms": {
    title: "Embedded payouts, branded wallet and card for platforms",
    // The spec table sentence is 169 characters. This keeps the same claims
    // and stays within 155: the "MPE | " prefix is omitted, and "building"
    // is omitted so the ending matches the businesses description.
    description:
      "Pay your people into your branded wallet and card. Each worker gets their own account and routing number. Launch without your own payments stack.",
  },
  "/solutions/platforms/aggregate-hauling": {
    title: "Branded Wallet and Card for Aggregate Hauling Platforms | MPE",
    description:
      "For aggregate, dump-truck, and bulk-haul platforms: pay per load or per ticket into a wallet and card that carry the platform's brand.",
  },
  "/solutions/platforms/construction-crews": {
    title: "Branded Wallet and Card for Construction Crew Platforms | MPE",
    description:
      "For construction payroll and subcontractor platforms: crew pay into a wallet and card that carry the platform's brand, alongside any early pay already offered.",
  },
  "/solutions/platforms/auto-transport": {
    title: "Branded Wallet and Card for Auto-Transport Platforms | MPE",
    description:
      "For auto-transport dispatch platforms: carrier pay into a wallet and card that carry the platform's brand, alongside faster pay the platform already offers.",
  },
  "/solutions/platforms/payroll-cards": {
    title: "Branded Payroll Card and Wallet for Platforms | MPE",
    description:
      "A branded payroll card and wallet for platforms, designed to give workers a clearer alternative to legacy payroll cards that charge junk fees.",
  },
  "/tools/card-revenue-calculator": {
    title: "Branded Card Revenue Calculator for Platforms | MPE",
    description:
      "Estimate illustrative card revenue when contractors and crews spend from a platform-branded wallet and card. Every input is an assumption you can change.",
  },
  "/solutions/fintechs": {
    title: "Run more than one payment provider from one API",
    description:
      "MPE | One API and one adapter across providers, with routing scored on success, speed and cost and fallback when a provider degrades.",
  },
  "/solutions/businesses": {
    title: "Branded wallet and card for businesses without an app",
    description:
      "MPE | Pay your people, let them spend on your branded card, and offer a branded app if you have none of your own. Launch without your own payments stack.",
  },
  "/developers": {
    title: "Developers: payouts API and webhooks",
    description:
      "MPE | Integrate in four steps: pay out through one API, then listen for webhooks. API docs and embeds come with access.",
  },
  "/company": {
    title: "About Modern Pay Engine (MPE Solutions, Inc)",
    description:
      "Modern Pay Engine is MPE Solutions, Inc. (Washington, DC), with Singapore affiliate MPE Solutions Pte. Ltd. Payment layer for B2B platforms.",
  },
  ...answerPageSeo,
  "/answers/physical-machine-payments-vs-ai-agent-payments": {
    title: "Physical Machine Payments vs AI Agent Payments | MPE",
    description:
      "How physical machines get payment authority and pay from the owner's existing account, compared with x402, MPP and network agent programs by layer.",
  },
  "/answers/x402-physical-machine-payments": {
    title: "x402 and Physical Machine Payments at the Edge | MPE",
    description:
      "x402 lets software pay for APIs over HTTP. Physical machines also need their own identity and owner-set spending authority at the edge. How the layers fit.",
  },
} as const;

/** Real lastmod for pages this release changes. Other URLs keep the build date. */
export const SITEMAP_LASTMOD: Partial<Record<SeoPath | "/llms.txt", string>> = {
  "/": "2026-12-30",
  "/machines": "2026-12-30",
  "/machines/ships-and-satellites": "2026-12-30",
  "/machines/hardware-identity": "2026-12-30",
  "/machines/charging": "2026-12-30",
  "/machines/ev-depot-charging": "2026-12-30",
  "/machines/drone-charging": "2026-12-30",
  "/machines/mfam": "2026-12-30",
  "/machines/mfam/status": "2026-12-30",
  "/machines/payments": "2026-12-30",
  "/machines/site-operators": "2026-12-30",
  "/company": "2026-12-30",
  "/answers": "2026-12-30",
  "/answers/fleet-platform-payouts": "2026-12-30",
  "/answers/physical-machine-payments-vs-ai-agent-payments": "2026-12-30",
  "/answers/x402-physical-machine-payments": "2026-12-30",
  "/solutions/platforms": "2026-12-26",
  "/solutions/platforms/aggregate-hauling": "2026-12-26",
  "/solutions/platforms/construction-crews": "2026-12-26",
  "/solutions/platforms/auto-transport": "2026-12-26",
  "/solutions/platforms/payroll-cards": "2026-12-26",
  "/tools/card-revenue-calculator": "2026-12-26",
  "/answers/branded-worker-wallet": "2026-12-30",
  "/answers/gig-and-delivery-payouts": "2026-12-30",
  "/answers/worker-account-and-routing-number": "2026-12-30",
  "/answers/branded-wallet-alternatives": "2026-12-30",
  "/answers/earned-wage-access": "2026-12-30",
  "/llms.txt": "2026-12-30",
};

export type SeoPath = keyof typeof pageSeo;

/** HTML pages from pageSeo, then llms.txt. llms.txt is a static file, not a page route. */
export const SITEMAP_PATHS = [...(Object.keys(pageSeo) as SeoPath[]), "/llms.txt"];
