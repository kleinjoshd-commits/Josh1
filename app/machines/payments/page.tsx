import Link from "next/link";
import Nav from "@/components/Nav";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import RequestAccess from "@/components/RequestAccess";
import { faqPageSchema, machinePaymentsFaq } from "@/content/faq";
import { machinePaymentsLead, mfamDroneLine, mfamStatusLine, patentCitation } from "@/content/mfam";
import { machinePaymentsArticle } from "@/content/schema";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/machines/payments");

const howItPays = [
  "The owner signs the rules, including limits, payees and what the machine may pay for.",
  "The machine's systems request the payment.",
  "MFAM is designed to initiate and sign only the payments that fit the owner's signed rules.",
  "MFAM is designed to keep the signing key with the machine through existing site and back-office software, or on existing onboard secure hardware where present, with no custom hardware to add.",
  "Payment is designed to be made from the owner's own account. MPE never holds funds.",
] as const;

const workingToday = [
  "MFAM gives our drone its own identity.",
  "MFAM checks each payment against the owner's signed rules, then signs it for the machine.",
  "Payments over the limit are refused and never signed.",
  mfamDroneLine,
] as const;

const designedFor = [
  "MFAM is designed to give machines their own identity through existing site and back-office software, or on existing onboard secure hardware where present, with no custom hardware to add.",
  "Real money settlement is designed to run through our payment partners, from the owner's own account.",
  "Satellites are next. MFAM is designed to let a satellite pay for ground station passes and data relay, within its owner's limits.",
  "Ships are next. MFAM is designed to let a ship pay for port services within its owner's limits.",
  "Trucks are next. MFAM is designed to let a truck pay for charging and tolls on its own, within its owner's limits.",
] as const;

export default function MachinePaymentsPage() {
  return (
    <main className="sitePage">
      <JsonLd data={machinePaymentsArticle} />
      <JsonLd data={faqPageSchema(machinePaymentsFaq)} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <div className="ebTag">MFAM</div>
          <h1>What is a machine payments platform?</h1>
          <p className="ebSub">
            A machine payments platform handles payments for physical autonomous machines. {machinePaymentsLead}
          </p>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <div className="sectionBlock">
            <h2 className="homeSectionTitle">How a machine pays</h2>
            <ul className="trustList">
              {howItPays.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Working today</h2>
            <ul className="trustList">
              {workingToday.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="p">{mfamStatusLine}</p>
            <p className="small">{patentCitation}</p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">What it is designed to do</h2>
            <ul className="trustList">
              {designedFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="p">MPE never holds funds.</p>
          </div>

          <p className="p machineBack">
            <Link className="quietLink" href="/machines/mfam">
              What is MFAM?
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/charging">
              How can an EV, robot or drone pay for charging?
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/ships-and-satellites">
              Ships and satellites
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/hardware-identity">
              Hardware identity for machine payments
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines">
              Machines
            </Link>
          </p>
        </div>
      </section>

      <HomeFaq items={machinePaymentsFaq} />

      <RequestAccess
        title="Talk to us."
        lede="Tell us what the machine may pay, and within which limits."
        submitLabel="Talk to us"
      />
    </main>
  );
}
