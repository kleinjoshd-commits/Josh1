import Link from "next/link";
import Nav from "@/components/Nav";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import NvidiaInceptionLine from "@/components/NvidiaInceptionLine";
import { faqPageSchema, mfamStatusFaq } from "@/content/faq";
import {
  mfamDesignedForLine,
  mfamDroneLine,
  mfamJetsonLine,
  mfamJetsonNextLine,
  mfamStatusLine,
  nvidiaInceptionSentence,
  patentCitation,
} from "@/content/mfam";
import { patentApplication } from "@/content/schema";
import { CANONICAL_ORIGIN } from "@/content/seo";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/machines/mfam/status");

const pageUrl = `${CANONICAL_ORIGIN}/machines/mfam/status`;

const statusPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: pageUrl,
  name: "MFAM status",
  description: `${mfamStatusLine} ${mfamDesignedForLine} ${patentCitation} ${nvidiaInceptionSentence} ${mfamJetsonLine} ${mfamJetsonNextLine}`,
  dateModified: "2026-12-30",
  subjectOf: patentApplication,
} as const;

const workingToday = [
  "Gives our drone its own MFAM identity.",
  "Lets the owner set signed spending rules (a per-payment limit, a total limit and an offline budget) and lower them right away.",
  "Checks every payment against those rules, then signs it for the machine.",
  "Stops bad payments cold: anything over the limit, from a fake charging pad, or sent to the wrong account is refused and never signed.",
  "Records every step in a signed, tamper-evident log.",
  mfamDroneLine,
  "In our drone demo, runs as software on an existing computer, with a phone as the screen.",
] as const;

const designedTo = [
  "MFAM is designed to give machines their own identity through existing site and back-office software, or on existing onboard secure hardware where present, with no custom hardware to add.",
  "MFAM is designed to keep working offline, then replay queued payments in order when the connection returns.",
] as const;

const designedFor = [
  "Ships: MFAM is designed to run through existing operations control and back-office software, or to bind the vessel's IMO identity to existing onboard secure hardware where present, with no custom hardware to add, so payments for the ship can be signed within the owner's limits.",
  "Trucks: MFAM is designed to let a truck pay for charging and tolls on its own, within its owner's limits.",
  "Satellites: MFAM is designed to let a satellite pay for ground station passes and data relay, within its owner's limits.",
] as const;

const whatsNext = [
  "Real settlement through our payment partners, from the owner's own funded account. MPE never holds the funds.",
] as const;

const glance = [
  {
    title: "Working today",
    body: "MFAM gives a machine its own identity, checks every payment against the owner's signed rules, signs only the ones that fit, and records every step.",
  },
  {
    title: "Designed to, not working yet",
    body: "offline use with queued payments replayed in order, and the ship, truck and satellite uses. Real settlement through payment partners, from the owner's own funded account, is next.",
  },
  {
    title: "Patent pending",
    body: patentCitation,
  },
] as const;

const claimRows = [
  ["MFAM gives our drone its own MFAM identity", "Working today"],
  ["The owner sets signed spending rules: a per-payment limit, a total limit and an offline budget", "Working today"],
  ["Every payment is checked against those rules, then signed", "Working today"],
  [
    "Over-limit payments, payments from a fake charging pad and payments sent to the wrong account are refused and never signed",
    "Working today",
  ],
  ["Every step is kept in a signed, tamper-evident log", "Working today"],
  [
    "MFAM works on a drone today. The drone pays a charging pad, and the pad powers on only after a valid signed payment",
    "Working today",
  ],
  ["Machine identity through existing site software, or on existing onboard secure hardware where present", "Designed to"],
  ["MFAM keeps working offline, then replays queued payments in order", "Designed to"],
  ["Ships: the vessel's IMO identity is handled in existing back-office software, or bound to existing onboard secure hardware where present", "Designed to"],
  ["Trucks: pay for charging and tolls within the owner's limits", "Designed to"],
  ["Satellites: pay for ground station passes and data relay within the owner's limits", "Designed to"],
  ["Robots and electric vehicles pay for charging", "Designed to"],
  [
    "MFAM is designed to run on NVIDIA Jetson at the edge",
    "Designed to. It does not yet run on NVIDIA hardware. MPE is evaluating NVIDIA Jetson as MFAM's edge host.",
  ],
  ["Real settlement through payment partners, from the owner's own funded account", "Next."],
  [
    "The MFAM design",
    `Patent pending. ${patentCitation}`,
  ],
] as const;

const readMore = [
  { href: "/machines/mfam", label: "What is MFAM?" },
  { href: "/machines/drone-charging", label: "How a drone pays for charging" },
  {
    href: "/answers/physical-machine-payments-vs-ai-agent-payments",
    label: "Physical machine payments vs AI agent payments",
  },
  { href: "/machines/hardware-identity", label: "Hardware identity for machine payments" },
] as const;

export default function MfamStatusPage() {
  return (
    <main className="sitePage">
      <JsonLd data={statusPage} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <div className="ebTag">MFAM</div>
          <h1>MFAM status</h1>
          <p className="ebSub">{mfamStatusLine}</p>
          <p className="ebSub">{mfamDesignedForLine}</p>
          <p className="ebSub">{patentCitation}</p>
          <NvidiaInceptionLine className="ebSub" />
          <p className="ebSub">{mfamJetsonLine}</p>
          <p className="ebSub">{mfamJetsonNextLine}</p>
          <p className="ebSub">Last updated: December 30, 2026</p>
          {glance.map((item) => (
            <div key={item.title}>
              <h2 className="glanceTitle">{item.title}</h2>
              <p className="ebSub">{item.body}</p>
            </div>
          ))}
          <p className="ebSub"><strong>MFAM gives a machine its own identity and the authority to pay, within rules its owner controls.</strong></p>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <div className="sectionBlock">
            <h2 className="homeSectionTitle">What MFAM does today</h2>
            <ul className="trustList">
              {workingToday.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Designed to</h2>
            <ul className="trustList">
              {designedTo.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Designed for ships, trucks and satellites</h2>
            <ul className="trustList">
              {designedFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">{"What's next"}</h2>
            <ul className="trustList">
              {whatsNext.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">How to read this page</h2>
            <p className="p">
              Working today means MFAM does it now. Designed to means the design covers it and it is not working yet. Patent pending means a patent application has been filed.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle" id="claim-table">
              What is working, what is designed, and what is patent pending
            </h2>
            <div className="approachTableWrap">
              <table className="approachTable claimTable" aria-labelledby="claim-table">
                <thead>
                  <tr>
                    <th scope="col">Statement</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {claimRows.map(([statement, status]) => (
                    <tr key={statement}>
                      <th scope="row">{statement}</th>
                      <td data-label="Status">{status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Who pays and who moves the money</h2>
            <p className="p">
              Payment is designed to come from the owner&apos;s own account. Machines never receive account or routing numbers. Licensed partners execute every payment. MPE never takes custody of the money.
            </p>
          </div>

          <p className="small">Test payments use example amounts on a test ledger.</p>

          <p className="p machineBack">
            <Link className="quietLink" href="/machines/mfam">
              Learn about MFAM
            </Link>
          </p>
          <p className="p machineBack">
            Read more:{" "}
            {readMore.map((item, index) => (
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

      <JsonLd data={faqPageSchema(mfamStatusFaq)} />
      <HomeFaq items={mfamStatusFaq} />
    </main>
  );
}
