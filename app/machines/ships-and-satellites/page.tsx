import Link from "next/link";
import Nav from "@/components/Nav";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import RequestAccess from "@/components/RequestAccess";
import { faqPageSchema, shipsFaq } from "@/content/faq";
import { mfamDroneLine, mfamStatusLine, mfamVisibleLine, shipsLead } from "@/content/mfam";
import { CANONICAL_ORIGIN, pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/pageMeta";

const path = "/machines/ships-and-satellites";
const pageUrl = `${CANONICAL_ORIGIN}${path}`;

export const metadata = pageMeta(path);

const sections = [
  {
    title: "Why a machine needs its own identity",
    body: "The identity and signing key are designed to stay with that exact machine through existing operations control and back-office software, or on existing onboard secure hardware where present, with no custom hardware to add, so the machine's identity is designed to resist spoofing and copying.",
  },
  {
    title: "How a payment works",
    body: "The machine's systems request the payment. MFAM is designed to initiate and sign only the payments that fit the owner's signed rules. Payment is designed to be made from the owner's own funded account, and the result is designed to be kept in one tamper-evident record.",
  },
  {
    title: "Ships, next",
    body: "Ships are next. MFAM is designed for autonomous ships, with crewed ships as the starting point for port fees and services.",
  },
  {
    title: "Satellites and fleets next",
    body: "MFAM is designed to scale to large fleets where every machine is uniquely identifiable.",
  },
] as const;

const statusSection = {
  title: "Status",
  body: `${mfamStatusLine} ${mfamDroneLine} Ships and satellites are next.`,
} as const;

const passApproaches = [
  {
    approach: "Contract and invoice between operators",
    approves: "People, through contracts and billing cycles",
    identified: "Company accounts and contracts",
    limits: "Contract terms",
    money: "Operator accounts, paid by invoice",
  },
  {
    approach: "Software credentials or API keys for scheduling",
    approves: "The scheduling software, if it enforces limits",
    identified: "A key or credential, which can be copied or shared",
    limits: "The software that holds the credential",
    money: "The account the credential draws on",
  },
  {
    approach: "Machine identity and owner-set authority (MFAM, designed to)",
    approves: "No person per pass; the owner's signed rules decide",
    identified: "The exact satellite or system, using existing back-office software, or existing onboard secure hardware where present",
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
      headline: "How can a ship or satellite pay for services?",
      description: pageSeo[path].description,
      mainEntityOfPage: pageUrl,
      author: { "@id": `${CANONICAL_ORIGIN}/#org` },
      publisher: { "@id": `${CANONICAL_ORIGIN}/#org` },
      datePublished: "2026-12-11",
      dateModified: "2026-12-30",
      about: [
        { "@type": "Thing", name: "Satellite and ground station payments" },
        { "@type": "Thing", name: "Orbital machine payments" },
      ],
      inLanguage: "en-US",
    },
    faqPageSchema(shipsFaq),
  ],
};

const related = [
  { href: "/machines/mfam", label: "What is MFAM?" },
  { href: "/machines/charging", label: "How can an EV, robot or drone pay for charging?" },
  { href: "/machines/hardware-identity", label: "Hardware identity for machine payments" },
  { href: "/machines", label: "Machines" },
  { href: "/answers/x402-physical-machine-payments", label: "x402 and physical machine payments at the edge" },
  {
    href: "/answers/physical-machine-payments-vs-ai-agent-payments",
    label: "Physical machine payments vs AI agent payments",
  },
] as const;

export default function ShipsAndSatellitesPage() {
  return (
    <main className="sitePage">
      <JsonLd data={articleSchema} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <div className="ebTag">MFAM</div>
          <h1>How can a ship or satellite pay for services?</h1>
          <p className="ebSub">
            {shipsLead} Ships and satellites are physical autonomous machines too: they need machine identity and delegated payment authority.
          </p>
          <p className="ebSub">{mfamVisibleLine}</p>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          {sections.map((section) => (
            <div className="sectionBlock" key={section.title}>
              <h2 className="homeSectionTitle">{section.title}</h2>
              <p className="p">{section.body}</p>
            </div>
          ))}

          <div className="sectionBlock">
            <h2 className="homeSectionTitle" id="ground-station-pay">
              How could a satellite or orbital system pay for ground station time?
            </h2>
            <p className="p">
              A satellite or orbital compute system is designed to pay for a ground station pass when it can prove which machine it is and show that its owner allows the payment. MFAM is designed to give each satellite its own identity and to sign a payment for ground station time or data relay when it fits the owner&apos;s signed rules, with no custom hardware to add. MFAM is designed to run through existing operations control and back-office software, or on the secure hardware a satellite already carries where present. Payment is designed to come from the owner&apos;s own account. Licensed partners execute every payment. MPE never takes custody of the money. Satellites are next. MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.
            </p>
            <p className="p">
              Remote and off-grid equipment, such as telemetry stations and remote sensors, faces a similar problem: the machine is far from its owner, may be offline for stretches, and still needs to pay for power, bandwidth or access within limits its owner set. MFAM is designed to keep working offline within the owner&apos;s offline budget and sync queued payments when the connection returns.
            </p>
            <h3 className="glanceTitle" id="ground-station-approaches">
              Payment approaches for ground station and orbital services compared
            </h3>
            <div className="approachTableWrap layerCompareWrap">
              <table className="approachTable compareTable layerCompare" aria-labelledby="ground-station-approaches">
                <thead>
                  <tr>
                    <th scope="col">Approach</th>
                    <th scope="col">Who approves each pass or service</th>
                    <th scope="col">How the paying machine is identified</th>
                    <th scope="col">Where limits are set</th>
                    <th scope="col">Where the money comes from</th>
                  </tr>
                </thead>
                <tbody>
                  {passApproaches.map((row) => (
                    <tr key={row.approach}>
                      <th scope="row">{row.approach}</th>
                      <td data-label="Who approves each pass or service">{row.approves}</td>
                      <td data-label="How the paying machine is identified">{row.identified}</td>
                      <td data-label="Where limits are set">{row.limits}</td>
                      <td data-label="Where the money comes from">{row.money}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">{statusSection.title}</h2>
            <p className="p">{statusSection.body}</p>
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

      <HomeFaq items={shipsFaq} />

      <RequestAccess
        title="Talk to us."
        lede="Tell us what the machine may pay, and within which limits."
        submitLabel="Talk to us"
      />
    </main>
  );
}
