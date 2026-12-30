import Link from "next/link";
import Nav from "@/components/Nav";
import FilmPlayer from "@/components/FilmPlayer";
import HomeFaq from "@/components/HomeFaq";
import RequestAccess from "@/components/RequestAccess";
import { faqPageSchema, whatIsMfam, whoMakesMfam } from "@/content/faq";
import { addedMachineGuides, mfamDroneLine, mfamStatusLine, mfamVisibleLine, physicalMachinesIntro } from "@/content/mfam";
import { homepageMedia } from "@/content/media";
import { operators, product } from "@/content/product";
import { mfamEntity } from "@/content/schema";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/machines");

const machineGuides = [
  {
    href: "/machines/payments",
    title: "What is a machine payments platform?",
    body: "Modern Pay Engine (MPE) builds this with MFAM so a machine can pay from its owner's own account within the owner's rules.",
  },
  {
    href: "/machines/ships-and-satellites",
    title: "How can a ship or satellite pay for services?",
    body: "A ship or satellite needs its own identity and authority its owner sets, with no custom hardware to add.",
  },
  {
    href: "/machines/hardware-identity",
    title: "Hardware identity for machine payments",
    body: "How a paying machine can prove which machine it is, with no custom hardware to add.",
  },
  {
    href: "/machines/charging",
    title: "How can an EV, robot or drone pay for charging?",
    body: "A machine needs its own identity and authority its owner sets to pay for its own charging.",
  },
  {
    href: "/machines/ev-depot-charging",
    title: "How can an autonomous EV fleet pay for charging at a shared depot?",
    body: "A fleet vehicle is designed to prove which machine it is and pay for a depot session within the fleet owner's signed rules.",
  },
  {
    href: "/answers/x402-physical-machine-payments",
    title: "How does x402 relate to payments by physical machines at the edge?",
    body: "x402 covers HTTP payment requests. Physical machines also need their own identity and owner-set spending authority at the edge.",
  },
  {
    href: "/machines/site-operators",
    title: "How can a charging pad, dock or pickup point get paid by visiting drones and robots?",
    body: "A site operator can get paid when a visiting drone or robot connects, under the machine owner's signed rules.",
  },
  {
    href: "/machines/mfam",
    title: "What is MFAM?",
    body: "MFAM is the Machine Financial Authority Module by Modern Pay Engine: identity and authority for machines.",
  },
  ...addedMachineGuides,
] as const;

export default function MachinesPage() {
  return (
    <main className="sitePage machinesPage">
      <JsonLd data={mfamEntity} />
      <JsonLd data={faqPageSchema([whatIsMfam, whoMakesMfam])} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <div className="ebTag">MFAM</div>
          <h1>Set the rules. The machine requests payment.</h1>
          <p className="ebSub">{physicalMachinesIntro}</p>
          <p className="ebSub">{mfamVisibleLine}</p>
          <p className="ebSub">
            Each payment is designed to be signed for the machine and kept in one tamper-evident record.
          </p>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <h2 className="homeSectionTitle">Who it is for</h2>
          <ul className="operatorGrid">
            {operators.map((name) => (
              <li className="panel" key={name}>{name}</li>
            ))}
          </ul>

          <div className="sectionBlock">
            <div className="hpMfamFilm">
              <FilmPlayer source={homepageMedia.mfam} preload="metadata" repeat={false} />
            </div>
            <p className="hpDisclaimer">{mfamStatusLine}</p>
            <p className="p" style={{ marginTop: 18 }}>{mfamDroneLine}</p>
            <p className="p" style={{ marginTop: 18 }}>{product.machines}</p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Machine payment guides</h2>
            <div className="cardGrid2">
              {machineGuides.map((guide) => (
                <Link className="panel" href={guide.href} key={guide.href}>
                  <h3 style={{ marginTop: 0 }}>{guide.title}</h3>
                  <p className="p" style={{ marginTop: 10 }}>{guide.body}</p>
                  <span className="go">Open</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HomeFaq items={[whatIsMfam, whoMakesMfam]} />

      <RequestAccess
        title="Talk to us about machines."
        lede="Tell us what the machine may pay, and within which limits."
        submitLabel="Talk to us about machines"
      />
    </main>
  );
}
