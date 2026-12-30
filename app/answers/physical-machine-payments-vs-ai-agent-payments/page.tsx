import Link from "next/link";
import Nav from "@/components/Nav";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import RequestAccess from "@/components/RequestAccess";
import { faqPageSchema, type FaqEntry } from "@/content/faq";
import { CANONICAL_ORIGIN, pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/pageMeta";

const path = "/answers/physical-machine-payments-vs-ai-agent-payments";
const pageUrl = `${CANONICAL_ORIGIN}${path}`;

export const metadata = pageMeta(path);

const liftableAnswer =
  "Physical machine payment authorization is the decision that a specific machine may pay a specific amount to a specific payee, within limits its owner set in advance. MFAM, the Machine Financial Authority Module by Modern Pay Engine (MPE), is designed to make that decision on the machine and to pay from the owner's existing account, so the machine does not need a pre-funded crypto wallet.";

const intro =
  "A software AI agent that buys an API call or a subscription works inside accounts and credentials a person already controls. A physical autonomous machine, such as a drone, robot, autonomous vehicle, ship or piece of remote equipment, acts in the real world, often far from its owner and sometimes offline. It needs its own machine identity and payment authority that its owner defines and limits. MFAM, the Machine Financial Authority Module by Modern Pay Engine (MPE), is designed to give a machine both.";

const comparison = [
  {
    aspect: "Where it acts",
    software: "Inside apps, APIs and browsers",
    physical: "At chargers, ports, docks and work sites",
  },
  {
    aspect: "What it pays for",
    software: "Software, data, API calls, subscriptions",
    physical: "Power, access, port fees, ground station time, services used on site",
  },
  {
    aspect: "What can go wrong",
    software: "A credential is misused or a purchase is wrong",
    physical:
      "A copied identity, a fake charging pad, a payment sent to the wrong account, a machine out of contact with its owner",
  },
  {
    aspect: "Connection",
    software: "Usually online",
    physical: "May be offline for stretches",
  },
  {
    aspect: "What the other side must confirm",
    software: "That a valid credential was presented",
    physical: "That this exact machine is asking, and that its owner allows the payment",
  },
  {
    aspect: "Who sets the limits",
    software: "Often the issuer of the credential, or the agent's own software",
    physical: "The owner, in signed rules",
  },
] as const;

const layerComparison = [
  {
    layer: "x402 (open standard)",
    designed: "Adds per-request payment to HTTP: the server quotes a price, the client pays and retries with proof of payment, and a facilitator can verify and settle",
    identifies: "The paying client or its wallet",
    limits: "In the client or agent software, or the account it spends from",
    money: "Commonly stablecoins such as USDC",
    fit: "Software agents and services paying per API call or per resource",
  },
  {
    layer: "MPP, Machine Payments Protocol (open protocol co-authored by Stripe and Tempo)",
    designed: "Lets agents pay for APIs and services over HTTP 402 without a checkout screen, and returns a receipt",
    identifies: "The paying agent",
    limits: "In the agent's software or payment method",
    money: "Cards or stablecoins, per Stripe's documentation",
    fit: "Agents paying for APIs and digital services",
  },
  {
    layer: "Mastercard Agent Pay for Machines (public network program, announced June 2026)",
    designed: "Designed to permission, orchestrate and settle high-frequency, low-value payments by agents and machines across the Mastercard network, with credentialing and spending controls",
    identifies: "Credentialed agents and participants",
    limits: "Authorization rules and spending limits set by organizations, enforced programmatically",
    money: "Multiple payment types, from cards to stablecoins",
    fit: "Network-level settlement for agent and machine transactions",
  },
  {
    layer: "MFAM, Machine Financial Authority Module (Modern Pay Engine)",
    designed: "Designed to give each physical machine its own identity and to sign a payment when it fits the owner's signed rules, with no custom hardware to add",
    identifies: "The exact physical machine, using existing site software, or existing onboard secure hardware where present",
    limits: "The owner, in signed rules on the machine",
    money: "The owner's existing account. Licensed partners execute every payment. MPE never takes custody of the money.",
    fit: "Physical machines such as drones, robots, vehicles, ships and satellites that pay at chargers, pads, ports and sites",
  },
] as const;

const layerNote =
  "Descriptions of x402, MPP and Mastercard Agent Pay for Machines summarize their public documentation and announcements as of December 2026. Modern Pay Engine is not affiliated with, endorsed by, or partnered with the organizations behind them. MFAM is designed to sit beside payment protocols and networks as the identity and authority layer on the machine, not to replace them.";

const needs = [
  "Machine identity. An unprotected software key can be copied or moved. MFAM is designed so the owner's signed spending limits are verified independently by MPE through existing operations and back-office software, or bound to existing onboard secure hardware where present, with no custom hardware to add.",
  "Delegated payment authority. The owner signs the rules: a per-payment limit, a total limit, an offline budget, and which payees and categories the machine may pay.",
  "A check on every payment. Each payment is checked against the owner's rules before it is signed. Anything over the limit, from a fake charging pad, or sent to the wrong account is refused and never signed.",
  "A record. Each step is kept in a signed, tamper-evident log the owner can review.",
  "Payment from the owner's own account. The machine never receives account or routing numbers.",
] as const;

const faq = [
  {
    question: "How are payments for physical autonomous machines different from AI agent payments?",
    answer:
      "AI agent payments are about software buying software, inside accounts a person already controls. Payments for physical autonomous machines add a machine that acts in the real world, may be offline, and must prove it is the exact machine its owner authorized. MFAM is designed to give a machine its own identity and the authority to pay within its owner's rules, with no custom hardware to add.",
  },
  {
    question: "Why does a drone or robot need its own identity to pay?",
    answer:
      "A software key or credential can be copied or moved, so it does not prove which machine is asking. MFAM is designed to keep the machine's identity and signing key with that exact machine through existing site and back-office software, or on existing onboard secure hardware where present, with no custom hardware to add. A charger can then check that the request comes from that exact machine, not a copy.",
  },
  {
    question: "How does an owner limit what an autonomous machine can spend?",
    answer:
      "The owner signs the rules: a per-payment limit, a total limit, an offline budget, and which payees and categories the machine may pay. MFAM is designed to initiate and sign only the payments that fit those rules.",
  },
  {
    question: "Does a person have to approve every machine payment?",
    answer:
      "No. No person has to approve each payment. The owner sets the rules in advance, and MFAM is designed to check each payment against them and refuse anything that does not fit.",
  },
  {
    question: "Does MPE hold the money or move it?",
    answer:
      "No. Payment is designed to come from the owner's own account. Licensed partners execute every payment. MPE provides orchestration and control software and never takes custody of the money.",
  },
  {
    question: "How can an autonomous machine pay from its owner's existing account without a pre-funded crypto wallet?",
    answer:
      "The owner signs rules for the machine in advance. MFAM is designed to check each payment against those rules on the machine and to sign it when it fits. Payment is designed to come from the owner's own account. Licensed partners execute every payment. MPE never takes custody of the money.",
  },
  {
    question: "What is physical machine payment authorization?",
    answer:
      "It is the decision that a specific machine may pay a specific amount to a specific payee within limits its owner set. For physical machines, that decision depends on knowing which machine is asking and what its owner allows.",
  },
  {
    question: "Does MFAM replace x402 or the Machine Payments Protocol?",
    answer:
      "No. x402 and MPP define how a payment request and proof travel between a client and a service. MFAM is designed to handle a different layer: the machine's identity and the owner's spending authority, using existing site and back-office software, or existing onboard secure hardware where present, with no custom hardware to add. They can work together.",
  },
  {
    question: "Can a machine pay from its owner's existing account instead of a balance held for the machine?",
    answer:
      "Yes, that is the model MFAM is designed for. Payment is designed to come from the owner's own account, so the owner does not have to fund and watch a separate balance for each machine. Licensed partners execute every payment. MPE never takes custody of the money.",
  },
] as const satisfies readonly FaqEntry[];

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: "How are payments for physical autonomous machines different from AI agent payments?",
      description: pageSeo[path].description,
      mainEntityOfPage: pageUrl,
      author: { "@id": `${CANONICAL_ORIGIN}/#org` },
      publisher: { "@id": `${CANONICAL_ORIGIN}/#org` },
      datePublished: "2026-12-11",
      dateModified: "2026-12-30",
      about: [
        { "@type": "Thing", "name": "Payments for physical autonomous machines" },
        { "@type": "Thing", "name": "Machine identity and delegated payment authority" },
        { "@type": "Thing", "name": "MFAM, the Machine Financial Authority Module" },
        { "@type": "Thing", "name": "Physical machine payment authorization" },
        { "@type": "Thing", "name": "Machine payments from the owner's existing account" },
      ],
      mentions: [
        { "@type": "Thing", "name": "x402", url: "https://www.x402.org" },
        { "@type": "Thing", "name": "Machine Payments Protocol", url: "https://mpp.dev" },
      ],
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqPageSchema(faq).mainEntity,
    },
  ],
};

const related = [
  { href: "/machines/mfam", label: "What is MFAM?" },
  { href: "/machines/mfam/status", label: "MFAM status" },
  { href: "/machines/hardware-identity", label: "Hardware identity for machine payments" },
  { href: "/machines/charging", label: "How can an EV, robot or drone pay for charging?" },
  { href: "/machines/drone-charging", label: "How a drone pays for charging without a person approving it" },
  { href: "/answers/x402-physical-machine-payments", label: "x402 and physical machine payments at the edge" },
  { href: "/machines/ev-depot-charging", label: "How can an EV fleet pay for charging at a shared depot?" },
  { href: "/machines/site-operators", label: "How can a charging pad, dock or pickup point get paid by visiting drones and robots?" },
  { href: "/machines/payments", label: "What is a machine payments platform?" },
] as const;

export default function PhysicalMachinePaymentsPage() {
  return (
    <main className="sitePage">
      <JsonLd data={articleSchema} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <div className="ebTag">Answers</div>
          <h1>How are payments for physical autonomous machines different from AI agent payments?</h1>
          <p className="ebSub">{liftableAnswer}</p>
          <p className="ebSub">{intro}</p>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <div className="sectionBlock">
            <h2 className="homeSectionTitle" id="two-problems">
              Two different problems
            </h2>
            <div className="approachTableWrap">
              <table className="approachTable compareTable" aria-labelledby="two-problems">
                <thead>
                  <tr>
                    <th scope="col"> </th>
                    <th scope="col">Software AI agent payments</th>
                    <th scope="col">Payments for physical autonomous machines</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.aspect}>
                      <th scope="row">{row.aspect}</th>
                      <td data-label="Software AI agent payments">{row.software}</td>
                      <td data-label="Payments for physical autonomous machines">{row.physical}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">How can a machine pay from its owner&apos;s existing account?</h2>
            <p className="p">
              A machine can pay from its owner&apos;s existing account when three things are settled before any money moves: which machine is asking, what its owner allows it to pay for, and who executes the payment. MFAM is designed to answer the opening two on the machine. The owner signs the rules, such as a per-payment limit, a total limit, an offline budget, and which payees and categories the machine may pay. MFAM is designed to sign a payment when it fits those rules and to refuse it when it does not. Payment is designed to come from the owner&apos;s own account. Licensed partners execute every payment. MPE never takes custody of the money. The machine never receives account or routing numbers.
            </p>
            <p className="p">
              This differs from models where an agent or device is given its own pre-funded balance or crypto wallet to spend from. Those models work well for software purchases, and they add a balance that someone has to fund, watch and reconcile for every machine. Paying from the owner&apos;s existing account keeps the money where the owner already keeps it.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle" id="layer-compare">
              Which layer does each approach handle?
            </h2>
            <p className="p">
              Machine payments have layers. A protocol can define how a payment request and proof travel. A network program can define how participants are credentialed and how settlement happens. An identity and authority layer decides whether this machine may spend, and within which limits. These layers can work together.
            </p>
            <div className="approachTableWrap layerCompareWrap">
              <table className="approachTable compareTable layerCompare" aria-labelledby="layer-compare">
                <thead>
                  <tr>
                    <th scope="col">Layer</th>
                    <th scope="col">What it is designed to do</th>
                    <th scope="col">Who or what it identifies</th>
                    <th scope="col">Where spending limits are set</th>
                    <th scope="col">Where the money comes from</th>
                    <th scope="col">Best fit</th>
                  </tr>
                </thead>
                <tbody>
                  {layerComparison.map((row) => (
                    <tr key={row.layer}>
                      <th scope="row">{row.layer}</th>
                      <td data-label="What it is designed to do">{row.designed}</td>
                      <td data-label="Who or what it identifies">{row.identifies}</td>
                      <td data-label="Where spending limits are set">{row.limits}</td>
                      <td data-label="Where the money comes from">{row.money}</td>
                      <td data-label="Best fit">{row.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="p">{layerNote}</p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">What a physical machine needs before it can pay</h2>
            <ol className="stepList">
              {needs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Why an agent wallet alone does not cover physical machines</h2>
            <p className="p">
              Tools built for software agents often start from a credential or a card issued to the agent. A credential can be copied or shared, and it does not say which physical machine is asking or where it is. For a drone at a remote charging pad, the other side needs to know it is that exact machine, acting inside limits its owner set. That is a machine identity and delegated payment authority problem, and it sits beside the payment itself.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">How MFAM is designed to work</h2>
            <p className="p">
              MFAM is a system designed to let machines pay for what they use, only within the owner&apos;s signed rules, from the owner&apos;s own account. MFAM is designed to initiate and sign only the payments that fit the owner&apos;s signed rules. No person has to approve each payment. The owner stays in control.
            </p>
            <p className="p">
              Payment is designed to come from the owner&apos;s own account. Licensed partners execute every payment. MPE never takes custody of the money.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Where MFAM stands</h2>
            <p className="p">Patent pending, working today.</p>
            <p className="p">
              MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.
            </p>
            <p className="p">U.S. Patent Application No. 64/096,334, assigned to MPE Solutions, Inc.</p>
            <p className="p">
              See exactly what works today and what is designed to:{" "}
              <Link className="quietLink" href="/machines/mfam/status">
                MFAM status
              </Link>
              .
            </p>
          </div>

          <p className="p machineBack">
            {related.map((item, index) => (
              <span key={item.href}>
                {index > 0 ? " · " : null}
                <Link className="quietLink" href={item.href}>
                  {item.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      <HomeFaq items={faq} />

      <RequestAccess />
    </main>
  );
}
