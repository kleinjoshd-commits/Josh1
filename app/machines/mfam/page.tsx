import Link from "next/link";
import Nav from "@/components/Nav";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import NvidiaInceptionLine from "@/components/NvidiaInceptionLine";
import RequestAccess from "@/components/RequestAccess";
import { faqPageSchema, mfamFaq } from "@/content/faq";
import {
  addedMachineGuides,
  entityLine,
  mfamDefinition,
  mfamDroneLine,
  mfamJetsonLine,
  mfamJetsonNextLine,
  mfamLead,
  mfamQrLead,
  mfamLimitsLine,
  mfamSoftwareFirstLine,
  patentCitation,
} from "@/content/mfam";
import { mfamEntity } from "@/content/schema";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/machines/mfam");

const designedToDo = [
  "MFAM is designed to keep the identity and signing key with the machine through existing site and back-office software, or on existing onboard secure hardware where present, with no custom hardware to add.",
  "MFAM is designed to initiate and sign only the payments that fit the owner's signed rules.",
  "Record: each payment is designed to be kept in one tamper-evident record.",
  "Money: MFAM is designed to pay from the owner's own account.",
] as const;

const nameParts = [
  "Machine: ships, trucks, drones and satellites.",
  "Financial Authority: the right to pay, within limits the owner sets.",
  "Module: software designed to hold the machine's identity and signing authority, using existing operations control, telematics, and back-office software, or the secure hardware a machine already carries where present.",
] as const;

export default function MfamPage() {
  return (
    <main className="sitePage">
      <JsonLd data={mfamEntity} />
      <JsonLd data={faqPageSchema(mfamFaq)} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <div className="ebTag">MFAM</div>
          <h1>What is MFAM (Machine Financial Authority Module)?</h1>
          <p className="ebSub">{mfamDefinition}</p>
          <p className="ebSub">{patentCitation}</p>
          <p className="ebSub">{mfamLead}</p>
          <p className="ebSub">{mfamLimitsLine}</p>
          <p className="ebSub">{mfamSoftwareFirstLine}</p>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <div className="sectionBlock">
            <p className="p">{mfamQrLead}</p>
            <p className="p">
              {mfamDroneLine} {patentCitation}
            </p>
            <NvidiaInceptionLine className="p" />
            <p className="p">{mfamJetsonLine}</p>
            <p className="p">{mfamJetsonNextLine}</p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">MFAM in one line</h2>
            <p className="p">MFAM is identity and authority for machines.</p>
            <p className="p">
              MFAM is machine financial authority: machine identity and delegated payment authority for physical autonomous machines.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Who makes MFAM</h2>
            <p className="p">
              MFAM is made by Modern Pay Engine (MPE), legal name MPE Solutions, Inc, at modernpayengine.com. MPE&apos;s positioning: &quot;One integration for every way money moves. For people today, for machines tomorrow.&quot;
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">What the name means</h2>
            <ul className="trustList">
              {nameParts.map((part) => (
                <li key={part}>{part}</li>
              ))}
            </ul>
            <p className="p">On this site, MFAM always means Modern Pay Engine&apos;s Machine Financial Authority Module.</p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">What MFAM is designed to do</h2>
            <ul className="trustList">
              {designedToDo.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Where MFAM is designed to be used</h2>
            <ul className="trustList">
              <li>
                <Link className="quietLink" href="/machines/ships-and-satellites">
                  Ships: port fees and services.
                </Link>{" "}
                MFAM is designed to let a ship pay within the owner&apos;s rules.
              </li>
              <li>
                Trucks: MFAM is designed to let a truck pay within the owner&apos;s rules.
              </li>
              <li>
                <Link className="quietLink" href="/machines/charging">
                  Drones: a drone pays a charging pad today.
                </Link>
              </li>
              <li>
                <Link className="quietLink" href="/machines/ships-and-satellites">
                  Satellites: services such as ground station time.
                </Link>{" "}
                MFAM is designed to let a satellite pay within the owner&apos;s rules.
              </li>
              <li>
                <Link className="quietLink" href="/machines/charging">
                  EVs and robots: charging.
                </Link>{" "}
                MFAM is designed to let them pay within the owner&apos;s rules.
              </li>
            </ul>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Where machine financial authority applies</h2>
            <p className="p">
              Machine financial authority is the right of a machine to pay within limits its owner sets. MFAM is designed to apply it wherever a physical machine pays for what it uses, whether in site and depot-side mode with nothing installed on visiting vehicles, or in machine-side mode on existing onboard hardware: drone charging pads, smart landing pads and vertiports, shared EV fleet depots, robot docks, ports, and ground stations. Payment is designed to come from the owner&apos;s own account.
            </p>
            <ul className="trustList">
              <li>
                Drone charging pads, smart landing pads and vertiports:{" "}
                <Link className="quietLink" href="/machines/drone-charging">
                  How can a drone pay for charging without a person approving it?
                </Link>
                {" and "}
                <Link className="quietLink" href="/machines/site-operators">
                  How can a charging pad, dock or pickup point get paid by visiting drones and robots?
                </Link>
              </li>
              <li>
                EV, robot and drone charging:{" "}
                <Link className="quietLink" href="/machines/charging">
                  How can an EV, robot or drone pay for charging?
                </Link>
              </li>
              <li>
                Shared EV depots and fleet charging:{" "}
                <Link className="quietLink" href="/machines/ev-depot-charging">
                  How can an autonomous EV fleet pay for charging at a shared depot?
                </Link>
              </li>
              <li>
                Ships, satellites and ground stations:{" "}
                <Link className="quietLink" href="/machines/ships-and-satellites">
                  How can a ship or satellite pay for services?
                </Link>
              </li>
              <li>
                Physical machines vs AI agent payments, and paying from the owner&apos;s existing account:{" "}
                <Link className="quietLink" href="/answers/physical-machine-payments-vs-ai-agent-payments">
                  Physical machine payments vs AI agent payments
                </Link>
              </li>
              <li>
                x402 and physical machine payments:{" "}
                <Link className="quietLink" href="/answers/x402-physical-machine-payments">
                  How does x402 relate to payments by physical machines at the edge?
                </Link>
              </li>
            </ul>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Machine payment guides</h2>
            <div className="cardGrid2">
              {addedMachineGuides.map((guide) => (
                <Link className="panel" href={guide.href} key={guide.href}>
                  <h3 style={{ marginTop: 0 }}>{guide.title}</h3>
                  <p className="p" style={{ marginTop: 10 }}>{guide.body}</p>
                  <span className="go">Open</span>
                </Link>
              ))}
            </div>
          </div>

          <p className="hpDisclaimer">{entityLine}</p>

          <p className="p machineBack">
            <Link className="quietLink" href="/machines">
              Machines
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/hardware-identity">
              Hardware identity for machine payments
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/ships-and-satellites">
              Ships and satellites
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/charging">
              How can an EV, robot or drone pay for charging?
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/mfam/status">
              MFAM status
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/payments">
              What is a machine payments platform?
            </Link>
            {" · "}
            <Link className="quietLink" href="/company">
              Company
            </Link>
            {addedMachineGuides.map((guide) => (
              <span key={guide.href}>
                {" · "}
                <Link className="quietLink" href={guide.href}>
                  {guide.title}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      <HomeFaq
        items={mfamFaq}
        answerLinks={{
          "Is MFAM available today?": {
            href: "/machines/drone-charging",
            phrase: "How can a drone pay for charging without a person approving it?",
          },
        }}
      />

      <RequestAccess
        title="Talk to us."
        lede="Tell us what the machine may pay, and within which limits."
        submitLabel="Talk to us"
      />
    </main>
  );
}
