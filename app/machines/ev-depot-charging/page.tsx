import Link from "next/link";
import Nav from "@/components/Nav";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import RequestAccess from "@/components/RequestAccess";
import { faqPageSchema, type FaqEntry } from "@/content/faq";
import { CANONICAL_ORIGIN, pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/pageMeta";

const path = "/machines/ev-depot-charging";
const pageUrl = `${CANONICAL_ORIGIN}${path}`;

export const metadata = pageMeta(path);

const liftableAnswer =
  "An autonomous EV fleet can pay for charging at a shared depot without installing hardware on every vehicle or letting the depot approve its own bills. MFAM, the Machine Financial Authority Module by Modern Pay Engine (MPE), is designed to let fleet owners sign their own spending rules once, verify each depot charging session independently, and pay from the owner's own account with no person approving each charge.";

const steps = [
  "The depot connects its charging back-office software to MPE, with nothing installed on the vehicles or chargers.",
  "In an MPE-controlled setup screen, the fleet owner links its funding account, approves vehicles and depots, sets spending caps, and signs its rules once.",
  "When a vehicle arrives at a charger, the depot identifies it (for example through ISO 15118 Plug & Charge credentials or a signed fleet dispatch request matched to the charger session) and states the session price.",
  "MPE independently checks the session against the fleet owner's signed rules: per-session limit, total spend limit, approved depots and vehicles, and price caps.",
  "If the session fits the rules, MPE approves it and signs one shared tamper-evident receipt for both the depot and the fleet. If it does not fit, it is refused.",
  "Payment is designed to come from the fleet owner's own account. Licensed partners execute every payment. MPE never takes custody of the money.",
  "For vehicles, drones, ships, or satellites that need offline or intermittent-link authority, MFAM is also designed to run in machine-side mode directly on the machine's own computer, with owner-signed rules stored locally.",
] as const;

const approaches = [
  {
    approach: "Driver or staff pays with a card or app",
    approves: "A person at the charger",
    identified: "The person's card or app account",
    limits: "Card or app settings",
    settlement: "Per session, to the person's or company's card account",
    fit: "Staffed depots with drivers present",
  },
  {
    approach: "Fleet charging account or RFID tag billed monthly",
    approves: "Set up in advance; sessions billed later",
    identified: "A tag or account linked to the vehicle, which can be moved or shared",
    limits: "Account settings held by the provider",
    settlement: "Monthly invoice to the fleet",
    fit: "Fleets that accept after-the-fact billing and reconciliation",
  },
  {
    approach: "Independent owner-set authority (MFAM)",
    approves: "No person; MPE independently checks the fleet owner's signed rules",
    identified: "ISO 15118 Plug & Charge certificate or signed fleet dispatch request (depot mode), or identity bound to secure hardware the machine already carries (machine mode)",
    limits: "The fleet owner, in signed rules held independently by MPE (depot mode) or stored on the machine (machine mode)",
    settlement: "Designed to be paid per session from the owner's own account. Licensed partners execute every payment.",
    fit: "Autonomous fleets, shared EV depots, yard tractors and robots that charge unattended",
  },
] as const;

const faq = [
  {
    question: "How can an autonomous EV fleet pay for charging at a shared depot?",
    answer:
      "The depot connects its charging back-office software, the fleet owner signs its spending rules once in an MPE-controlled setup screen, and MPE is designed to check each session independently against those rules with nothing installed on the vehicles or chargers. Payment is designed to come from the owner's own account. Licensed partners execute every payment. MPE never takes custody of the money.",
  },
  {
    question: "Can an autonomous yard tractor pay for charging without a driver?",
    answer:
      "MFAM is designed to let an autonomous yard tractor pay for charging within its owner's signed rules, with no person approving each session. Yard tractor and depot charging payments are designed to work through the same independent authorization model.",
  },
  {
    question: "How does a depot know which fleet to charge?",
    answer:
      "In depot mode, the depot identifies arriving vehicles through ISO 15118 Plug & Charge credentials or a signed fleet dispatch request matched to the charger session, without installing new hardware on the vehicle or charger. In machine-side mode, identity is designed to use the secure hardware the machine already carries, with no custom hardware to add. Either way, payment is designed to come from that vehicle owner's own account.",
  },
  {
    question: "Who controls how much a fleet vehicle can spend at a depot?",
    answer:
      "The fleet owner signs its own spending rules, such as a per-session limit, a daily or total limit, approved depots, and maximum price. The depot never sets or approves those limits; MPE is designed to hold and verify the owner's signed rules independently, sign one shared tamper-evident receipt for both parties when a session fits, and refuse it when it does not.",
  },
  {
    question: "Who moves the money for depot charging?",
    answer:
      "Payment is designed to come from the owner's own account. MPE never takes custody of the money. Licensed partners execute every payment.",
  },
] as const satisfies readonly FaqEntry[];

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: "How can an autonomous EV fleet pay for charging at a shared depot?",
      description: pageSeo[path].description,
      mainEntityOfPage: pageUrl,
      author: { "@id": `${CANONICAL_ORIGIN}/#org` },
      publisher: { "@id": `${CANONICAL_ORIGIN}/#org` },
      datePublished: "2026-12-28",
      dateModified: "2026-12-30",
      about: [
        { "@type": "Thing", name: "EV depot charging settlement" },
        { "@type": "Thing", name: "Autonomous fleet charging payments" },
        { "@id": `${CANONICAL_ORIGIN}/machines#mfam` },
      ],
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Machines", item: `${CANONICAL_ORIGIN}/machines` },
        { "@type": "ListItem", position: 3, name: "EV depot charging", item: pageUrl },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqPageSchema(faq).mainEntity,
    },
  ],
};

const related = [
  { href: "/machines/charging", label: "How can an EV, robot or drone pay for charging on its own?" },
  {
    href: "/machines/site-operators",
    label: "How can a charging pad, dock or pickup point get paid by visiting drones and robots?",
  },
  { href: "/machines/drone-charging", label: "How can a drone pay for charging without a person approving it?" },
  {
    href: "/answers/physical-machine-payments-vs-ai-agent-payments",
    label: "Physical machine payments vs AI agent payments",
  },
  { href: "/machines/mfam", label: "What is MFAM?" },
  { href: "/machines/mfam/status", label: "MFAM status" },
] as const;

export default function EvDepotChargingPage() {
  return (
    <main className="sitePage">
      <JsonLd data={articleSchema} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <nav className="calcBreadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true"> &gt; </span>
            <Link href="/machines">Machines</Link>
            <span aria-hidden="true"> &gt; </span>
            <span>EV depot charging</span>
          </nav>
          <div className="ebTag">Machines</div>
          <h1>How can an autonomous EV fleet pay for charging at a shared depot?</h1>
          <p className="ebSub">{liftableAnswer}</p>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Why shared depots need machine payments</h2>
            <p className="p">
              Shared EV fleet depots, autonomous truck yards and robot charging stations serve many vehicles, often from more than one fleet, at all hours. When a vehicle drives itself to a charger, nobody is there to tap a card or approve a session. The depot needs to know which vehicle is charging, which fleet it belongs to, and whether that fleet allows the charge. The fleet owner needs every session checked against its own limits and recorded.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">How a depot charging payment is designed to work</h2>
            <ol className="stepList">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle" id="depot-approaches">
              Settlement approaches for depot charging compared
            </h2>
            <div className="approachTableWrap layerCompareWrap">
              <table className="approachTable compareTable layerCompare" aria-labelledby="depot-approaches">
                <thead>
                  <tr>
                    <th scope="col">Approach</th>
                    <th scope="col">Who approves each session</th>
                    <th scope="col">How the vehicle is identified</th>
                    <th scope="col">Where limits are set</th>
                    <th scope="col">Settlement</th>
                    <th scope="col">Best fit</th>
                  </tr>
                </thead>
                <tbody>
                  {approaches.map((row) => (
                    <tr key={row.approach}>
                      <th scope="row">{row.approach}</th>
                      <td data-label="Who approves each session">{row.approves}</td>
                      <td data-label="How the vehicle is identified">{row.identified}</td>
                      <td data-label="Where limits are set">{row.limits}</td>
                      <td data-label="Settlement">{row.settlement}</td>
                      <td data-label="Best fit">{row.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Yard tractors, robots and unattended fuel or charging</h2>
            <p className="p">
              The same owner-set authority is designed for autonomous yard tractors that move trailers around a site and charge between moves, for robots that dock and charge between tasks, and for unattended charging or fuel sessions where no person is present. MFAM is designed for ships, trucks, drones and satellites. Machine-side MFAM works on a drone today, and depot, fleet and yard tractor deployments are designed to use the same rule-based authorization model.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Where this stands</h2>
            <p className="p">Patent pending, working today. Machine-side MFAM works on a drone today.</p>
            <p className="p">
              MFAM is designed for ships, trucks, drones, satellites and shared depots.
            </p>
            <p className="p">
              Site and depot-side deployments, along with real payment execution from the owner&apos;s own funded account, are next. Licensed partners execute every payment.
            </p>
            <p className="p">U.S. Patent Application No. 64/096,334, assigned to MPE Solutions, Inc.</p>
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

      <RequestAccess
        title="Talk to us."
        lede="Tell us what the machine may pay, and within which limits."
        submitLabel="Talk to us"
      />
    </main>
  );
}
