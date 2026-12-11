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

const needs = [
  "Machine identity. The machine has its own identity, and the signing key is designed to be held on a chip and never leave it. A software key can be copied or moved. A key held in a chip is designed not to be.",
  "Delegated payment authority. The owner signs the rules: a per-payment limit, a total limit, an offline budget, and which payees and categories the machine may pay.",
  "A check on every payment. Each payment is checked against the owner's rules before it is signed. Anything over the limit, from a fake charging pad, or sent to the wrong account is refused and never signed.",
  "A record. Each step is kept in a signed, tamper-evident log the owner can review.",
  "Payment from the owner's own account. The machine never receives account or routing numbers.",
] as const;

const faq = [
  {
    question: "How are payments for physical autonomous machines different from AI agent payments?",
    answer:
      "AI agent payments are about software buying software, inside accounts a person already controls. Payments for physical autonomous machines add a machine that acts in the real world, may be offline, and must prove it is the exact machine its owner authorized. MFAM is designed to give a machine its own hardware identity and the authority to pay within its owner's rules.",
  },
  {
    question: "Why does a drone or robot need its own identity to pay?",
    answer:
      "A software key or credential can be copied or moved, so it does not prove which machine is asking. MFAM is designed to keep the machine's identity and signing key on a chip so they never leave the hardware. A charger can then check that the request comes from that exact machine, not a copy.",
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
      dateModified: "2026-12-11",
      about: [
        { "@type": "Thing", "name": "Payments for physical autonomous machines" },
        { "@type": "Thing", "name": "Machine identity and delegated payment authority" },
        { "@type": "Thing", "name": "MFAM, the Machine Financial Authority Module" },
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
] as const;

export default function PhysicalMachinePaymentsPage() {
  return (
    <main className="sitePage">
      <JsonLd data={articleSchema} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <div className="ebTag">ANSWERS</div>
          <h1>How are payments for physical autonomous machines different from AI agent payments?</h1>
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
            <h2 className="homeSectionTitle">What a physical machine needs before it can pay</h2>
            <ol className="stepList">
              {needs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Why a software-only tool does not cover this</h2>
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
              MFAM is designed for ships, trucks, drones and satellites. It works on a drone today. MFAM has flown on a drone that pays a charging pad when it lands, and the pad powers on only after a valid signed payment.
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
