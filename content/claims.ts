/**
 * Single source of truth for marketing claims, stats, and approved copy.
 * Components import from here so a claim can be updated in one place and
 * propagate site-wide.
 *
 * HARD RULES (MPE_Website_Changes_1.md, 11 Aug 2026, apply to every edit):
 * 1. MPE is never the provider of remittance/money-transfer services.
 *    MPE is never the subject of those verbs.
 * 2. No custody language. No wallets, balances, or stored value
 *    attributed to MPE.
 * 3. No pricing or fee claims of any kind. Pricing is not public.
 * 4. No partner names anywhere on the public site, capability language
 *    only. The CISO-cleared JPMorgan proof-point line is allowed only in
 *    /company background prose. It never goes in JSON-LD.
 * 5. The only "Patent pending." line is on /machines, under the film.
 * 6. No traction numbers (users, volumes). None are approved.
 * 7. Every statistic on the site must come from this file.
 */

/** Canonical sitewide tagline. Match the live LinkedIn headline verbatim. */
export const siteTagline = "The payment layer for B2B platforms and autonomous machines.";

/** Canonical opening. Match the live LinkedIn About opening verbatim. */
export const siteOpening =
  "Modern Pay Engine (MPE) is the payment layer for B2B platforms and autonomous machines. MPE brings commercial payments directly into B2B software platforms and lets autonomous machines pay and get paid automatically.";

/** B2B-first outcomes. No percentage claims or invented numbers. */
export const b2bOutcomes =
  "MPE powers branded wallets, virtual commercial cards, and automated B2B payouts directly inside B2B platforms and marketplaces. Platforms can turn worker and contractor spend into a new revenue line. Launch without building your own payments stack.";

/** Homepage hero paragraph after the H1. Does not repeat the canonical opening sentence. */
export const homepageHeroLead =
  "MPE brings commercial payments directly into B2B software platforms and lets autonomous machines pay and get paid automatically. MPE powers branded wallets, virtual commercial cards, and automated B2B payouts directly inside B2B platforms and marketplaces, turning worker and contractor spend into a new revenue line. Launch without building your own payments stack.";

/** One-sentence B2B-to-MFAM bridge. */
export const b2bMfamBridge =
  "MPE is one software-first orchestration, spend-control, and tamper-evident audit system: B2B platforms use it for embedded commercial payments, and autonomous fleets are designed to use it for verified-work billing and settlement.";

/** LinkedIn settlement line for marketing copy. */
export const licensedSettlementLine = "Licensed financial partners handle settlement.";

/** Marketing settlement pair. */
export const marketingSettlementLine =
  "Machines never receive account or routing numbers. Licensed financial partners handle settlement.";

/** Quiet sitewide non-bank disclosure for the legal footer and /company muted legal block. */
export const nonBankDisclosure =
  "MPE Solutions, Inc. is a technology company, not a bank, and does not hold customer funds. Licensed financial partners handle settlement.";

/** CISO-cleared proof point. /company background prose only. Never JSON-LD, logos, or badges. */
export const jpmorganProofPoint =
  "MPE is an NVIDIA Inception member and is in JPMorgan's start-up banking program.";

export const claims = {
  /** Headline wage-loss range workers face on cross-border payments. */
  wageLossRange: "4-10%",

  /** Countries where money lands. */
  countryCount: "140+",

  /** Approved framing wherever the service is described. Use verbatim. */
  serviceAttribution:
    "MPE provides orchestration and control software and never holds funds.",

  /** Approved reassurance line. Use verbatim. */
  noCustody:
    "MPE never holds funds, and does not store customer identity documents.",

  /** Homepage hero. Kicker lives in content/homepage.ts. */
  hero: {
    headline: siteTagline,
    subheadline: homepageHeroLead,
  },

  /** Hero strip. Same figures as the network map. Not market-size claims. */
  stats: [
    { value: "140+", label: "countries where money lands", strip: true },
    { value: "200+", label: "direct bank connections", strip: true },
    { value: "130+", label: "payout currencies", strip: true },
    { value: "180", label: "countries of payroll coverage", strip: true },
  ] as const,

  /** Network stat line (Tier 3.1 / 3.4). */
  networkStats: [
    { value: "140+", label: "countries where money lands" },
    { value: "200+", label: "direct bank connections" },
    { value: "180", label: "countries of payroll coverage" },
    { value: "130+", label: "payout currencies" },
  ] as const,

  /** Markets grid (Tier 3.2), statuses are compliance-reviewed.
   *  Changes come from Josh, not design. */
  markets: [
    { name: "Singapore", status: "LAUNCHING" },
    { name: "United States", status: "LAUNCHING" },
    { name: "Malaysia", status: "READY" },
    { name: "United Arab Emirates", status: "READY" },
    { name: "UK · EU", status: "READY" },
    { name: "Philippines", status: "READY" },
    { name: "Saudi Arabia", status: "IN MOTION" },
    { name: "Indonesia", status: "STRATEGIC" },
  ] as const,

  /** Compliance footer (Tier 1.6). Use verbatim on every page. */
  footerDisclaimer:
    `© 2026 MPE Solutions, Inc. All rights reserved. MPE provides orchestration and control software. ${nonBankDisclosure} MPE does not store customer identity documents. Payout options, wallets, cards and currencies vary by platform and country. Market designations describe where payouts can land, and do not constitute an offer of those services in any jurisdiction.`,
} as const;

export type Claims = typeof claims;
