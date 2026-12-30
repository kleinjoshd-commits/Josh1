#!/usr/bin/env node
/**
 * Local acceptance checks for the built site.
 * Items: unique title and meta description (<=155), JSON-LD, FAQ in raw HTML,
 * 404 robots/canonical, copy denylist, query-string invariance.
 *
 * Requires `npm run build` first. Starts `next start` itself.
 * Does not call IndexNow or any external host.
 *
 * Official contact email: josh@modernpayengine.com.
 * This allowlist is for the copy check only. Do not add the address to site copy.
 * Any other email address in the rendered HTML of the listed URLs fails this check.
 */

import { spawn } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);

const PORT = 3456;
const ORIGIN = "https://modernpayengine.com";
const PATHS = [
  "/",
  "/platform",
  "/machines",
  "/machines/ships-and-satellites",
  "/machines/hardware-identity",
  "/machines/charging",
  "/machines/ev-depot-charging",
  "/machines/drone-charging",
  "/machines/mfam",
  "/machines/mfam/status",
  "/machines/payments",
  "/machines/site-operators",
  "/solutions",
  "/solutions/platforms",
  "/solutions/platforms/aggregate-hauling",
  "/solutions/platforms/construction-crews",
  "/solutions/platforms/auto-transport",
  "/solutions/platforms/payroll-cards",
  "/tools/card-revenue-calculator",
  "/solutions/fintechs",
  "/solutions/businesses",
  "/developers",
  "/company",
  "/answers",
  "/answers/gig-and-delivery-payouts",
  "/answers/branded-worker-wallet",
  "/answers/worker-account-and-routing-number",
  "/answers/branded-wallet-alternatives",
  "/answers/fleet-platform-payouts",
  "/answers/earned-wage-access",
  "/answers/physical-machine-payments-vs-ai-agent-payments",
  "/answers/x402-physical-machine-payments",
];

const SERVICE_PATHS = new Set([
  "/platform",
  "/solutions/platforms",
  "/solutions/platforms/aggregate-hauling",
  "/solutions/platforms/construction-crews",
  "/solutions/platforms/auto-transport",
  "/solutions/platforms/payroll-cards",
  "/machines/site-operators",
]);
const FAQ_PATHS = new Set([
  "/",
  "/platform",
  "/machines",
  "/machines/ships-and-satellites",
  "/machines/hardware-identity",
  "/machines/charging",
  "/machines/ev-depot-charging",
  "/machines/drone-charging",
  "/machines/mfam",
  "/machines/mfam/status",
  "/machines/payments",
  "/machines/site-operators",
  "/solutions/platforms",
  "/solutions/platforms/aggregate-hauling",
  "/solutions/platforms/construction-crews",
  "/solutions/platforms/auto-transport",
  "/solutions/platforms/payroll-cards",
  "/tools/card-revenue-calculator",
  "/solutions/businesses",
  "/answers",
  "/answers/gig-and-delivery-payouts",
  "/answers/branded-worker-wallet",
  "/answers/worker-account-and-routing-number",
  "/answers/branded-wallet-alternatives",
  "/answers/fleet-platform-payouts",
  "/answers/earned-wage-access",
  "/answers/physical-machine-payments-vs-ai-agent-payments",
  "/answers/x402-physical-machine-payments",
  "/company",
]);
// Approved spec descriptions are longer than the usual snippet cap.
const LONG_META_OK = new Set([
  "/machines/ships-and-satellites",
  "/machines/hardware-identity",
  "/solutions/platforms/construction-crews",
  "/solutions/platforms/auto-transport",
]);
const VERBATIM = [
  [
    "/company",
    "Cliff Beek is Co-Founder and CEO of Modern Pay Engine, the company behind MFAM, the Machine Financial Authority Module. He has spent years leading space and satellite communications companies, including SpaceChain and Cloud Constellation.",
  ],
  [
    "/company",
    "Josh Klein is Co-Founder and COO of Modern Pay Engine. He leads MPE's operations, partnerships and business development, and has spent his career building and leading revenue teams and advising early-stage companies across technology, space and manufacturing.",
  ],
  [
    "/company",
    "Kok Rie Ooi is Managing Director, APAC at Modern Pay Engine, based in Singapore. A board advisor and managing partner across deep tech companies, Kok Rie brings expertise in cybersecurity, AI governance, space technology and sustainability, and holds an MBA from Imperial College London.",
  ],
  [
    "/company",
    "Cole Mahoney leads Business Development and Strategic Partnerships at Modern Pay Engine. Cole builds MPE's relationships with banking partners, regional financial institutions and enterprise platforms, drawing on a background in client-focused roles centered on relationships and retention.",
  ],
  [
    "/machines",
    "Once machines can move value, two questions matter: who are they, and who sets their limits? MFAM, the Machine Financial Authority Module by Modern Pay Engine, is designed to give each satellite, ship or robot its own identity and the authority to pay within its owner's rules, from the owner's own account, with no custom hardware to manufacture or add. MFAM is designed for ships, trucks, drones and satellites. It works on a drone today. Patent pending, working today.",
  ],
  [
    "/machines/ships-and-satellites",
    "Once machines can move value, two questions matter: who are they, and who sets their limits? MFAM, the Machine Financial Authority Module by Modern Pay Engine, is designed to give each satellite, ship or robot its own identity and the authority to pay within its owner's rules, from the owner's own account, with no custom hardware to manufacture or add. MFAM is designed for ships, trucks, drones and satellites. It works on a drone today. Patent pending, working today.",
  ],
  [
    "/machines/charging",
    "Once machines can move value, two questions matter: who are they, and who sets their limits? MFAM, the Machine Financial Authority Module by Modern Pay Engine, is designed to give each satellite, ship or robot its own identity and the authority to pay within its owner's rules, from the owner's own account, with no custom hardware to manufacture or add. MFAM is designed for ships, trucks, drones and satellites. It works on a drone today. Patent pending, working today.",
  ],
  [
    "/machines/mfam",
    "Once machines can move value, two questions matter: who are they, and who sets their limits? MFAM, the Machine Financial Authority Module by Modern Pay Engine, is designed to give each satellite, ship or robot its own identity and the authority to pay within its owner's rules, from the owner's own account, with no custom hardware to manufacture or add.",
  ],
  [
    "/machines/mfam",
    "MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.",
  ],
  [
    "/machines/mfam",
    "Cliff Beek is Co-Founder and CEO of Modern Pay Engine, the company behind MFAM, the Machine Financial Authority Module. He has spent years leading space and satellite communications companies, including SpaceChain and Cloud Constellation.",
  ],
  [
    "/machines/mfam",
    "MFAM, the Machine Financial Authority Module, is a system for identity and authority for machines. It is designed as a guardrail for physical AI and, as designed, for agentic AI at the edge: a machine can pay for what it uses, only within the owner's signed rules, from the owner's own account. No person has to approve each payment. The owner stays in control. Machines never receive account or routing numbers. MPE never holds funds. Licensed partners execute every payment. That is how MPE approaches trustworthy AI for machine payments.",
  ],
  [
    "/machines/mfam",
    "MFAM works on a drone today, paying a charging pad when it lands, and the pad powers on only after a valid signed payment.",
  ],
  [
    "/machines/mfam",
    "MFAM is a system designed to let machines pay for what they use, only within the owner's signed rules, from the owner's own account. MFAM is designed for ships, trucks, drones and satellites. It works on a drone today. Patent pending, working today.",
  ],
  [
    "/machines/mfam",
    "MFAM is designed to run on NVIDIA Jetson at the edge. It does not yet run on NVIDIA hardware.",
  ],
  [
    "/machines/mfam",
    "Next, MPE is evaluating NVIDIA Jetson as MFAM's edge host.",
  ],
  [
    "/machines/mfam/status",
    "MFAM is designed to run on NVIDIA Jetson at the edge. It does not yet run on NVIDIA hardware.",
  ],
  [
    "/machines/mfam/status",
    "Next, MPE is evaluating NVIDIA Jetson as MFAM's edge host.",
  ],
  [
    "/company",
    "Machines never receive account or routing numbers. Licensed financial partners handle settlement.",
  ],
  [
    "/machines/mfam/status",
    "MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.",
  ],
  [
    "/machines/mfam/status",
    "MFAM works on a drone today, paying a charging pad when it lands, and the pad powers on only after a valid signed payment.",
  ],
  [
    "/",
    "The payment layer for B2B platforms and autonomous machines.",
  ],
  [
    "/answers/physical-machine-payments-vs-ai-agent-payments",
    "A software AI agent that buys an API call or a subscription works inside accounts and credentials a person already controls.",
  ],
  [
    "/machines/drone-charging",
    "This is autonomous drone payments, and it is a machine-to-machine payment: the drone pays the pad.",
  ],
  [
    "/machines",
    "Payments for physical autonomous machines: identity and authority for machines, from MPE.",
  ],
  [
    "/machines/mfam/status",
    "Last updated: December 30, 2026",
  ],
  [
    "/machines/mfam/status",
    "Working today means MFAM does it now. Designed to means the design covers it and it is not working yet. Patent pending means a patent application has been filed.",
  ],
];
const MEMBERSHIP_LINK_PATHS = new Set(["/", "/machines/mfam", "/machines/mfam/status"]);
const MEMBERSHIP_SENTENCE = "MPE is an NVIDIA Inception member.";
const MEMBERSHIP_URL = "https://www.nvidia.com/en-us/startups/";
const SITE_TAGLINE = "The payment layer for B2B platforms and autonomous machines.";
const SITE_OPENING =
  "Modern Pay Engine (MPE) is the payment layer for B2B platforms and autonomous machines. MPE brings commercial payments directly into B2B software platforms and lets autonomous machines pay and get paid automatically.";
const MARKETING_SETTLEMENT =
  "Machines never receive account or routing numbers. Licensed financial partners handle settlement.";
const NON_BANK_DISCLOSURE =
  "MPE Solutions, Inc. is a technology company, not a bank, and does not hold customer funds. Licensed financial partners handle settlement.";
const JPMORGAN_PROOF =
  "MPE is an NVIDIA Inception member and is in JPMorgan's start-up banking program.";
const B2B_BRIDGE =
  "MPE is one software-first orchestration, spend-control, and tamper-evident audit system: B2B platforms use it for embedded commercial payments, and autonomous fleets are designed to use it for verified-work billing and settlement.";
const HOMEPAGE_HERO_LEAD =
  "MPE brings commercial payments directly into B2B software platforms and lets autonomous machines pay and get paid automatically. MPE powers branded wallets, virtual commercial cards, and automated B2B payouts directly inside B2B platforms and marketplaces, turning worker and contractor spend into a new revenue line. Launch without building your own payments stack.";
const CUSTODY_LINE =
  "Machines never receive account or routing numbers. MPE never holds funds. Licensed partners execute every payment.";
const MFAM_DEFINITION =
  "MFAM is a system designed to let machines pay for what they use, only within the owner's signed rules, from the owner's own account. MFAM is designed for ships, trucks, drones and satellites. It works on a drone today. Patent pending, working today.";
const DRONE_DEMO =
  "MFAM works on a drone today, paying a charging pad when it lands, and the pad powers on only after a valid signed payment.";
const JETSON_LINE =
  "MFAM is designed to run on NVIDIA Jetson at the edge. It does not yet run on NVIDIA hardware.";
const JETSON_NEXT = "Next, MPE is evaluating NVIDIA Jetson as MFAM's edge host.";
const PHYSICAL_AI =
  "It is designed as a guardrail for physical AI and, as designed, for agentic AI at the edge.";
const INDEXNOW_KEY = "f6172fe5482ee6b83488836f445c9d94";
const UNAFFILIATED_DISCLAIMER =
  "Modern Pay Engine is not affiliated with, endorsed by, or partnered with the organizations behind them.";
const SETTLE_ALLOWLIST = [
  "a facilitator can verify and settle",
  "A facilitator can verify and settle the payment for the server.",
  "A facilitator can verify and settle the payment.",
  "it does not settle who the physical machine is",
  "orchestrate and settle high-frequency, low-value payments",
  "can carry and settle the payment.",
];
const PHYSICAL_MACHINE_ROLLOUT = {
  "/answers/physical-machine-payments-vs-ai-agent-payments": {
    h1: "How are payments for physical autonomous machines different from AI agent payments?",
    requiredCopy: [
      "Physical machine payment authorization is the decision that a specific machine may pay a specific amount to a specific payee, within limits its owner set in advance.",
      "How can a machine pay from its owner's existing account?",
      "Which layer does each approach handle?",
      UNAFFILIATED_DISCLAIMER,
      "MPE never takes custody of the money.",
      "Licensed partners execute every payment.",
    ],
    requiredLinks: [
      "/answers/x402-physical-machine-payments",
      "/machines/ev-depot-charging",
      "/machines/site-operators",
      "/machines/payments",
    ],
    requireDisclaimer: true,
  },
  "/answers/x402-physical-machine-payments": {
    h1: "How does x402 relate to payments by physical machines at the edge?",
    requiredCopy: [
      "x402 is an open standard that adds per-request payments to HTTP",
      "Layers compared",
      UNAFFILIATED_DISCLAIMER,
      "MPE never takes custody of the money.",
      "Licensed partners execute every payment.",
      "It works on a drone today.",
    ],
    requiredLinks: [
      "/answers/physical-machine-payments-vs-ai-agent-payments",
      "/machines/hardware-identity",
      "/machines/mfam",
      "/machines/drone-charging",
      "/machines/ships-and-satellites",
    ],
    requireDisclaimer: true,
  },
  "/machines/ev-depot-charging": {
    h1: "How can an autonomous EV fleet pay for charging at a shared depot?",
    requiredCopy: [
      "An autonomous EV fleet can pay for charging at a shared depot without installing hardware on every vehicle or letting the depot approve its own bills.",
      "The depot connects its charging back-office software to MPE, with nothing installed on the vehicles or chargers.",
      "ISO 15118 Plug & Charge",
      "Independent owner-set authority (MFAM)",
      "Machine-side MFAM works on a drone today",
      "Yard tractor and depot charging payments are designed to work through the same independent authorization model.",
      "Patent pending, working today. Machine-side MFAM works on a drone today.",
      "MFAM is also designed to run in machine-side mode directly on the machine's own computer, with owner-signed rules stored locally.",
      "MPE never takes custody of the money.",
      "Licensed partners execute every payment.",
    ],
    requiredLinks: [
      "/machines/charging",
      "/machines/site-operators",
      "/machines/drone-charging",
      "/answers/physical-machine-payments-vs-ai-agent-payments",
      "/machines/mfam",
      "/machines/mfam/status",
    ],
    requireDisclaimer: false,
  },
};
const SITEMAP_LASTMOD_REQUIRED = {
  "/": "2026-12-30",
  "/answers": "2026-12-30",
  "/answers/physical-machine-payments-vs-ai-agent-payments": "2026-12-30",
  "/answers/x402-physical-machine-payments": "2026-12-30",
  "/machines/ev-depot-charging": "2026-12-30",
  "/machines": "2026-12-30",
  "/machines/hardware-identity": "2026-12-30",
  "/machines/charging": "2026-12-30",
  "/machines/drone-charging": "2026-12-30",
  "/machines/site-operators": "2026-12-30",
  "/machines/ships-and-satellites": "2026-12-30",
  "/machines/mfam": "2026-12-30",
  "/machines/mfam/status": "2026-12-30",
  "/machines/payments": "2026-12-30",
  "/company": "2026-12-30",
  "/answers/branded-worker-wallet": "2026-12-30",
  "/answers/fleet-platform-payouts": "2026-12-30",
};

// Copy-check allowlist only. Do not render this address on the site.
const OFFICIAL_EMAILS = new Set(["josh@modernpayengine.com"]);

const failures = [];

function fail(message) {
  failures.push(message);
}

function runHostPolicy() {
  return new Promise((resolve) => {
    const child = spawn(
      process.execPath,
      ["--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "--experimental-strip-types", "scripts/check-host-policy.mts"],
      { cwd: root, stdio: "inherit" },
    );
    child.on("exit", (code) => resolve(code ?? 1));
  });
}

function requestPath(urlPath, extraHeaders = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port: PORT,
        path: urlPath,
        method: "GET",
        headers: { accept: "text/html", ...extraHeaders },
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            status: res.statusCode ?? 0,
            headers: res.headers,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      },
    );
    req.on("error", reject);
    req.end();
  });
}

function get(urlPath) {
  return requestPath(urlPath);
}

function locationUrl(location) {
  if (typeof location !== "string" || location.length === 0) return null;
  if (location.startsWith("/") && !location.startsWith("//")) return new URL(location, ORIGIN);
  return new URL(location);
}

function assertApexRedirect(label, location, pathname, search) {
  let url;
  try {
    url = locationUrl(location);
  } catch {
    fail(`${label} location ${location}`);
    return;
  }
  if (!url || !String(location).startsWith("https://")) {
    fail(`${label} location ${location}`);
    return;
  }
  if (url.origin !== ORIGIN) fail(`${label} location origin ${url.origin}`);
  if (url.pathname !== pathname) fail(`${label} location path ${url.pathname}`);
  if (url.search !== search) fail(`${label} location search ${url.search}`);
}

function assertStaysOnThisHost(label, location, pathname, search) {
  if (typeof location !== "string" || location.length === 0) {
    fail(`${label} missing location`);
    return;
  }
  if (location.startsWith("//") || location.includes("\\") || /[\r\n]/.test(location)) {
    fail(`${label} unsafe location ${location}`);
    return;
  }
  let url;
  try {
    url = locationUrl(location);
  } catch {
    fail(`${label} location ${location}`);
    return;
  }
  if (!url) {
    fail(`${label} location ${location}`);
    return;
  }
  const local = url.hostname === "127.0.0.1" || url.hostname === "localhost";
  const relative = location.startsWith("/") && !location.startsWith("//");
  if (!relative && !local) fail(`${label} location origin ${url.origin}`);
  if (url.pathname !== pathname) fail(`${label} location path ${url.pathname}`);
  if (url.search !== search) fail(`${label} location search ${url.search}`);
}

function locationStaysOnSite(location) {
  if (!location) return true;
  if (location.startsWith("//") || location.includes("\\") || /[\r\n]/.test(location)) return false;
  try {
    const url = locationUrl(location);
    if (!url) return false;
    return url.hostname === "modernpayengine.com" || url.hostname === "127.0.0.1" || url.hostname === "localhost";
  } catch {
    return false;
  }
}

function headerValue(headers, name) {
  const value = headers[name.toLowerCase()];
  if (Array.isArray(value)) return value.join("\n");
  return value ?? "";
}

function decodeAttr(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/gi, "'");
}

function attr(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
  if (!match) return null;
  return decodeAttr(match[2] ?? match[3] ?? "");
}

function metaBy(html, attribute, expected) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  return tags.filter((tag) => (attr(tag, attribute) ?? "").toLowerCase() === expected.toLowerCase());
}

function titles(html) {
  return [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map((match) =>
    decodeAttr(match[1].trim()),
  );
}

function jsonLdBlocks(html) {
  return [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(
    (match) => match[1],
  );
}

function collectTypes(node, found = []) {
  if (!node || typeof node !== "object") return found;
  if (Array.isArray(node)) {
    for (const item of node) collectTypes(item, found);
    return found;
  }
  const type = node["@type"];
  if (typeof type === "string") found.push(type);
  else if (Array.isArray(type)) found.push(...type.filter((item) => typeof item === "string"));
  for (const value of Object.values(node)) collectTypes(value, found);
  return found;
}

function snippet(html, index) {
  return html.slice(Math.max(0, index - 50), index + 70).replace(/\s+/g, " ");
}

function visibleFaq(html) {
  const section = html.match(/<section\b[^>]*class="[^"]*\bhpFaq\b[^"]*"[\s\S]*?<\/section>/i);
  if (!section) return [];
  const pairs = [];
  const re = /<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/gi;
  let match;
  while ((match = re.exec(section[0]))) {
    pairs.push({
      question: decodeAttr(match[1].replace(/<[^>]+>/g, "").trim()),
      answer: decodeAttr(match[2].replace(/<[^>]+>/g, "").trim()),
    });
  }
  return pairs;
}

function schemaFaq(blocks) {
  const pairs = [];
  for (const block of blocks) {
    let data;
    try {
      data = JSON.parse(block);
    } catch {
      continue;
    }
    const nodes = Array.isArray(data) ? data : data["@graph"] ? data["@graph"] : [data];
    for (const node of nodes) {
      if (!node || node["@type"] !== "FAQPage") continue;
      const entities = Array.isArray(node.mainEntity)
        ? node.mainEntity
        : node.mainEntity
          ? [node.mainEntity]
          : [];
      for (const entity of entities) {
        pairs.push({
          question: entity?.name,
          answer: entity?.acceptedAnswer?.text,
        });
      }
    }
  }
  return pairs;
}

const COPY_ALLOWLIST_PATHS = new Set([
  "/answers/physical-machine-payments-vs-ai-agent-payments",
  "/answers/x402-physical-machine-payments",
  "/machines/ev-depot-charging",
]);

function stripCopyAllowlist(html, urlPath) {
  if (!COPY_ALLOWLIST_PATHS.has(urlPath)) return html;
  let text = html.split(UNAFFILIATED_DISCLAIMER).join("");
  for (const phrase of SETTLE_ALLOWLIST) {
    text = text.split(phrase).join("");
  }
  return text;
}

function copyViolations(html, urlPath) {
  const hits = [];
  const scanned = stripCopyAllowlist(html, urlPath);
  const checks = [
    ["em dash", /\u2014/],
    ["en dash", /\u2013/],
    ["SOC 2", /SOC\s*2/i],
    ["compliant", /compliant/i],
    ["certified", /certified/i],
    ["PCI", /\bPCI\b/i],
    ["bank-grade", /bank-grade/i],
    ["regulated", /regulated/i],
    ["ISD", /\bISD\b/i],
    ["Trux", /trux/i],
    ["Highnote", /highnote/i],
    ["Sumsub", /sumsub/i],
    ["Supabase", /supabase/i],
    ["surge.sh", /surge\.sh/i],
    ["vercel.app", /vercel\.app/i],
    ["transmit", /transmit/i],
    ["No new licenses needed", /no new licenses needed/i],
    ["No new licenses.", /no new licenses\./i],
    ["signed webhooks", /signed webhooks/i],
    ["in each market", /in each market/i],
    ["X-MPE-Signature", /X-MPE-Signature/],
    ["HMAC-SHA256", /HMAC-SHA256/],
    ["arrive signed", /arrive signed/i],
    // blocked until the certified chip ships.
    ["can't be copied", /can(?:'|&#0*39;|&#x0*27;|&apos;|\u2019)t be copied/i],
    ["cannot be copied", /cannot be copied/i],
    ["no software-only", /no software-only/i],
    ["powered by", /\bpowered by\b/i],
    ["backed by", /\bbacked by\b/i],
    ["partnered with", /\bpartnered with\b/i],
    ["endorsed", /\bendorsed\b/i],
    ["borderless economy", /borderless economy/i],
    ["NVIDIA logo or badge", /nvidia (?:logo|badge|mark)/i],
    ["runs on NVIDIA", /\bruns on nvidia\b/i],
    ["Isaac", /\bIsaac\b/i],
    ["in production", /\bin production\b/i],
    ["quantum-proof", /quantum-proof/i],
    ["quantum-safe", /quantum-safe/i],
    ["patented", /\bpatented\b/i],
    ["settle", /\bsettle\b/i],
    ["settles", /\bsettles\b/i],
    ["fastest", /\bfastest\b/i],
    ["best rail", /best rail/i],
    ["best price", /best price/i],
    ["coming soon", /coming soon/i],
    ["sandbox", /\bsandbox\b/i],
    ["has flown", /has flown/i],
    ["Request access", /Request access/i],
  ];
  for (const [name, pattern] of checks) {
    const match = pattern.exec(scanned);
    if (match) hits.push(`${name}: ${snippet(scanned, match.index)}`);
  }

  const licensed = licensedViolation(html);
  if (licensed) hits.push(licensed);

  const emails = html.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) ?? [];
  for (const email of emails) {
    if (!OFFICIAL_EMAILS.has(email.toLowerCase())) {
      hits.push(`email not on the official allowlist: ${email}`);
    }
  }

  const prototype = /\bprototype\b/i.exec(html);
  if (prototype) hits.push(`prototype: ${snippet(html, prototype.index)}`);

  const tags = html.match(/<(?:img|source|image|use)\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    if (/nvidia/i.test(tag)) hits.push(`NVIDIA image asset: ${tag.slice(0, 180)}`);
  }
  const nvidiaFile = /nvidia[^"'\s<>]*\.(?:png|svg|jpe?g|webp|gif|ico)/i.exec(html);
  if (nvidiaFile) hits.push(`NVIDIA image filename: ${snippet(html, nvidiaFile.index)}`);

  // Other company names are allowed only inside JSON-LD. Next also copies that
  // JSON into the RSC payload, so drop the disambiguation sentence itself.
  const withoutJsonLd = html
    .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, "")
    .split(ORG_DISAMBIGUATION)
    .join("");
  const withoutOwnDomain = withoutJsonLd.replace(/modernpayengine\.com/gi, "");
  const payEngine = /payengine/i.exec(withoutOwnDomain);
  if (payEngine) hits.push(`PayEngine: ${snippet(withoutOwnDomain, payEngine.index)}`);
  const modernPay = /modernpay/i.exec(withoutOwnDomain);
  if (modernPay) hits.push(`ModernPay: ${snippet(withoutOwnDomain, modernPay.index)}`);
  const visibleOnlyNames = [
    ["MPE Inc", /\bMPE Inc\b/i],
    ["MPE Services", /\bMPE Services\b/i],
  ];
  for (const [name, pattern] of visibleOnlyNames) {
    const match = pattern.exec(withoutJsonLd);
    if (match) hits.push(`${name}: ${snippet(withoutJsonLd, match.index)}`);
  }
  const nameScanHtml =
    urlPath === "/company"
      ? decodeEntities(html)
          .split(JPMORGAN_PROOF)
          .join("")
          .split(JPMORGAN_PROOF.replace(/'/g, "&#x27;"))
          .join("")
          .split(JPMORGAN_PROOF.replace(/'/g, "&apos;"))
          .join("")
      : html;
  const bannedNames = [
    ["J.P. Morgan", /J\.?\s*P\.?\s*Morgan|JPMorgan|JP Morgan/i],
    ["Kinexys", /Kinexys/i],
    ["Onyx", /\bOnyx\b/i],
    ["GomSpace", /GomSpace/i],
    ["Velas", /\bVelas\b/i],
    ["ISS", /\bISS\b/],
    ["Slava", /\bSlava\b/i],
  ];
  for (const [name, pattern] of bannedNames) {
    const match = pattern.exec(nameScanHtml);
    if (match) hits.push(`${name}: ${snippet(nameScanHtml, match.index)}`);
  }
  const jsonLdText = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1])
    .join("\n");
  if (/J\.?\s*P\.?\s*Morgan|JPMorgan|JP Morgan/i.test(jsonLdText)) {
    hits.push("JPMorgan in JSON-LD");
  }
  if (/spacechain/i.test(html) && /\b(formerly|currently)\b/i.test(html)) {
    hits.push("SpaceChain alongside formerly or currently");
  }
  return hits;
}

function assertPhysicalMachineRolloutPage(urlPath, html, decoded, title, description) {
  const spec = PHYSICAL_MACHINE_ROLLOUT[urlPath];
  if (!spec) return;
  if (title.length > 60) fail(`${urlPath} title is ${title.length} characters (max 60)`);
  if (description.length > 155) fail(`${urlPath} meta description is ${description.length} characters`);
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) =>
    decodeAttr(match[1].replace(/<[^>]+>/g, "").trim()),
  );
  if (h1s.length !== 1) fail(`${urlPath} has ${h1s.length} H1 elements`);
  if (h1s[0] !== spec.h1) fail(`${urlPath} H1 ${h1s[0]} != ${spec.h1}`);
  for (const line of spec.requiredCopy) {
    if (!decoded.includes(line)) fail(`${urlPath} missing required copy: ${line}`);
  }
  for (const href of spec.requiredLinks) {
    if (!decoded.includes(`href="${href}"`) && !decoded.includes(`href='${href}'`)) {
      fail(`${urlPath} missing link ${href}`);
    }
  }
  if (spec.requireDisclaimer && !decoded.includes(UNAFFILIATED_DISCLAIMER)) {
    fail(`${urlPath} missing the unaffiliated disclaimer`);
  }
  if (/has flown/i.test(decoded)) fail(`${urlPath} banned wording: has flown`);
  if (/\u2014/.test(decoded) || /\u2013/.test(decoded)) fail(`${urlPath} banned dash`);
}

const ORG_DISAMBIGUATION =
  "Modern Pay Engine is the name used by MPE Solutions, Inc., a Delaware corporation formed November 4, 2025, based in Washington, DC, at modernpayengine.com. MPE Solutions Pte. Ltd. (Singapore, incorporated September 15, 2026) is the Singapore affiliate of MPE Solutions, Inc. MPE Solutions, Inc. is not affiliated with other companies named MPE Solutions.";
const ORG_SAME_AS = [
  "https://www.linkedin.com/company/mpesolutions",
  "https://www.crunchbase.com/organization/mpe-4ff4",
];
const ORG_ALTERNATE_NAMES = [
  "MPE",
  "MPE Solutions, Inc",
  "MPE Solutions, Inc.",
  "MPE Solutions",
  "Modern Pay Engine (MPE)",
];
const COMPANY_TITLE = "About Modern Pay Engine (MPE Solutions, Inc)";
const COMPANY_DESCRIPTION =
  "Modern Pay Engine is MPE Solutions, Inc. (Washington, DC), with Singapore affiliate MPE Solutions Pte. Ltd. Payment layer for B2B platforms.";
const COMPANY_H1 = "MPE builds the software and never holds funds.";
const COMPANY_CORPORATE_LINE =
  "Modern Pay Engine (MPE) is operated by MPE Solutions, Inc. (Washington, DC) and its Singapore affiliate, MPE Solutions Pte. Ltd.";
const COMPANY_AFFILIATION_NOTE =
  "MPE Solutions, Inc. is not affiliated with other companies that use the name MPE Solutions.";
const COMPANY_CUSTODY_NOTE = NON_BANK_DISCLOSURE;
const COMPANY_LEGAL_LINE =
  "MPE Solutions, Inc. is a Delaware corporation formed November 4, 2025. D-U-N-S Number 150001614. MPE Solutions Pte. Ltd. was incorporated in Singapore on September 15, 2026.";
const COMPANY_FAQ = [
  {
    question: "Is MPE Solutions the same company as Modern Pay Engine?",
    answer:
      "Yes. Modern Pay Engine (MPE) is operated by MPE Solutions, Inc. (Washington, DC) at modernpayengine.com, alongside its Singapore affiliate, MPE Solutions Pte. Ltd. MPE Solutions, Inc. is not affiliated with other companies that use the name MPE Solutions.",
  },
];

function collectOrganizations(node, found = []) {
  if (!node || typeof node !== "object") return found;
  if (Array.isArray(node)) {
    for (const item of node) collectOrganizations(item, found);
    return found;
  }
  if (node["@type"] === "Organization") found.push(node);
  for (const value of Object.values(node)) collectOrganizations(value, found);
  return found;
}

function assertPrimaryOrganization(urlPath, blocks) {
  const orgs = [];
  for (const block of blocks) {
    try {
      collectOrganizations(JSON.parse(block), orgs);
    } catch {
      return;
    }
  }
  const primary = orgs.filter((org) => org["@id"] === `${ORIGIN}/#org`);
  if (primary.length !== 1) {
    fail(`${urlPath} has ${primary.length} primary Organization nodes`);
    return;
  }
  const org = primary[0];
  if (org.disambiguatingDescription !== ORG_DISAMBIGUATION) {
    fail(`${urlPath} Organization disambiguatingDescription mismatch`);
  }
  const sameAs = Array.isArray(org.sameAs) ? org.sameAs : [];
  if (sameAs.length !== ORG_SAME_AS.length || ORG_SAME_AS.some((url, index) => sameAs[index] !== url)) {
    fail(`${urlPath} Organization sameAs must be only ${ORG_SAME_AS.join(", ")}`);
  }
  if (JSON.stringify(org.alternateName) !== JSON.stringify(ORG_ALTERNATE_NAMES)) {
    fail(`${urlPath} Organization alternateName mismatch`);
  }
  if (org.duns !== "150001614") fail(`${urlPath} Organization duns mismatch`);
  if (
    org.identifier?.["@type"] !== "PropertyValue" ||
    org.identifier?.propertyID !== "DUNS" ||
    org.identifier?.value !== "150001614" ||
    org.identifier?.name !== "D-U-N-S Number"
  ) {
    fail(`${urlPath} Organization D-U-N-S identifier mismatch`);
  }
  if (org.foundingDate !== "2025-11-04") fail(`${urlPath} Organization foundingDate mismatch`);
  if (org.logo?.url !== `${ORIGIN}/mpe-logo.png`) fail(`${urlPath} Organization logo mismatch`);
  if (org.slogan !== SITE_TAGLINE) fail(`${urlPath} Organization slogan mismatch`);
  if (org.address?.addressLocality !== "Washington" || org.address?.addressRegion !== "DC") {
    fail(`${urlPath} Organization address mismatch`);
  }
  if (!Array.isArray(org.founder) || org.founder.length < 2) fail(`${urlPath} Organization founders missing`);
  if (!Array.isArray(org.employee) || org.employee.length < 1) fail(`${urlPath} Organization employees missing`);
  if (!org.subjectOf) fail(`${urlPath} Organization subjectOf missing`);
  if (JSON.stringify(org.sameAs).toLowerCase().includes("dnb")) {
    fail(`${urlPath} Organization sameAs must not include a D&B URL`);
  }
  if (org.url !== ORIGIN) fail(`${urlPath} Organization url ${org.url}`);
  const memberOf = org.memberOf;
  if (
    !memberOf ||
    Array.isArray(memberOf) ||
    memberOf["@type"] !== "Organization" ||
    memberOf.name !== "NVIDIA Inception" ||
    memberOf.url !== "https://www.nvidia.com/en-us/startups/"
  ) {
    fail(`${urlPath} Organization memberOf must name NVIDIA Inception and link to the startups page`);
  } else if (memberOf.logo || memberOf.image || memberOf.sameAs) {
    fail(`${urlPath} NVIDIA Inception memberOf must stay text only`);
  }
  if (JSON.stringify(org.sameAs).toLowerCase().includes("nvidia")) {
    fail(`${urlPath} Organization sameAs must not include NVIDIA`);
  }
  const identityFields = JSON.stringify({ memberOf: org.memberOf ?? null, sameAs: org.sameAs ?? null });
  if (/jetson|isaac/i.test(identityFields)) {
    fail(`${urlPath} Organization memberOf or sameAs names Jetson or Isaac`);
  }
  if (typeof org.description !== "string" || !org.description.startsWith(SITE_TAGLINE)) {
    fail(`${urlPath} Organization description must start with the canonical tagline`);
  }
  if (typeof org.description !== "string" || org.description.split(SITE_OPENING).length - 1 !== 1) {
    fail(`${urlPath} Organization description must contain the canonical opening once`);
  }
  if (typeof org.description !== "string" || org.description.split(MEMBERSHIP_SENTENCE).length - 1 !== 1) {
    fail(`${urlPath} Organization description must keep the membership sentence once`);
  }
  if (typeof org.description === "string" && /J\.?\s*P\.?\s*Morgan|JPMorgan|JP Morgan/i.test(org.description)) {
    fail(`${urlPath} Organization description must not name JPMorgan`);
  }
  if (org.partner || org.sponsor) {
    fail(`${urlPath} Organization must not name a partner or sponsor`);
  }
  const subsidiary = orgs.filter((item) => item.name === "MPE Solutions Pte. Ltd.");
  if (subsidiary.length !== 1) fail(`${urlPath} missing MPE Solutions Pte. Ltd. organization`);
  for (const item of subsidiary) {
    if (item.disambiguatingDescription || item.sameAs) {
      fail(`${urlPath} Singapore organization reuses the parent identity fields`);
    }
    if (item.legalName !== "MPE Solutions Pte Ltd") {
      fail(`${urlPath} Singapore organization legalName mismatch`);
    }
    if (JSON.stringify(item.alternateName) !== JSON.stringify(["MPE Solutions Pte Ltd", "MPE Solutions Pte. Ltd."])) {
      fail(`${urlPath} Singapore organization alternateName mismatch`);
    }
    if (item.foundingDate !== "2026-09-15") {
      fail(`${urlPath} Singapore organization foundingDate mismatch`);
    }
    if (item.description !== "Singapore affiliate of MPE Solutions, Inc., the company behind Modern Pay Engine.") {
      fail(`${urlPath} Singapore organization description mismatch`);
    }
    if (item.parentOrganization?.["@id"] !== `${ORIGIN}/#org`) {
      fail(`${urlPath} Singapore organization parentOrganization mismatch`);
    }
    if (item.address?.addressCountry !== "SG") {
      fail(`${urlPath} Singapore organization address mismatch`);
    }
  }
}

function assertCompanyPage(urlPath, html, decoded, types, blocks, title, description) {
  if (title !== COMPANY_TITLE) fail(`${urlPath} title ${title} != ${COMPANY_TITLE}`);
  if (description !== COMPANY_DESCRIPTION) {
    fail(`${urlPath} description ${description} != ${COMPANY_DESCRIPTION}`);
  }
  if (description.length > 155) fail(`${urlPath} meta description is ${description.length} characters`);

  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) =>
    decodeAttr(match[1].replace(/<[^>]+>/g, "").trim()),
  );
  if (h1s.length !== 1) fail(`${urlPath} has ${h1s.length} H1 elements`);
  if (h1s[0] !== COMPANY_H1) fail(`${urlPath} H1 ${h1s[0]} != ${COMPANY_H1}`);
  if (!decoded.includes("The people building MPE.")) {
    fail(`${urlPath} missing the team section heading`);
  }

  const hero = html.match(/<section\b[^>]*class="[^"]*\bemeraldBand\b[^"]*"[\s\S]*?<\/section>/i);
  const heroText = hero ? decodeAttr(hero[0].replace(/<[^>]+>/g, " ")) : "";
  if (/150001614|D-U-N-S|November 4, 2025|September 15, 2026/i.test(heroText)) {
    fail(`${urlPath} hero copy leads with formation details or the D-U-N-S number`);
  }

  if (!decoded.includes(COMPANY_CORPORATE_LINE)) {
    fail(`${urlPath} missing the corporate identity line`);
  }
  if (!decoded.includes(COMPANY_AFFILIATION_NOTE)) {
    fail(`${urlPath} missing the unaffiliated-name note`);
  }
  if (!decoded.includes(COMPANY_CUSTODY_NOTE)) {
    fail(`${urlPath} missing the custody and bank note`);
  }
  if (!decoded.includes(SITE_TAGLINE) || !decoded.includes(SITE_OPENING) || !decoded.includes(B2B_BRIDGE)) {
    fail(`${urlPath} missing the Stage 2 tagline, opening, or B2B-to-MFAM bridge`);
  }
  if (!decoded.includes(JPMORGAN_PROOF)) {
    fail(`${urlPath} missing the company background proof-point line`);
  }
  if (!decoded.includes(MARKETING_SETTLEMENT)) {
    fail(`${urlPath} missing the marketing settlement line`);
  }
  if (!decoded.includes(COMPANY_LEGAL_LINE)) {
    fail(`${urlPath} missing the muted legal formation line`);
  }
  if (!html.includes('class="companyEntityLegal"') && !html.includes("class='companyEntityLegal'")) {
    fail(`${urlPath} legal formation line is not in the muted footer text`);
  }

  if (!types.includes("FAQPage")) fail(`${urlPath} JSON-LD missing FAQPage`);
  const visible = visibleFaq(html);
  const fromSchema = schemaFaq(blocks);
  if (JSON.stringify(visible) !== JSON.stringify(COMPANY_FAQ)) {
    fail(`${urlPath} visible FAQ mismatch`);
  }
  if (JSON.stringify(fromSchema) !== JSON.stringify(COMPANY_FAQ)) {
    fail(`${urlPath} FAQPage questions or answers mismatch`);
  }
}

function expectedUrl(urlPath) {
  return urlPath === "/" ? ORIGIN : `${ORIGIN}${urlPath}`;
}

function graphNodes(blocks) {
  const nodes = [];
  for (const block of blocks) {
    let data;
    try {
      data = JSON.parse(block);
    } catch {
      continue;
    }
    const list = Array.isArray(data) ? data : data["@graph"] ? data["@graph"] : [data];
    for (const node of list) {
      if (node && typeof node === "object") nodes.push(node);
    }
  }
  return nodes;
}

function assertPayrollCardsPage(urlPath, html, decoded, types, blocks, title, description) {
  const pageUrl = `${ORIGIN}${urlPath}`;
  const expectedTitle = "Branded Payroll Card and Wallet for Platforms | MPE";
  const expectedDescription =
    "A branded payroll card and wallet for platforms, designed to give workers a clearer alternative to legacy payroll cards that charge junk fees.";
  const expectedH1 = "Branded payroll card and wallet for platforms";
  const expectedFaq = [
    {
      question: "How can a platform offer a branded payroll card and wallet?",
      answer:
        "A platform can use Modern Pay Engine to offer a payroll card and wallet that carry the platform's brand. Each worker wallet can have its own account and routing number. This is designed to give workers a clearer alternative to legacy payroll cards that charge junk fees. MPE never takes custody of the money. Licensed partners execute every payment.",
    },
    {
      question: "Who is behind this page?",
      answer: "Modern Pay Engine publishes this page. Modern Pay Engine is MPE Solutions, Inc.",
    },
  ];

  if (title !== expectedTitle) fail(`${urlPath} title ${title} != ${expectedTitle}`);
  if (description !== expectedDescription) {
    fail(`${urlPath} description ${description} != ${expectedDescription}`);
  }

  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) =>
    decodeAttr(match[1].replace(/<[^>]+>/g, "").trim()),
  );
  if (h1s.length !== 1) fail(`${urlPath} has ${h1s.length} H1 elements`);
  if (h1s[0] !== expectedH1) fail(`${urlPath} H1 ${h1s[0]} != ${expectedH1}`);

  if (!types.includes("WebPage")) fail(`${urlPath} JSON-LD missing WebPage`);
  if (!types.includes("Service")) fail(`${urlPath} JSON-LD missing Service`);
  if (!types.includes("BreadcrumbList")) fail(`${urlPath} JSON-LD missing BreadcrumbList`);
  if (!types.includes("FAQPage")) fail(`${urlPath} JSON-LD missing FAQPage`);

  const nodes = graphNodes(blocks);
  const webpage = nodes.find((node) => node["@id"] === `${pageUrl}#webpage`);
  if (!webpage || webpage["@type"] !== "WebPage") fail(`${urlPath} JSON-LD missing WebPage #webpage`);
  else {
    if (webpage.name !== expectedH1) fail(`${urlPath} WebPage name mismatch`);
    if (
      webpage.description !==
      "A branded payroll card and wallet for platforms, designed to give workers a clearer alternative to legacy payroll cards that charge junk fees. Modern Pay Engine is MPE Solutions, Inc."
    ) {
      fail(`${urlPath} WebPage description mismatch`);
    }
    if (webpage.isPartOf?.["@id"] !== `${ORIGIN}/#website`) fail(`${urlPath} WebPage isPartOf must be #website`);
    if (webpage.publisher?.["@id"] !== `${ORIGIN}/#org`) fail(`${urlPath} WebPage publisher must be #org`);
  }

  const service = nodes.find((node) => node["@id"] === `${pageUrl}#service`);
  if (!service || service["@type"] !== "Service") fail(`${urlPath} JSON-LD missing Service #service`);
  else {
    if (service.name !== expectedH1) fail(`${urlPath} Service name mismatch`);
    if (service.serviceType !== "Payment orchestration software") {
      fail(`${urlPath} Service serviceType mismatch`);
    }
    if (service.audience?.audienceType !== "Platforms that pay workers and want a branded payroll card and wallet") {
      fail(`${urlPath} Service audienceType mismatch`);
    }
    if (
      service.description !==
      "A wallet and card that carry the platform's brand. Each worker wallet can have its own account and routing number. Designed to give workers a clearer alternative to legacy payroll cards that charge junk fees. MPE never takes custody of the money. Licensed partners execute every payment."
    ) {
      fail(`${urlPath} Service description mismatch`);
    }
    if (service.provider?.["@id"] !== `${ORIGIN}/#org`) fail(`${urlPath} Service provider must be #org`);
  }

  const crumbs = nodes.find((node) => node["@id"] === `${pageUrl}#breadcrumb`);
  const crumbItems = Array.isArray(crumbs?.itemListElement) ? crumbs.itemListElement : [];
  const expectedCrumbs = [
    ["Home", `${ORIGIN}/`],
    ["Platforms", `${ORIGIN}/solutions/platforms`],
    ["Payroll cards", pageUrl],
  ];
  if (crumbItems.length !== expectedCrumbs.length) fail(`${urlPath} BreadcrumbList length mismatch`);
  expectedCrumbs.forEach(([name, item], index) => {
    const crumb = crumbItems[index];
    if (!crumb || crumb.name !== name || crumb.item !== item) {
      fail(`${urlPath} BreadcrumbList item ${index + 1} mismatch`);
    }
  });
  if (!decoded.includes("Home") || !decoded.includes("Payroll cards")) {
    fail(`${urlPath} missing the visible breadcrumb`);
  }

  const faq = nodes.find((node) => node["@id"] === `${pageUrl}#faq`);
  if (!faq || faq["@type"] !== "FAQPage") fail(`${urlPath} JSON-LD missing FAQPage #faq`);
  const schemaFaqPairs = schemaFaq(blocks);
  if (JSON.stringify(schemaFaqPairs) !== JSON.stringify(expectedFaq)) {
    fail(`${urlPath} FAQPage questions or answers mismatch`);
  }

  const requiredCopy = [
    expectedH1,
    "Modern Pay Engine is MPE Solutions, Inc.",
    "MPE never takes custody of the money. Licensed partners execute every payment.",
    "Each worker wallet can have its own account and routing number. Those numbers are for worker wallets only.",
    "For W-2 workers, the wallet is opt-in and direct deposit stays the default.",
    "Platforms can also add other financial service options through our partner network, including early pay, working capital options, and worker account-and-routing capabilities, subject to program approval.",
    "Platform-branded card and wallet with MPE",
    "Typical legacy payroll card",
    "Brand and experience",
    "Fee clarity",
    "Worker account access",
    "W-2 worker choice",
    "Where spend stays",
    "Model illustrative annual card revenue",
    "Talk to us",
  ];
  for (const line of requiredCopy) {
    if (!decoded.includes(line)) fail(`${urlPath} missing required copy: ${line}`);
  }

  const requiredLinks = [
    "/tools/card-revenue-calculator",
    "/solutions/platforms",
    "/answers/branded-worker-wallet",
    "/answers/worker-account-and-routing-number",
    "/company",
  ];
  for (const href of requiredLinks) {
    if (!decoded.includes(`href="${href}"`) && !decoded.includes(`href='${href}'`)) {
      fail(`${urlPath} missing link ${href}`);
    }
  }
  if (!/href=["']\/company["'][^>]*>\s*MPE Solutions, Inc\./.test(html) && !html.includes(">MPE Solutions, Inc.<")) {
    fail(`${urlPath} must link MPE Solutions, Inc. to /company`);
  }

  const pageBanned = [
    [/\blive\b/i, "live"],
    [/\bin production\b/i, "in production"],
    [/\bcertified\b/i, "certified"],
    [/SOC\s*2 certified/i, "SOC 2 certified"],
    [/quantum-proof/i, "quantum-proof"],
    [/quantum-safe/i, "quantum-safe"],
    [/\bpatented\b/i, "patented"],
    [/\bsettle\b/i, "settle"],
    [/\bsettles\b/i, "settles"],
    [/\bprototype\b/i, "prototype"],
    [/\bfastest\b/i, "fastest"],
    [/best rail/i, "best rail"],
    [/best price/i, "best price"],
    [/coming soon/i, "coming soon"],
    [/\brails\b/i, "rails"],
    [/\bsandbox\b/i, "sandbox"],
    [/earned wage access/i, "earned wage access"],
    [/\bEWA\b/, "EWA"],
    [/Request access/i, "Request access"],
    [/\u2014/, "em dash"],
    [/\u2013/, "en dash"],
  ];
  for (const [pattern, name] of pageBanned) {
    if (pattern.test(decoded) || pattern.test(html)) fail(`${urlPath} banned wording: ${name}`);
  }

  const visibleText = decoded
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  if (/\$\s*\d/.test(visibleText)) fail(`${urlPath} banned wording: dollar figure`);
  if (/\d+(?:\.\d+)?\s*%/.test(visibleText)) fail(`${urlPath} banned wording: percent figure`);
}

function assertAutoTransportPage(urlPath, html, decoded, types, blocks, title, description) {
  const pageUrl = `${ORIGIN}${urlPath}`;
  const expectedTitle = "Branded Wallet and Card for Auto-Transport Platforms | MPE";
  const expectedDescription =
    "For auto-transport dispatch platforms: carrier pay into a wallet and card that carry the platform's brand, alongside faster pay the platform already offers.";
  const expectedH1 = "Branded wallet and card for auto-transport dispatch platforms";
  const expectedFaq = [
    {
      question: "How can an auto-transport dispatch platform offer carriers a branded wallet and card?",
      answer:
        "An auto-transport dispatch platform can use Modern Pay Engine so carrier pay lands in a wallet and card that carry the platform's brand. The wallet can sit alongside the platform's existing faster-pay option and any existing fuel card. MPE never takes custody of the money. Licensed partners execute every payment.",
    },
    {
      question: "Who is behind this page?",
      answer: "Modern Pay Engine publishes this page. Modern Pay Engine is MPE Solutions, Inc.",
    },
  ];

  if (title !== expectedTitle) fail(`${urlPath} title ${title} != ${expectedTitle}`);
  if (description !== expectedDescription) {
    fail(`${urlPath} description ${description} != ${expectedDescription}`);
  }

  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) =>
    decodeAttr(match[1].replace(/<[^>]+>/g, "").trim()),
  );
  if (h1s.length !== 1) fail(`${urlPath} has ${h1s.length} H1 elements`);
  if (h1s[0] !== expectedH1) fail(`${urlPath} H1 ${h1s[0]} != ${expectedH1}`);

  if (!types.includes("WebPage")) fail(`${urlPath} JSON-LD missing WebPage`);
  if (!types.includes("Service")) fail(`${urlPath} JSON-LD missing Service`);
  if (!types.includes("BreadcrumbList")) fail(`${urlPath} JSON-LD missing BreadcrumbList`);
  if (!types.includes("FAQPage")) fail(`${urlPath} JSON-LD missing FAQPage`);

  const nodes = graphNodes(blocks);
  const webpage = nodes.find((node) => node["@id"] === `${pageUrl}#webpage`);
  if (!webpage || webpage["@type"] !== "WebPage") fail(`${urlPath} JSON-LD missing WebPage #webpage`);
  else {
    if (webpage.name !== expectedH1) fail(`${urlPath} WebPage name mismatch`);
    if (
      webpage.description !==
      "For auto-transport dispatch platforms: carrier pay into a wallet and card that carry the platform's brand, alongside faster pay the platform already offers. Modern Pay Engine is MPE Solutions, Inc."
    ) {
      fail(`${urlPath} WebPage description mismatch`);
    }
    if (webpage.isPartOf?.["@id"] !== `${ORIGIN}/#website`) fail(`${urlPath} WebPage isPartOf must be #website`);
    if (webpage.publisher?.["@id"] !== `${ORIGIN}/#org`) fail(`${urlPath} WebPage publisher must be #org`);
  }

  const service = nodes.find((node) => node["@id"] === `${pageUrl}#service`);
  if (!service || service["@type"] !== "Service") fail(`${urlPath} JSON-LD missing Service #service`);
  else {
    if (service.name !== expectedH1) fail(`${urlPath} Service name mismatch`);
    if (service.serviceType !== "Payment orchestration software") {
      fail(`${urlPath} Service serviceType mismatch`);
    }
    if (service.audience?.audienceType !== "Auto-transport and car-hauler dispatch platforms") {
      fail(`${urlPath} Service audienceType mismatch`);
    }
    if (
      service.description !==
      "Carrier pay into a wallet and card that carry the platform's brand, sitting alongside the platform's existing faster-pay option. MPE never takes custody of the money. Licensed partners execute every payment."
    ) {
      fail(`${urlPath} Service description mismatch`);
    }
    if (service.provider?.["@id"] !== `${ORIGIN}/#org`) fail(`${urlPath} Service provider must be #org`);
  }

  const crumbs = nodes.find((node) => node["@id"] === `${pageUrl}#breadcrumb`);
  const crumbItems = Array.isArray(crumbs?.itemListElement) ? crumbs.itemListElement : [];
  const expectedCrumbs = [
    ["Home", `${ORIGIN}/`],
    ["Platforms", `${ORIGIN}/solutions/platforms`],
    ["Auto-transport", pageUrl],
  ];
  if (crumbItems.length !== expectedCrumbs.length) fail(`${urlPath} BreadcrumbList length mismatch`);
  expectedCrumbs.forEach(([name, item], index) => {
    const crumb = crumbItems[index];
    if (!crumb || crumb.name !== name || crumb.item !== item) {
      fail(`${urlPath} BreadcrumbList item ${index + 1} mismatch`);
    }
  });
  if (!decoded.includes("Home") || !decoded.includes("Auto-transport")) {
    fail(`${urlPath} missing the visible breadcrumb`);
  }

  const faq = nodes.find((node) => node["@id"] === `${pageUrl}#faq`);
  if (!faq || faq["@type"] !== "FAQPage") fail(`${urlPath} JSON-LD missing FAQPage #faq`);
  const schemaFaqPairs = schemaFaq(blocks);
  if (JSON.stringify(schemaFaqPairs) !== JSON.stringify(expectedFaq)) {
    fail(`${urlPath} FAQPage questions or answers mismatch`);
  }

  const requiredCopy = [
    expectedH1,
    "Modern Pay Engine is MPE Solutions, Inc.",
    "MPE never takes custody of the money. Licensed partners execute every payment.",
    "Worker wallets can have their own account and routing numbers. Those numbers are for worker wallets only.",
    "Platforms can also add other financial service options through our partner network, including early pay, working capital options, and worker account-and-routing capabilities, subject to program approval.",
    "Model illustrative annual card revenue",
    "Talk to us",
  ];
  for (const line of requiredCopy) {
    if (!decoded.includes(line)) fail(`${urlPath} missing required copy: ${line}`);
  }

  const requiredLinks = [
    "/tools/card-revenue-calculator",
    "/solutions/platforms",
    "/answers/fleet-platform-payouts",
    "/answers/worker-account-and-routing-number",
    "/company",
  ];
  for (const href of requiredLinks) {
    if (!decoded.includes(`href="${href}"`) && !decoded.includes(`href='${href}'`)) {
      fail(`${urlPath} missing link ${href}`);
    }
  }
  if (!/href=["']\/company["'][^>]*>\s*MPE Solutions, Inc\./.test(html) && !html.includes(">MPE Solutions, Inc.<")) {
    fail(`${urlPath} must link MPE Solutions, Inc. to /company`);
  }

  const pageBanned = [
    [/\blive\b/i, "live"],
    [/\bin production\b/i, "in production"],
    [/\bcertified\b/i, "certified"],
    [/SOC\s*2 certified/i, "SOC 2 certified"],
    [/quantum-proof/i, "quantum-proof"],
    [/quantum-safe/i, "quantum-safe"],
    [/\bpatented\b/i, "patented"],
    [/\bsettle\b/i, "settle"],
    [/\bsettles\b/i, "settles"],
    [/\bprototype\b/i, "prototype"],
    [/\bfastest\b/i, "fastest"],
    [/best rail/i, "best rail"],
    [/best price/i, "best price"],
    [/coming soon/i, "coming soon"],
    [/\brails\b/i, "rails"],
    [/\bsandbox\b/i, "sandbox"],
    [/earned wage access/i, "earned wage access"],
    [/\bEWA\b/, "EWA"],
    [/Request access/i, "Request access"],
    [/\u2014/, "em dash"],
    [/\u2013/, "en dash"],
  ];
  for (const [pattern, name] of pageBanned) {
    if (pattern.test(decoded) || pattern.test(html)) fail(`${urlPath} banned wording: ${name}`);
  }
}

function assertSiteOperatorsPage(urlPath, html, decoded, types, blocks, title, description) {
  const pageUrl = `${ORIGIN}${urlPath}`;
  const expectedTitle = "Site Operators Paid by Visiting Drones and Robots | MPE";
  const expectedDescription =
    "How a charging pad, smart landing pad, vertiport, dock or pickup point can get paid by visiting drones and robots, under the machine owner's signed rules.";
  const expectedH1 =
    "How can a charging pad, dock or pickup point get paid by visiting drones and robots?";
  const expectedFaq = [
    {
      question: expectedH1,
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
  ];

  if (title !== expectedTitle) fail(`${urlPath} title ${title} != ${expectedTitle}`);
  if (description !== expectedDescription) {
    fail(`${urlPath} description ${description} != ${expectedDescription}`);
  }

  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) =>
    decodeAttr(match[1].replace(/<[^>]+>/g, "").trim()),
  );
  if (h1s.length !== 1) fail(`${urlPath} has ${h1s.length} H1 elements`);
  if (h1s[0] !== expectedH1) fail(`${urlPath} H1 ${h1s[0]} != ${expectedH1}`);

  if (!types.includes("WebPage")) fail(`${urlPath} JSON-LD missing WebPage`);
  if (!types.includes("Service")) fail(`${urlPath} JSON-LD missing Service`);
  if (!types.includes("BreadcrumbList")) fail(`${urlPath} JSON-LD missing BreadcrumbList`);
  if (!types.includes("FAQPage")) fail(`${urlPath} JSON-LD missing FAQPage`);

  const nodes = graphNodes(blocks);
  const webpage = nodes.find((node) => node["@id"] === `${pageUrl}#webpage`);
  if (!webpage || webpage["@type"] !== "WebPage") fail(`${urlPath} JSON-LD missing WebPage #webpage`);
  else {
    if (webpage.name !== expectedH1) fail(`${urlPath} WebPage name mismatch`);
    if (
      webpage.description !==
      "How a charging pad, dock, or pickup point can get paid by visiting drones and robots, under the machine owner's signed rules. Modern Pay Engine is MPE Solutions, Inc."
    ) {
      fail(`${urlPath} WebPage description mismatch`);
    }
    if (webpage.isPartOf?.["@id"] !== `${ORIGIN}/#website`) fail(`${urlPath} WebPage isPartOf must be #website`);
    if (webpage.publisher?.["@id"] !== `${ORIGIN}/#org`) fail(`${urlPath} WebPage publisher must be #org`);
  }

  const service = nodes.find((node) => node["@id"] === `${pageUrl}#service`);
  if (!service || service["@type"] !== "Service") fail(`${urlPath} JSON-LD missing Service #service`);
  else {
    if (service.name !== "MFAM for site operators") fail(`${urlPath} Service name mismatch`);
    if (service.serviceType !== "Machine identity and payment authority software") {
      fail(`${urlPath} Service serviceType mismatch`);
    }
    if (
      service.audience?.audienceType !==
      "Operators of charging pads, docks, and automated pickup points, and vertiport and smart landing pad operators"
    ) {
      fail(`${urlPath} Service audienceType mismatch`);
    }
    if (
      service.description !==
      "MFAM, the Machine Financial Authority Module, is identity and authority for machines. It is designed to let a visiting machine pay a charging pad, dock, or pickup point within rules its owner sets, from the owner's own account. Patent pending, working today. Licensed partners execute every payment. MPE never takes custody of the money."
    ) {
      fail(`${urlPath} Service description mismatch`);
    }
    if (service.provider?.["@id"] !== `${ORIGIN}/#org`) fail(`${urlPath} Service provider must be #org`);
  }

  const crumbs = nodes.find((node) => node["@id"] === `${pageUrl}#breadcrumb`);
  const crumbItems = Array.isArray(crumbs?.itemListElement) ? crumbs.itemListElement : [];
  const expectedCrumbs = [
    ["Home", `${ORIGIN}/`],
    ["Machines", `${ORIGIN}/machines`],
    ["Site operators", pageUrl],
  ];
  if (crumbItems.length !== expectedCrumbs.length) fail(`${urlPath} BreadcrumbList length mismatch`);
  expectedCrumbs.forEach(([name, item], index) => {
    const crumb = crumbItems[index];
    if (!crumb || crumb.name !== name || crumb.item !== item) {
      fail(`${urlPath} BreadcrumbList item ${index + 1} mismatch`);
    }
  });
  if (!decoded.includes("Home") || !decoded.includes("Site operators")) {
    fail(`${urlPath} missing the visible breadcrumb`);
  }

  const faq = nodes.find((node) => node["@id"] === `${pageUrl}#faq`);
  if (!faq || faq["@type"] !== "FAQPage") fail(`${urlPath} JSON-LD missing FAQPage #faq`);
  const schemaFaqPairs = schemaFaq(blocks);
  if (JSON.stringify(schemaFaqPairs) !== JSON.stringify(expectedFaq)) {
    fail(`${urlPath} FAQPage questions or answers mismatch`);
  }

  const requiredCopy = [
    "Machine Financial Authority Module",
    "Patent pending, working today.",
    "MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.",
    "U.S. Patent Application No. 64/096,334, assigned to MPE Solutions, Inc.",
    "Modern Pay Engine is MPE Solutions, Inc.",
    "MPE never takes custody of the money. Licensed partners execute every payment.",
  ];
  for (const line of requiredCopy) {
    if (!decoded.includes(line)) fail(`${urlPath} missing required copy: ${line}`);
  }
  if (/\bProvisional\b/.test(decoded)) fail(`${urlPath} must not include Provisional`);

  const requiredLinks = [
    "/machines/drone-charging",
    "/machines/charging",
    "/machines/hardware-identity",
    "/machines/mfam",
    "/machines",
    "/company",
  ];
  for (const href of requiredLinks) {
    if (!decoded.includes(`href="${href}"`) && !decoded.includes(`href='${href}'`)) {
      fail(`${urlPath} missing link ${href}`);
    }
  }
  if (!/href=["']\/company["'][^>]*>\s*MPE Solutions, Inc\./.test(html) && !html.includes(">MPE Solutions, Inc.<")) {
    fail(`${urlPath} must link MPE Solutions, Inc. to /company`);
  }

  const pageBanned = [
    [/\blive\b/i, "live"],
    [/\bin production\b/i, "in production"],
    [/\bcertified\b/i, "certified"],
    [/SOC\s*2 certified/i, "SOC 2 certified"],
    [/quantum-proof/i, "quantum-proof"],
    [/quantum-safe/i, "quantum-safe"],
    [/\bpatented\b/i, "patented"],
    [/\bsettle\b/i, "settle"],
    [/\bsettles\b/i, "settles"],
    [/\bprototype\b/i, "prototype"],
    [/\bfastest\b/i, "fastest"],
    [/best rail/i, "best rail"],
    [/best price/i, "best price"],
    [/coming soon/i, "coming soon"],
    [/\brails\b/i, "rails"],
    [/has flown/i, "has flown"],
    [/\bsandbox\b/i, "sandbox"],
    [/Request access/i, "Request access"],
    [/\u2014/, "em dash"],
    [/\u2013/, "en dash"],
    [/Authorize, Sign, Route/, "Authorize, Sign, Route"],
    [/\bP-256\b/, "P-256"],
    [/\bML-DSA\b/, "ML-DSA"],
    [/\bES256\b/, "ES256"],
    [/\bTPM\b/, "TPM"],
  ];
  for (const [pattern, name] of pageBanned) {
    if (pattern.test(decoded) || pattern.test(html)) fail(`${urlPath} banned wording: ${name}`);
  }
}

function checkPage(urlPath, html) {
  const pageTitles = titles(html);
  if (pageTitles.length !== 1) fail(`${urlPath} has ${pageTitles.length} <title> elements`);
  const title = pageTitles[0] ?? "";
  if ((urlPath === "/answers" || urlPath.startsWith("/answers/")) && title.length > 60) {
    fail(`${urlPath} title is ${title.length} characters (max 60)`);
  }

  const descriptions = metaBy(html, "name", "description")
    .map((tag) => attr(tag, "content"))
    .filter((value) => value != null);
  if (descriptions.length !== 1) fail(`${urlPath} has ${descriptions.length} meta descriptions`);
  const description = descriptions[0] ?? "";
  if (description.length > 155 && !LONG_META_OK.has(urlPath)) {
    fail(`${urlPath} meta description is ${description.length} characters`);
  }

  const canonicals = [...html.matchAll(/<link\b[^>]*>/gi)]
    .filter((match) => (attr(match[0], "rel") ?? "").toLowerCase() === "canonical")
    .map((match) => attr(match[0], "href"));
  if (canonicals.length !== 1) fail(`${urlPath} has ${canonicals.length} canonical links`);
  const canonical = canonicals[0];
  const expected = expectedUrl(urlPath);
  if (canonical !== expected) fail(`${urlPath} canonical ${canonical} != ${expected}`);

  const ogUrls = metaBy(html, "property", "og:url").map((tag) => attr(tag, "content"));
  if (ogUrls.length !== 1 || ogUrls[0] !== expected) {
    fail(`${urlPath} og:url ${ogUrls.join(" | ")} != ${expected}`);
  }
  const socialImages = [
    ...metaBy(html, "property", "og:image").map((tag) => attr(tag, "content")),
    ...metaBy(html, "name", "twitter:image").map((tag) => attr(tag, "content")),
  ].filter((value) => value != null);
  if (socialImages.length < 1) fail(`${urlPath} has no social image`);
  for (const image of socialImages) {
    if (!image.startsWith(`${ORIGIN}/`)) fail(`${urlPath} social image is not on the canonical origin: ${image}`);
  }
  const ogImageAlts = metaBy(html, "property", "og:image:alt").map((tag) => attr(tag, "content"));
  if (ogImageAlts.length !== 1 || ogImageAlts[0] !== SITE_TAGLINE) {
    fail(`${urlPath} og:image:alt ${ogImageAlts.join(" | ")} != ${SITE_TAGLINE}`);
  }

  const ogTitles = metaBy(html, "property", "og:title").map((tag) => attr(tag, "content"));
  const twitterTitles = metaBy(html, "name", "twitter:title").map((tag) => attr(tag, "content"));
  if (ogTitles.length !== 1 || ogTitles[0] !== title) fail(`${urlPath} og:title does not match <title>`);
  if (twitterTitles.length !== 1 || twitterTitles[0] !== title) {
    fail(`${urlPath} twitter:title does not match <title>`);
  }

  const blocks = jsonLdBlocks(html);
  if (blocks.length < 1) fail(`${urlPath} has no application/ld+json`);
  const types = [];
  for (const block of blocks) {
    if (block.includes("<")) fail(`${urlPath} JSON-LD contains a raw <`);
    try {
      collectTypes(JSON.parse(block), types);
    } catch (error) {
      fail(`${urlPath} JSON-LD did not parse: ${error.message}`);
    }
  }
  for (const required of ["Organization", "WebSite"]) {
    if (!types.includes(required)) fail(`${urlPath} JSON-LD missing ${required}`);
  }
  assertPrimaryOrganization(urlPath, blocks);
  if (SERVICE_PATHS.has(urlPath)) {
    if (!types.includes("Service")) fail(`${urlPath} JSON-LD missing Service`);
  } else if (types.includes("Service")) {
    fail(`${urlPath} JSON-LD has Service outside /platform, /solutions/platforms, /solutions/platforms/aggregate-hauling, /solutions/platforms/construction-crews, /solutions/platforms/auto-transport, /solutions/platforms/payroll-cards, and /machines/site-operators`);
  }
  if (types.includes("Product") || types.includes("Offer")) {
    fail(`${urlPath} JSON-LD has Product or Offer without a merchant offer`);
  }
  if (FAQ_PATHS.has(urlPath)) {
    if (!types.includes("FAQPage")) fail(`${urlPath} JSON-LD missing FAQPage`);
    const visible = visibleFaq(html);
    const fromSchema = schemaFaq(blocks);
    if (JSON.stringify(visible) !== JSON.stringify(fromSchema)) {
      fail(
        `${urlPath} FAQPage schema does not match visible FAQ text\nvisible: ${JSON.stringify(visible)}\nschema: ${JSON.stringify(fromSchema)}`,
      );
    }
  } else if (types.includes("FAQPage")) {
    fail(`${urlPath} JSON-LD has FAQPage outside pages that publish an FAQ`);
  }
  if (urlPath === "/" && !html.includes("Does MPE hold funds")) {
    fail(`${urlPath} FAQ text is missing from raw HTML`);
  }
  const decoded = decodeAttr(html);
  if (urlPath === "/") {
    if (!decoded.includes(SITE_TAGLINE) || !decoded.includes(SITE_OPENING) || !decoded.includes(B2B_BRIDGE)) {
      fail(`${urlPath} missing the Stage 2 tagline, opening, or B2B-to-MFAM bridge`);
    }
    if (!decoded.includes(HOMEPAGE_HERO_LEAD)) {
      fail(`${urlPath} missing the deduplicated homepage hero paragraph`);
    }
    const hero = html.match(/<section\b[^>]*class="[^"]*\bcineHero\b[^"]*"[\s\S]*?<\/section>/i);
    const heroText = hero ? decodeAttr(hero[0].replace(/<[^>]+>/g, " ")) : "";
    if (heroText.includes(SITE_OPENING)) {
      fail(`${urlPath} hero still repeats the canonical opening sentence after the H1`);
    }
    if (!decoded.includes("financial authority layer")) {
      fail(`${urlPath} missing financial authority layer`);
    }
    if (!decoded.includes("charging, landing and site fees")) {
      fail(`${urlPath} missing charging, landing and site fees`);
    }
    if (!decoded.includes("Launch without building your own payments stack.")) {
      fail(`${urlPath} missing the launch without building your own payments stack line`);
    }
    if (!decoded.includes("No. MPE Solutions, Inc. does not hold customer funds. Licensed financial partners handle settlement.")) {
      fail(`${urlPath} missing the direct no-hold-funds FAQ answer`);
    }
    if (!decoded.includes("Talk to us")) fail(`${urlPath} missing Talk to us`);
  }
  if (urlPath === "/machines/mfam") {
    if (!decoded.includes(`MPE's positioning: "${SITE_TAGLINE}"`)) {
      fail(`${urlPath} missing the updated positioning line`);
    }
  }
  if (!decoded.includes(NON_BANK_DISCLOSURE)) {
    fail(`${urlPath} missing the sitewide non-bank disclosure`);
  }
  if (urlPath === "/tools/card-revenue-calculator") {
    if (!types.includes("WebApplication")) fail(`${urlPath} JSON-LD missing WebApplication`);
    if (!types.includes("BreadcrumbList")) fail(`${urlPath} JSON-LD missing BreadcrumbList`);
    if (!decoded.includes("Every input on this calculator is an illustrative assumption you can change. The result is an illustrative estimate, not a quote, a forecast, or a statement of MPE revenue.")) {
      fail(`${urlPath} missing the illustrative estimate disclaimer`);
    }
    if (!decoded.includes("Modern Pay Engine is MPE Solutions, Inc.")) {
      fail(`${urlPath} missing the entity-clarity attribution line`);
    }
    if (!decoded.includes("/solutions/platforms/aggregate-hauling")) {
      fail(`${urlPath} missing the aggregate hauling platforms link`);
    }
    if (!decoded.includes("/solutions/platforms/construction-crews")) {
      fail(`${urlPath} missing the construction crew platforms link`);
    }
    if (!decoded.includes("/solutions/platforms/auto-transport")) {
      fail(`${urlPath} missing the auto-transport platforms link`);
    }
    if (!decoded.includes("/solutions/platforms/payroll-cards")) {
      fail(`${urlPath} missing the payroll cards platforms link`);
    }
  }
  if (urlPath === "/solutions/platforms/aggregate-hauling") {
    if (!types.includes("WebPage")) fail(`${urlPath} JSON-LD missing WebPage`);
    if (!types.includes("Service")) fail(`${urlPath} JSON-LD missing Service`);
    if (!types.includes("BreadcrumbList")) fail(`${urlPath} JSON-LD missing BreadcrumbList`);
    if (!decoded.includes("Branded wallet and card for aggregate and dump-truck hauling platforms")) {
      fail(`${urlPath} missing the required H1`);
    }
    if (!decoded.includes("Modern Pay Engine is MPE Solutions, Inc.")) {
      fail(`${urlPath} missing the entity-clarity attribution line`);
    }
    if (!decoded.includes("MPE never takes custody of the money. Licensed partners execute every payment.")) {
      fail(`${urlPath} missing the custody line`);
    }
    if (!decoded.includes("/answers/fleet-platform-payouts")) {
      fail(`${urlPath} missing the fleet platform payouts link`);
    }
    if (!decoded.includes("/solutions/platforms")) {
      fail(`${urlPath} missing the platforms link`);
    }
    if (!decoded.includes("/tools/card-revenue-calculator")) {
      fail(`${urlPath} missing the card revenue calculator link`);
    }
    if (!decoded.includes("/answers/worker-account-and-routing-number")) {
      fail(`${urlPath} missing the worker account and routing number link`);
    }
  }
  if (urlPath === "/solutions/platforms/construction-crews") {
    if (!types.includes("WebPage")) fail(`${urlPath} JSON-LD missing WebPage`);
    if (!types.includes("Service")) fail(`${urlPath} JSON-LD missing Service`);
    if (!types.includes("BreadcrumbList")) fail(`${urlPath} JSON-LD missing BreadcrumbList`);
    if (!decoded.includes("Branded wallet and card for construction payroll and crew platforms")) {
      fail(`${urlPath} missing the required H1`);
    }
    if (!decoded.includes("Modern Pay Engine is MPE Solutions, Inc.")) {
      fail(`${urlPath} missing the entity-clarity attribution line`);
    }
    if (!decoded.includes("MPE never takes custody of the money. Licensed partners execute every payment.")) {
      fail(`${urlPath} missing the custody line`);
    }
    if (!decoded.includes("For W-2 crews, the wallet is opt-in and direct deposit stays the default.")) {
      fail(`${urlPath} missing the W-2 opt-in line`);
    }
    if (!decoded.includes("/answers/branded-worker-wallet")) {
      fail(`${urlPath} missing the branded worker wallet link`);
    }
    if (!decoded.includes("/solutions/platforms")) {
      fail(`${urlPath} missing the platforms link`);
    }
    if (!decoded.includes("/tools/card-revenue-calculator")) {
      fail(`${urlPath} missing the card revenue calculator link`);
    }
    if (!decoded.includes("/answers/worker-account-and-routing-number")) {
      fail(`${urlPath} missing the worker account and routing number link`);
    }
    if (/\bearned wage access\b/i.test(decoded) || /\bEWA\b/.test(decoded)) {
      fail(`${urlPath} must not call worker wallets earned wage access or EWA`);
    }
  }
  if (urlPath === "/solutions/platforms/auto-transport") {
    assertAutoTransportPage(urlPath, html, decoded, types, blocks, title, description);
  }
  if (urlPath === "/solutions/platforms/payroll-cards") {
    assertPayrollCardsPage(urlPath, html, decoded, types, blocks, title, description);
  }
  if (urlPath === "/company") {
    assertCompanyPage(urlPath, html, decoded, types, blocks, title, description);
  }
  if (urlPath === "/machines/site-operators") {
    assertSiteOperatorsPage(urlPath, html, decoded, types, blocks, title, description);
  }
  assertPhysicalMachineRolloutPage(urlPath, html, decoded, title, description);
  if (urlPath === "/machines" && !decoded.includes("/machines/site-operators")) {
    fail(`${urlPath} missing the site operators link`);
  }
  if (urlPath === "/machines" && !decoded.includes("/machines/ev-depot-charging")) {
    fail(`${urlPath} missing the EV depot charging link`);
  }
  if (urlPath === "/machines" && !decoded.includes("/answers/x402-physical-machine-payments")) {
    fail(`${urlPath} missing the x402 physical machine payments link`);
  }
  if (urlPath === "/machines/charging" && !decoded.includes("/machines/ev-depot-charging")) {
    fail(`${urlPath} missing the EV depot charging link`);
  }
  if (urlPath === "/machines/site-operators" && !decoded.includes("/machines/ev-depot-charging")) {
    fail(`${urlPath} missing the EV depot charging link`);
  }
  if (urlPath === "/answers" && !decoded.includes("/answers/x402-physical-machine-payments")) {
    fail(`${urlPath} missing the x402 physical machine payments link`);
  }
  if (urlPath === "/machines/hardware-identity" && !decoded.includes("/answers/x402-physical-machine-payments")) {
    fail(`${urlPath} missing the x402 physical machine payments link`);
  }
  if (urlPath === "/solutions/platforms" && !decoded.includes("/solutions/platforms/aggregate-hauling")) {
    fail(`${urlPath} missing the aggregate hauling platforms link`);
  }
  if (urlPath === "/solutions/platforms" && !decoded.includes("/solutions/platforms/construction-crews")) {
    fail(`${urlPath} missing the construction crew platforms link`);
  }
  if (urlPath === "/solutions/platforms" && !decoded.includes("/solutions/platforms/auto-transport")) {
    fail(`${urlPath} missing the auto-transport platforms link`);
  }
  if (urlPath === "/solutions/platforms" && !decoded.includes("/solutions/platforms/payroll-cards")) {
    fail(`${urlPath} missing the payroll cards platforms link`);
  }
  if (urlPath === "/answers/fleet-platform-payouts" && !decoded.includes("/solutions/platforms/aggregate-hauling")) {
    fail(`${urlPath} missing the aggregate hauling platforms link`);
  }
  if (urlPath === "/answers/fleet-platform-payouts" && !decoded.includes("/solutions/platforms/auto-transport")) {
    fail(`${urlPath} missing the auto-transport platforms link`);
  }
  if (urlPath === "/answers/branded-worker-wallet" && !decoded.includes("/solutions/platforms/construction-crews")) {
    fail(`${urlPath} missing the construction crew platforms link`);
  }
  if (urlPath === "/answers/branded-worker-wallet" && !decoded.includes("/solutions/platforms/payroll-cards")) {
    fail(`${urlPath} missing the payroll cards platforms link`);
  }
  if (urlPath === "/answers/worker-account-and-routing-number" && !decoded.includes("/solutions/platforms/payroll-cards")) {
    fail(`${urlPath} missing the payroll cards platforms link`);
  }
  for (const [path, text] of VERBATIM) {
    if (urlPath === path && !decoded.includes(text)) fail(`${urlPath} missing required verbatim copy`);
  }

  for (const hit of copyViolations(html, urlPath)) fail(`${urlPath} copy: ${hit}`);
  if (MEMBERSHIP_LINK_PATHS.has(urlPath) && !hasMembershipLink(html)) {
    fail(`${urlPath} missing text link "${MEMBERSHIP_SENTENCE}" to ${MEMBERSHIP_URL}`);
  }
  assertDroneTodayOnce(urlPath, html);
  assertMfamThing(urlPath, html);
  assertStatusJetsonSchema(urlPath, html);
  return { title, description };
}

function decodeEntitiesOnce(text) {
  const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
  const character = (code) => {
    if (!Number.isInteger(code) || code < 0 || code > 0x10ffff) return null;
    try {
      return String.fromCodePoint(code);
    } catch {
      return null;
    }
  };
  return text
    .replace(/&#x([0-9a-f]+);/gi, (entity, hex) => character(Number.parseInt(hex, 16)) ?? entity)
    .replace(/&#([0-9]+);/g, (entity, dec) => character(Number.parseInt(dec, 10)) ?? entity)
    .replace(/&([a-z]+);/gi, (entity, name) => named[name.toLowerCase()] ?? entity);
}

function decodeEntities(text) {
  let current = text;
  for (let pass = 0; pass < 5; pass += 1) {
    const next = decodeEntitiesOnce(current);
    if (next === current) break;
    current = next;
  }
  return current;
}

function attributeValues(html) {
  const values = [];
  const re = /[\w:-]+\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let match;
  while ((match = re.exec(html))) values.push(match[1] ?? match[2] ?? "");
  return values;
}

/**
 * Drop only "Licensed partners execute every payment." when it starts a sentence.
 * Tags are removed after that, so a following element does not glue onto the period,
 * and a tag or entity hiding "licensed" is still visible to the scan.
 */
function stripApprovedLicensed(text) {
  const decoded = decodeEntities(text);
  const withoutApproved = decoded
    .replace(/(^|\.\s+)Licensed partners execute every payment\.(?![A-Za-z])/g, "$1")
    .split("exact program terms set with licensed partners")
    .join("")
    .split("The owner's own account; licensed partners execute every payment")
    .join("")
    .split("Licensed financial partners handle settlement.")
    .join("");
  return withoutApproved.replace(/<[^>]*>/g, "");
}

function licensedViolation(sample) {
  const text = stripApprovedLicensed(sample);
  const inText = /licensed/i.exec(text);
  if (inText) return `licensed: ${snippet(text, inText.index)}`;
  for (const value of attributeValues(sample)) {
    const stripped = stripApprovedLicensed(value);
    const inAttr = /licensed/i.exec(stripped);
    if (inAttr) return `licensed attribute: ${snippet(stripped, inAttr.index)}`;
  }
  return null;
}

function licensedRemains(sample) {
  return licensedViolation(sample) != null;
}

function assertLicensedAllowlist() {
  if (licensedRemains(CUSTODY_LINE)) {
    fail("licensed allow blocked the approved line 6 text");
  }
  if (licensedRemains(`<meta name="description" content="${CUSTODY_LINE}">`)) {
    fail("licensed allow blocked line 6 inside a meta description");
  }
  if (licensedRemains(MARKETING_SETTLEMENT)) {
    fail("licensed allow blocked the marketing settlement line");
  }
  if (licensedRemains(NON_BANK_DISCLOSURE)) {
    fail("licensed allow blocked the non-bank disclosure");
  }
  const blocked = [
    "MPE is Licensed partners execute",
    "unLicensed partners execute",
    "self-Licensed partners execute",
    "MPE is not Licensed partners execute",
    "Licensed partners execute and MPE is licensed",
    "MPE is licensed",
    "MPE is a licensed bank",
    "licen&#115;ed",
    "licen<span>sed",
    '<img alt="MPE is licensed">',
    '<span title="MPE is licensed">x</span>',
    '<meta name="description" content="MPE is licensed">',
    "licen&amp;#115;ed",
    'alt="licen&amp;#115;ed"',
  ];
  for (const sample of blocked) {
    if (!licensedRemains(sample)) fail(`licensed allow let through: ${sample}`);
  }
}

function thingDescriptions(html) {
  const found = [];
  for (const block of jsonLdBlocks(html)) {
    let data;
    try {
      data = JSON.parse(block);
    } catch {
      continue;
    }
    const nodes = Array.isArray(data) ? data : data["@graph"] ? data["@graph"] : [data];
    for (const node of nodes) {
      if (node && node["@type"] === "Thing" && typeof node.description === "string") found.push(node.description);
    }
  }
  return found;
}

function assertMfamThing(urlPath, html) {
  if (urlPath !== "/machines" && urlPath !== "/machines/mfam") return;
  const descriptions = thingDescriptions(html);
  if (descriptions.length !== 1) {
    fail(`${urlPath} has ${descriptions.length} MFAM Thing descriptions`);
    return;
  }
  const description = descriptions[0];
  const lineAt = description.indexOf(MFAM_DEFINITION);
  const droneAt = description.indexOf(DRONE_DEMO);
  if (lineAt < 0) fail(`${urlPath} MFAM schema missing line 2`);
  if (droneAt !== lineAt + MFAM_DEFINITION.length + 1) {
    fail(`${urlPath} MFAM schema charging-pad sentence does not follow line 2`);
  }
  if (!description.includes(PHYSICAL_AI)) fail(`${urlPath} MFAM schema missing the physical-AI sentence`);
  if (!description.includes("U.S. Patent Application No. 64/096,334, assigned to MPE Solutions, Inc.")) {
    fail(`${urlPath} MFAM schema missing the patent line`);
  }
  const jetsonAt = description.indexOf(JETSON_LINE);
  if (jetsonAt < 0 || description.indexOf(JETSON_NEXT) !== jetsonAt + JETSON_LINE.length + 1) {
    fail(`${urlPath} MFAM schema Jetson next sentence does not follow the Jetson line`);
  }
  if (description.split(CUSTODY_LINE).length - 1 !== 1) {
    fail(`${urlPath} MFAM schema must contain the custody line once`);
  }
  if (description.split("It works on a drone today").length - 1 !== 1) {
    fail(`${urlPath} MFAM schema repeats "It works on a drone today"`);
  }
  if (description.includes("A machine can pay for what it uses, only within the owner's signed rules, from the owner's own account.")) {
    fail(`${urlPath} MFAM schema still has the old pay sentence beside line 2`);
  }
  if (/isaac/i.test(description)) fail(`${urlPath} MFAM schema names Isaac`);
}

function assertStatusJetsonSchema(urlPath, html) {
  if (urlPath !== "/machines/mfam/status") return;
  let description = "";
  for (const block of jsonLdBlocks(html)) {
    try {
      const data = JSON.parse(block);
      if (data && data["@type"] === "WebPage" && typeof data.description === "string") description = data.description;
    } catch {
      // checkPage already reports JSON that does not parse
    }
  }
  const jetsonAt = description.indexOf(JETSON_LINE);
  if (!description || jetsonAt < 0 || description.indexOf(JETSON_NEXT) !== jetsonAt + JETSON_LINE.length + 1) {
    fail(`${urlPath} JSON-LD Jetson next sentence does not follow the Jetson line`);
  }
  if (/isaac/i.test(description)) fail(`${urlPath} status JSON-LD names Isaac`);
}

const DRONE_TODAY = "It works on a drone today";

function phraseCount(text) {
  return text.split(DRONE_TODAY).length - 1;
}

/** Visible body only. JSON-LD and other scripts are excluded. A FAQ answer is its own block, so it does not count toward the page limit. */
function assertDroneTodayOnce(urlPath, html) {
  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i);
  let body = bodyMatch ? bodyMatch[1] : html;
  body = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const faq = body.match(/<section\b[^>]*\bhpFaq\b[^>]*>[\s\S]*?<\/section>/i);
  if (faq) {
    const answers = [...faq[0].matchAll(/<p>([\s\S]*?)<\/p>/gi)].map((match) => decodeAttr(match[1]));
    for (const answer of answers) {
      const count = phraseCount(answer);
      if (count > 1) fail(`${urlPath} FAQ block says "${DRONE_TODAY}" ${count} times`);
    }
    body = body.replace(faq[0], "");
  }
  const count = phraseCount(decodeAttr(body));
  const allowed = urlPath === "/machines/ships-and-satellites" ? 2 : 1;
  if (count > allowed) fail(`${urlPath} says "${DRONE_TODAY}" ${count} times outside JSON-LD and the FAQ`);
}

function hasMembershipLink(html) {
  const anchors = html.match(/<a\b[^>]*>[\s\S]*?<\/a>/gi) ?? [];
  return anchors.some((tag) => {
    if (attr(tag, "href") !== MEMBERSHIP_URL) return false;
    const text = decodeAttr(tag.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
    return text === MEMBERSHIP_SENTENCE;
  });
}

function publicNvidiaAssets() {
  const hits = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = path.join(dir, name);
      if (/nvidia/i.test(name)) hits.push(path.relative(root, full));
      if (statSync(full).isDirectory()) walk(full);
    }
  };
  walk(path.join(root, "public"));
  return hits;
}

function checkHeaders(label, response) {
  const hsts = headerValue(response.headers, "strict-transport-security");
  const csp = headerValue(response.headers, "content-security-policy");
  const checks = [
    [hsts.includes("max-age=63072000"), `${label} missing HSTS max-age=63072000`],
    [!/includeSubDomains/i.test(hsts), `${label} HSTS includes includeSubDomains`],
    [!/preload/i.test(hsts), `${label} HSTS includes preload`],
    [/frame-ancestors 'none'/.test(csp), `${label} CSP missing frame-ancestors 'none'`],
    [headerValue(response.headers, "x-frame-options") === "DENY", `${label} missing X-Frame-Options DENY`],
    [headerValue(response.headers, "x-content-type-options") === "nosniff", `${label} missing nosniff`],
    [
      headerValue(response.headers, "referrer-policy") === "strict-origin-when-cross-origin",
      `${label} missing referrer-policy`,
    ],
    [
      headerValue(response.headers, "permissions-policy").includes("camera=()"),
      `${label} missing permissions-policy`,
    ],
  ];
  for (const [ok, message] of checks) {
    if (!ok) fail(message);
  }
}

async function waitForServer() {
  const started = Date.now();
  while (Date.now() - started < 40000) {
    if (server.exitCode != null) {
      throw new Error(`next start exited ${server.exitCode}: ${serverLog.slice(-800)}`);
    }
    if (/Ready|Local:/i.test(serverLog)) {
      try {
        const response = await get("/");
        if (response.status === 200) return;
      } catch {
        // server still booting
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  throw new Error(`next start did not become ready: ${serverLog.slice(-800)}`);
}

if (!existsSync(path.join(root, ".next", "BUILD_ID"))) {
  console.error("Missing production build. Run npm run build first.");
  process.exit(1);
}

for (const asset of publicNvidiaAssets()) {
  fail(`NVIDIA asset in public/: ${asset}`);
}

assertLicensedAllowlist();

const policyCode = await runHostPolicy();
if (policyCode !== 0) fail("host policy checks failed");

const server = spawn("npx", ["next", "start", "-H", "127.0.0.1", "-p", String(PORT)], {
  cwd: root,
  stdio: ["ignore", "pipe", "pipe"],
  env: {
    ...process.env,
    MPE_HOST_REDIRECT: "",
    MPE_HOST_REDIRECT_PERMANENT: "",
    VERCEL_ENV: "",
  },
});
let serverLog = "";
server.stdout.on("data", (chunk) => {
  serverLog += chunk.toString();
});
server.stderr.on("data", (chunk) => {
  serverLog += chunk.toString();
});

function stopServer() {
  if (server.exitCode == null && !server.killed) server.kill("SIGTERM");
}

function finish(code) {
  stopServer();
  setTimeout(() => {
    if (server.exitCode == null) server.kill("SIGKILL");
    process.exit(code);
  }, 300);
}

try {
  await waitForServer();

  const seenTitles = new Map();
  const seenDescriptions = new Map();
  for (const urlPath of PATHS) {
    const response = await get(urlPath);
    if (response.status !== 200) fail(`${urlPath} status ${response.status}`);
    checkHeaders(urlPath, response);
    const { title, description } = checkPage(urlPath, response.body);
    if (seenTitles.has(title)) fail(`duplicate title ${title} on ${urlPath} and ${seenTitles.get(title)}`);
    else seenTitles.set(title, urlPath);
    if (seenDescriptions.has(description)) {
      fail(`duplicate description on ${urlPath} and ${seenDescriptions.get(description)}`);
    } else seenDescriptions.set(description, urlPath);

    const variedPath = `${urlPath}${urlPath.includes("?") ? "&" : "?"}x=<script>`;
    const varied = await get(variedPath);
    if (varied.status !== 200) fail(`${variedPath} status ${varied.status}`);
    if (varied.body !== response.body) {
      const index = [...varied.body].findIndex((char, i) => char !== response.body[i]);
      fail(
        `${urlPath} HTML changes when a query string is added near index ${index}: ${snippet(varied.body, Math.max(0, index))}`,
      );
    }
  }

  const missing = await get("/this-page-is-missing-seo-check");
  if (missing.status !== 404) fail(`missing page status ${missing.status}`);
  const robots = metaBy(missing.body, "name", "robots");
  if (robots.length !== 1) {
    fail(`404 has ${robots.length} robots metas: ${robots.map((tag) => attr(tag, "content")).join(" | ")}`);
  }
  const canonicals = [...missing.body.matchAll(/<link\b[^>]*>/gi)].filter(
    (match) => (attr(match[0], "rel") ?? "").toLowerCase() === "canonical",
  );
  if (canonicals.length !== 0) fail(`404 has ${canonicals.length} canonical link(s)`);

  const sitemap = await get("/sitemap.xml");
  const locs = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expectedLocs = [...PATHS.map(expectedUrl), `${ORIGIN}/llms.txt`];
  if (locs.join("\n") !== expectedLocs.join("\n")) {
    fail(`sitemap locs differ:\n${locs.join("\n")}`);
  }
  const sitemapEntries = [...sitemap.body.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  for (const [path, lastmod] of Object.entries(SITEMAP_LASTMOD_REQUIRED)) {
    const loc = expectedUrl(path);
    const entry = sitemapEntries.find((block) => block.includes(`<loc>${loc}</loc>`));
    if (!entry) fail(`sitemap missing ${path}`);
    else if (!entry.includes(`<lastmod>${lastmod}</lastmod>`)) {
      fail(`sitemap lastmod for ${path} is not ${lastmod}`);
    }
  }
  const robotsTxt = await get("/robots.txt");
  if (!robotsTxt.body.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) {
    fail("robots.txt Sitemap line is not the apex");
  }

  const llms = await get("/llms.txt");
  if (llms.status !== 200) fail(`llms.txt status ${llms.status}`);
  const llmsType = headerValue(llms.headers, "content-type");
  if (!llmsType.includes("text/plain")) fail(`llms.txt content-type ${llmsType}`);
  if (!llms.body.includes("https://modernpayengine.com")) fail("llms.txt missing canonical origin");
  if (!llms.body.includes("Patent pending, working today.")) fail("llms.txt missing MFAM status line");
  if (!llms.body.includes(MARKETING_SETTLEMENT)) fail("llms.txt missing the marketing settlement line");
  if (!llms.body.includes(SITE_OPENING)) fail("llms.txt missing the canonical opening");
  if (!llms.body.includes("with no custom hardware to manufacture or add")) {
    fail("llms.txt missing the software-first no-custom-hardware line");
  }
  const llmsRequired = [
    "MPE is an NVIDIA Inception member. https://www.nvidia.com/en-us/startups/",
    `${MFAM_DEFINITION} The drone pays a charging pad when it lands, and the pad powers on only after a valid signed payment.`,
    `${JETSON_LINE} ${JETSON_NEXT}`,
    MARKETING_SETTLEMENT,
    "Machines never receive account or routing numbers.",
    "U.S. Patent Application No. 64/096,334, assigned to MPE Solutions, Inc.",
    SITE_TAGLINE,
  ];
  for (const line of llmsRequired) {
    if (!llms.body.includes(line)) fail(`llms.txt missing ${line}`);
  }
  const machineBlock = "MPE builds payments for physical autonomous machines: machine identity and delegated payment authority.";
  const jetsonAt = llms.body.indexOf(`${JETSON_LINE} ${JETSON_NEXT}`);
  const blockAt = llms.body.indexOf(machineBlock);
  const workerAt = llms.body.indexOf("Worker payout answers:");
  if (!(jetsonAt >= 0 && blockAt > jetsonAt && workerAt > blockAt)) {
    fail("llms.txt machine block is not between the NVIDIA lines and the worker payout lines");
  }
  if (!llms.body.includes(`${ORIGIN}/machines/drone-charging`)) {
    fail("llms.txt missing /machines/drone-charging");
  }
  if (!llms.body.includes(`${ORIGIN}/machines/ev-depot-charging`)) {
    fail("llms.txt missing /machines/ev-depot-charging");
  }
  if (!llms.body.includes(`${ORIGIN}/answers/x402-physical-machine-payments`)) {
    fail("llms.txt missing /answers/x402-physical-machine-payments");
  }
  if (!llms.body.includes(`${ORIGIN}/tools/card-revenue-calculator`)) {
    fail("llms.txt missing /tools/card-revenue-calculator");
  }
  if (!llms.body.includes(`${ORIGIN}/solutions/platforms/aggregate-hauling`)) {
    fail("llms.txt missing /solutions/platforms/aggregate-hauling");
  }
  if (!llms.body.includes(`${ORIGIN}/solutions/platforms/construction-crews`)) {
    fail("llms.txt missing /solutions/platforms/construction-crews");
  }
  if (!llms.body.includes("Auto-transport dispatch platforms: https://modernpayengine.com/solutions/platforms/auto-transport")) {
    fail("llms.txt missing /solutions/platforms/auto-transport");
  }
  if (!llms.body.includes("Branded payroll card and wallet for platforms: https://modernpayengine.com/solutions/platforms/payroll-cards")) {
    fail("llms.txt missing /solutions/platforms/payroll-cards");
  }
  if (!llms.body.includes("Site operators paid by visiting drones and robots: https://modernpayengine.com/machines/site-operators")) {
    fail("llms.txt missing /machines/site-operators");
  }
  const llmsDroneToday = phraseCount(llms.body);
  if (llmsDroneToday !== 1) fail(`llms.txt says "${DRONE_TODAY}" ${llmsDroneToday} times`);
  if (llms.body.split(MFAM_DEFINITION).length - 1 !== 1) fail("llms.txt does not contain line 2 once");
  if (llms.body.split("Patent pending, working today.").length - 1 !== 1) {
    fail("llms.txt repeats the status line");
  }
  if (llms.body.split("MFAM is designed for ships, trucks, drones and satellites.").length - 1 !== 1) {
    fail("llms.txt repeats the designed-for line");
  }
  if (llms.body.split(`${JETSON_LINE} ${JETSON_NEXT}`).length - 1 !== 1) {
    fail("llms.txt does not contain the Jetson honesty line once");
  }
  if (llms.body.split(MARKETING_SETTLEMENT).length - 1 !== 1) fail("llms.txt does not contain the settlement line once");
  if (llms.body.includes("MFAM is designed to let ships, satellites and trucks pay within the owner's rules.")) {
    fail("llms.txt still repeats the designed-for line as a second sentence");
  }
  for (const urlPath of PATHS.filter((path) => path.startsWith("/answers"))) {
    if (!llms.body.includes(`${ORIGIN}${urlPath}`)) fail(`llms.txt missing ${urlPath}`);
  }
  const llmsVisible = llms.body.replace(/modernpayengine\.com/gi, "");
  const llmsBanned = [
    [/\bprototype\b/i, "prototype"],
    [/J\.?\s*P\.?\s*Morgan|JPMorgan|JP Morgan/i, "JPMorgan"],
    [/payengine/i, "PayEngine"],
    [/modernpay/i, "ModernPay"],
    [/\bMPE Inc\b/i, "MPE Inc"],
    [/\bMPE Services\b/i, "MPE Services"],
    [/\u2014/, "em dash"],
    [/\u2013/, "en dash"],
    [/highnote/i, "Highnote"],
    [/licensed/i, "licensed"],
    [/\bregulated\b/i, "regulated"],
    [/certified/i, "certified"],
    [/mpesolutions\.ai/i, "alias host"],
    [/\bpowered by\b/i, "powered by"],
    [/\bbacked by\b/i, "backed by"],
    [/\bpartnered with\b/i, "partnered with"],
    [/\bendorsed\b/i, "endorsed"],
    [/\bruns on nvidia\b/i, "runs on NVIDIA"],
    [/nvidia[^"'\s<>]*\.(?:png|svg|jpe?g|webp|gif|ico)/i, "NVIDIA image"],
    [/\bIsaac\b/i, "Isaac"],
    [/\bin production\b/i, "in production"],
    [/quantum-proof/i, "quantum-proof"],
    [/quantum-safe/i, "quantum-safe"],
    [/\bpatented\b/i, "patented"],
    [/\bsettle\b/i, "settle"],
    [/\bsettles\b/i, "settles"],
    [/\bfastest\b/i, "fastest"],
    [/best rail/i, "best rail"],
    [/best price/i, "best price"],
    [/coming soon/i, "coming soon"],
    [/\bsandbox\b/i, "sandbox"],
    [/has flown/i, "has flown"],
    [/Request access/i, "Request access"],
    [/no new licenses\./i, "No new licenses."],
  ];
  for (const [pattern, name] of llmsBanned) {
    if (name === "licensed") {
      if (licensedRemains(llmsVisible)) fail("llms.txt contains licensed");
      continue;
    }
    if (pattern.test(llmsVisible)) fail(`llms.txt contains ${name}`);
  }
  checkHeaders("llms.txt", llms);

  const key = await get(`/${INDEXNOW_KEY}.txt`);
  if (key.status !== 200) fail(`IndexNow key status ${key.status}`);
  if (key.body.trim() !== INDEXNOW_KEY) fail("IndexNow key file body does not match the key");
  const keyType = headerValue(key.headers, "content-type");
  if (!keyType.includes("text/plain")) fail(`IndexNow key content-type ${keyType}`);

  const aliases = [
    ["/about", "/company", ""],
    ["/about?from=old", "/company", "?from=old"],
    ["/about/team", "/company", ""],
    ["/resources/execution-infrastructure", "/developers", ""],
    ["/resources/retired-guide", "/platform", ""],
    ["/solutions/workforce", "/solutions/platforms", ""],
    ["/workforce", "/solutions/platforms", ""],
    ["/send", "/platform", ""],
    ["/faq", "/answers", ""],
    ["/solutions/balance", "/", ""],
    ["/future-commerce", "/", ""],
    ["/press", "/", ""],
    ["/About", "/company", ""],
    ["/About?from=old", "/company", "?from=old"],
    ["/About/", "/company", ""],
    ["/ABOUT/team", "/company", ""],
    ["/Resources/Retired-Guide", "/platform", ""],
    ["/SOLUTIONS/WORKFORCE", "/solutions/platforms", ""],
    ["/WORKFORCE", "/solutions/platforms", ""],
    ["/SEND", "/platform", ""],
    ["/FAQ", "/answers", ""],
    ["/FUTURE-COMMERCE", "/", ""],
  ];
  for (const [from, pathname, search] of aliases) {
    const legacy = await get(from);
    if (legacy.status !== 301) fail(`${from} status ${legacy.status}`);
    const location = headerValue(legacy.headers, "location");
    assertApexRedirect(`${from} redirect`, location, pathname, search);
    if (String(location).includes("evil.example")) fail(`${from} location used a foreign host`);
    checkHeaders(`${from} redirect`, legacy);
  }

  const spoofedAlias = await requestPath("/About?from=old", { host: "evil.example" });
  if (spoofedAlias.status !== 301) fail(`/About with a foreign Host status ${spoofedAlias.status}`);
  const spoofedAliasLocation = headerValue(spoofedAlias.headers, "location");
  assertApexRedirect("/About with a foreign Host", spoofedAliasLocation, "/company", "?from=old");
  if (spoofedAliasLocation.includes("evil.example")) fail("/About with a foreign Host left the site");
  checkHeaders("/About with a foreign Host", spoofedAlias);

  const trailing = [
    ["/company/", "/company", ""],
    ["/company/?from=old", "/company", "?from=old"],
    ["/solutions/platforms/?q=1", "/solutions/platforms", "?q=1"],
    ["/Company/", "/Company", ""],
  ];
  for (const [from, pathname, search] of trailing) {
    const response = await get(from);
    if (response.status !== 308) fail(`${from} status ${response.status}`);
    const location = headerValue(response.headers, "location");
    assertStaysOnThisHost(`${from} redirect`, location, pathname, search);
    checkHeaders(`${from} redirect`, response);
  }

  const spoofedSlash = await requestPath("/company/?from=old", { host: "evil.example" });
  if (spoofedSlash.status !== 308) fail(`/company/ with a foreign Host status ${spoofedSlash.status}`);
  const spoofedSlashLocation = headerValue(spoofedSlash.headers, "location");
  assertStaysOnThisHost("/company/ with a foreign Host", spoofedSlashLocation, "/company", "?from=old");
  if (spoofedSlashLocation.includes("evil.example")) fail("/company/ with a foreign Host left the site");
  checkHeaders("/company/ with a foreign Host", spoofedSlash);

  const attacks = [
    "//evil.example/phish",
    "/\\evil.example",
    "/%2f%2fevil.example",
    "/%2F%2Fevil.example/",
    "/%5c%5cevil.example",
    "/%5C%5Cevil.example/",
    "/%252f%252fevil.example",
    "/%255c%255cevil.example/",
    "/%2f%5cevil.example/a",
  ];
  for (const attack of attacks) {
    try {
      const response = await requestPath(attack, { host: "evil.example" });
      const location = headerValue(response.headers, "location");
      if (!locationStaysOnSite(location)) {
        fail(`${attack} location left the site: ${location || "(none)"} status ${response.status}`);
      }
    } catch (error) {
      fail(`${attack} request failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  for (const communityPath of ["/community", "/community/index.html"]) {
    const community = await get(communityPath);
    if (community.status !== 404) fail(`${communityPath} status ${community.status}`);
    checkHeaders(communityPath, community);
    const communityCsp = headerValue(community.headers, "content-security-policy");
    if (!communityCsp.includes("connect-src 'self'")) fail(`${communityPath} CSP missing connect-src 'self'`);
    if (/supabase/i.test(communityCsp)) fail(`${communityPath} CSP still names a removed connect source`);
    if (!community.body.includes("This page is not here")) fail(`${communityPath} is not the site 404`);
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
  if (serverLog) console.error(serverLog.slice(-2000));
}

if (failures.length > 0) {
  console.error(`\n${failures.length} check(s) failed:`);
  for (const message of failures) console.error(`- ${message}`);
  finish(1);
} else {
  console.log("SEO checks passed");
  finish(0);
}
