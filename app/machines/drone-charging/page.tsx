import Link from "next/link";
import Nav from "@/components/Nav";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import RequestAccess from "@/components/RequestAccess";
import { faqPageSchema, type FaqEntry } from "@/content/faq";
import { CANONICAL_ORIGIN, pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/pageMeta";

const path = "/machines/drone-charging";
const pageUrl = `${CANONICAL_ORIGIN}${path}`;

export const metadata = pageMeta(path);

const intro =
  "A drone can pay for charging on its own when it can prove which machine it is and has signed rules from its owner. MFAM, the Machine Financial Authority Module by Modern Pay Engine (MPE), is designed to check the charge against those rules, sign it only if it fits, and keep a record, so no person has to approve each charge. MFAM works on a drone today.";

const steps = [
  "The drone arrives at the charging pad. The pad states its price for the session.",
  "The drone's systems ask MFAM to pay.",
  "MFAM checks the request against the owner's signed rules. Is the price within the per-payment limit? Is there room left under the total limit? Is this a payee and category the owner allows? Is the money going to the right account?",
  "If the payment fits, MFAM signs it for that drone. If it does not fit, it is refused and never paid.",
  "The pad powers on only after a valid signed payment.",
  "Payment is designed to come from the owner's own account. Licensed partners execute every payment. MPE never takes custody of the money.",
  "The payment is kept in one tamper-evident record.",
  "The owner reviews the record and can change the limits.",
] as const;

const ownerSets = [
  "A per-payment limit.",
  "A total limit.",
  "An offline budget.",
  "Which payees and categories the machine may pay.",
] as const;

const faq = [
  {
    question: "How can a drone pay for charging without a person approving it?",
    answer:
      "The owner signs rules in advance: limits, payees and categories. MFAM is designed to check each charge against those rules and sign only the payments that fit. A person does not approve each charge.",
  },
  {
    question: "Does MFAM work on a drone today?",
    answer:
      "Yes. MFAM works on a drone today. Patent pending, working today. Test payments use example amounts on a test ledger.",
  },
  {
    question: "What stops a drone from overspending?",
    answer:
      "The owner's signed limits. Anything over the limit is refused and never paid. The owner can review the tamper-evident record of every payment.",
  },
  {
    question: "Where does the money come from?",
    answer:
      "The owner's own account. Licensed partners execute every payment. MPE never takes custody of the money, and the drone never receives account or routing numbers.",
  },
  {
    question: "What if the drone has no connection at the pad?",
    answer:
      "MFAM is designed to keep working offline, then replay queued payments in order when the connection returns.",
  },
  {
    question: "Can a drone pay a vertiport for landing or charging on its own?",
    answer:
      "MFAM is designed to let a drone or electric aircraft pay a vertiport for a landing or charging session within its owner's signed rules, with no person approving each session. MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.",
  },
  {
    question: "What is a smart landing pad payment?",
    answer:
      "It is a payment a drone makes to a landing pad for charging, battery swapping or landing, triggered when the drone lands and connects, without a person approving it.",
  },
] as const satisfies readonly FaqEntry[];

const padApproaches = [
  {
    approach: "A person approves each landing or charge",
    approves: "A person, on site or remotely",
    identified: "The person's account or booking",
    limits: "The person's judgment or a booking system",
    money: "The operator's account on file",
  },
  {
    approach: "An account, app or card on file with the site operator",
    approves: "Set up in advance by the operator or pilot",
    identified: "An account login, app or card credential, which can be shared",
    limits: "The account or card settings",
    money: "The account or card on file",
  },
  {
    approach: "Machine identity and owner-set authority (MFAM)",
    approves: "No person; the owner's signed rules decide",
    identified: "The exact machine, using existing site software, or existing onboard secure hardware where present",
    limits: "The owner, in signed rules",
    money: "The owner's own account; licensed partners execute every payment",
  },
] as const;

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: "How can a drone pay for charging without a person approving it?",
      description: pageSeo[path].description,
      mainEntityOfPage: pageUrl,
      author: { "@id": `${CANONICAL_ORIGIN}/#org` },
      publisher: { "@id": `${CANONICAL_ORIGIN}/#org` },
      datePublished: "2026-12-11",
      dateModified: "2026-12-30",
      about: [
        { "@type": "Thing", "name": "Autonomous drone payments" },
        { "@type": "Thing", "name": "Machine-to-machine payments" },
        { "@type": "Thing", "name": "MFAM, the Machine Financial Authority Module" },
        { "@type": "Thing", "name": "Smart landing pad payments" },
        { "@type": "Thing", "name": "Vertiport payments" },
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
  {
    href: "/answers/physical-machine-payments-vs-ai-agent-payments",
    label: "Physical machine payments vs AI agent payments",
  },
  { href: "/machines/site-operators", label: "Site operators paid by visiting drones and robots" },
  {
    href: "/machines/ev-depot-charging",
    label: "How can an autonomous EV fleet pay for charging at a shared depot?",
  },
] as const;

export default function DroneChargingPage() {
  return (
    <main className="sitePage">
      <JsonLd data={articleSchema} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <div className="ebTag">MFAM</div>
          <h1>How can a drone pay for charging without a person approving it?</h1>
          <p className="ebSub">{intro}</p>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <div className="sectionBlock">
            <h2 className="homeSectionTitle">The scene</h2>
            <p className="p">
              A delivery or survey drone is on a route far from its home base. Its battery is low. It lands at a remote charging pad it has never used before. Its owner is not there, and a person approving each charge would defeat the point of an autonomous drone. This is autonomous drone payments, and it is a machine-to-machine payment: the drone pays the pad. The same pattern applies at a smart landing pad or a vertiport, where a drone or electric aircraft is designed to land, charge or swap a battery, and pay for the session without a person at the site.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">How a charge is designed to work, step by step</h2>
            <ol className="stepList">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="p">
              At no step does a person approve the charge. The owner set the rules in advance, and the owner stays in control.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">What the owner sets</h2>
            <ul className="trustList">
              {ownerSets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="p">The drone never receives account or routing numbers.</p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">What stops a bad charge</h2>
            <p className="p">
              MFAM is designed to refuse a payment, and never sign it, when it is over the limit, comes from a fake charging pad, or is sent to the wrong account. A drone with a copied identity is the reason MFAM is designed to keep the identity and signing key with that exact drone through the charging site&apos;s existing software, or on existing onboard secure hardware where present, with no custom hardware to add.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">If the drone is out of range</h2>
            <p className="p">
              MFAM is designed to keep working offline, then replay queued payments in order when the connection returns, within the offline budget the owner set.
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
            <p className="p">
              Full detail:{" "}
              <Link className="quietLink" href="/machines/mfam/status">
                MFAM status
              </Link>
              .
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Beyond drones</h2>
            <p className="p">
              The same identity and authority are designed for other machines that charge or pay away from home: robots that dock and charge between tasks, electric vehicles and fleets, trucks, ships and satellites. See{" "}
              <Link className="quietLink" href="/machines/charging">
                How can an EV, robot or drone pay for charging?
              </Link>{" "}
              and{" "}
              <Link className="quietLink" href="/machines/ships-and-satellites">
                Ships and satellites
              </Link>
              .
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle" id="smart-landing-pad">
              How can a drone pay at a smart landing pad or vertiport?
            </h2>
            <p className="p">
              A drone or electric aircraft can pay at a smart landing pad or vertiport when it can prove which machine it is and show that its owner allows the payment. MFAM is designed to check the pad&apos;s or vertiport&apos;s price against the owner&apos;s signed rules, sign the payment when it fits, and refuse it when it does not. The site is designed to start the service after a valid signed payment. Payment is designed to come from the owner&apos;s own account. Licensed partners execute every payment. MPE never takes custody of the money. MFAM works on a drone today.
            </p>
            <div className="approachTableWrap layerCompareWrap">
              <table className="approachTable compareTable layerCompare" aria-labelledby="smart-landing-pad">
                <thead>
                  <tr>
                    <th scope="col">Approach</th>
                    <th scope="col">Who approves each session</th>
                    <th scope="col">How the payer is identified</th>
                    <th scope="col">Where limits are set</th>
                    <th scope="col">Where the money comes from</th>
                  </tr>
                </thead>
                <tbody>
                  {padApproaches.map((row) => (
                    <tr key={row.approach}>
                      <th scope="row">{row.approach}</th>
                      <td data-label="Who approves each session">{row.approves}</td>
                      <td data-label="How the payer is identified">{row.identified}</td>
                      <td data-label="Where limits are set">{row.limits}</td>
                      <td data-label="Where the money comes from">{row.money}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
