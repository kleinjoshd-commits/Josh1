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
  "An autonomous EV fleet can pay for charging at a shared depot when each vehicle can prove which machine it is and show that its owner allows the session. MFAM, the Machine Financial Authority Module by Modern Pay Engine (MPE), is designed to check each depot session against the fleet owner's signed rules and to pay from the owner's own account, with no person approving each charge.";

const steps = [
  "The vehicle arrives at a charger in the depot.",
  "The depot states the price for the session.",
  "The vehicle's systems ask to pay.",
  "MFAM is designed to check the request against the fleet owner's signed rules: the per-payment limit, the total limit, the allowed payees and categories, and the offline budget.",
  "If the payment fits, MFAM is designed to sign it. If it does not fit, it is refused.",
  "Payment is designed to come from the fleet owner's own account. Licensed partners execute every payment. MPE never takes custody of the money.",
  "Each session is designed to be kept in one tamper-evident record the fleet owner can review and match to the vehicle.",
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
    approach: "Machine identity and owner-set authority (MFAM)",
    approves: "No person; the owner's signed rules decide",
    identified: "The exact vehicle, with identity designed to be held in hardware",
    limits: "The fleet owner, in signed rules on the vehicle",
    settlement: "Designed to be paid per session from the owner's own account. Licensed partners execute every payment.",
    fit: "Autonomous fleets, yard tractors and robots that charge unattended",
  },
] as const;

const faq = [
  {
    question: "How can an autonomous EV fleet pay for charging at a shared depot?",
    answer:
      "Each vehicle is designed to prove which machine it is, and MFAM is designed to check each depot session against the fleet owner's signed rules. Payment is designed to come from the owner's own account. Licensed partners execute every payment. MPE never takes custody of the money.",
  },
  {
    question: "Can an autonomous yard tractor pay for charging without a driver?",
    answer:
      "MFAM is designed to let an autonomous yard tractor pay for charging within its owner's signed rules, with no person approving each session. Yard tractor payments are designed to work the same way.",
  },
  {
    question: "How does a depot know which fleet to charge?",
    answer:
      "The vehicle's identity is designed to be held in hardware, so the depot can check that the request comes from that exact vehicle, not a copied tag or key. The payment is designed to come from that vehicle owner's own account.",
  },
  {
    question: "Who controls how much a fleet vehicle can spend at a depot?",
    answer:
      "The fleet owner signs the rules, such as a per-payment limit, a total limit, and which payees and categories the vehicle may pay. MFAM is designed to sign a payment when it fits those rules and to refuse it when it does not.",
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
      dateModified: "2026-12-28",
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
              The same identity and authority are designed for autonomous yard tractors that move trailers around a site and charge between moves, for robots that dock and charge between tasks, and for unattended charging or fuel sessions where no person is present. MFAM is designed for ships, trucks, drones and satellites. Depot, fleet and yard tractor payments are designed to work the same way.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Where this stands</h2>
            <p className="p">Patent pending, working today.</p>
            <p className="p">
              MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.
            </p>
            <p className="p">
              Real settlement through payment partners, from the owner&apos;s own funded account, is next.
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
