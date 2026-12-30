import Link from "next/link";
import Nav from "@/components/Nav";
import RequestAccess from "@/components/RequestAccess";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import {
  siteOperatorsFaq,
  siteOperatorsH1,
  siteOperatorsJsonLd,
} from "@/content/siteOperators";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/machines/site-operators");

export default function SiteOperatorsPage() {
  return (
    <main className="sitePage">
      <JsonLd data={siteOperatorsJsonLd} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <nav className="calcBreadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true"> &gt; </span>
            <Link href="/machines">Machines</Link>
            <span aria-hidden="true"> &gt; </span>
            <span>Site operators</span>
          </nav>
          <div className="ebTag">Machines</div>
          <h1>{siteOperatorsH1}</h1>
          <p className="ebSub">
            For operators of charging pads, docks, and automated pickup points. A visiting drone or robot is designed to pay when it connects, under the machine owner&apos;s signed rules, from the owner&apos;s own account.
          </p>
          <div className="btnRow">
            <Link className="btnPrimary" href="#kyc">Talk to us</Link>
          </div>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <h2 className="homeSectionTitle">Paid when the visiting machine connects</h2>
          <p className="p">
            You run the pad, dock, or pickup point. The drone or robot belongs to someone else. Payment is designed to happen when that visiting machine connects, so the session can be paid without a person at the site approving it.
          </p>
          <p className="p">
            This applies to smart landing pads and vertiports as well as charging pads, docks and pickup points. A site that serves many different visiting machines is designed to get paid by each one when it connects, without keeping an account on file for every visiting operator.
          </p>

          <h2 className="homeSectionTitle">The machine owner sets the rules</h2>
          <p className="p">
            MFAM, the Machine Financial Authority Module, is identity and authority for machines. It is designed to let a visiting machine pay you only within rules its owner sets. If the request does not fit those signed rules, it is refused.
          </p>
          <p className="p">
            <Link className="quietLink" href="/machines/mfam">
              What is MFAM?
            </Link>
          </p>

          <h2 className="homeSectionTitle">The money comes from the owner&apos;s own account</h2>
          <p className="p">
            Payment is designed to come from the machine owner&apos;s own account. You do not need that owner&apos;s account or routing numbers to be paid for the session.
          </p>

          <h2 className="homeSectionTitle">The visiting machine proves who it is</h2>
          <p className="p">
            A charging pad, dock, or pickup point needs to know which machine is connecting. An unprotected software key can be copied or moved. MFAM is designed so the owner&apos;s signed spending limits are verified independently by MPE through the site&apos;s existing operations and back-office software, or bound to existing onboard secure hardware where present, with no custom hardware to add.
          </p>
          <p className="p">
            <Link className="quietLink" href="/machines/hardware-identity">
              Hardware identity for machine payments
            </Link>
          </p>

          <h2 className="homeSectionTitle">Charging from the machine owner&apos;s side</h2>
          <p className="p">
            If you also need the owner-side view of a charging session, those guides cover how a drone, robot, or EV is designed to pay for charging.
          </p>
          <p className="p">
            <Link className="quietLink" href="/machines/drone-charging">
              How a drone pays for charging on its own
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/charging">
              How an EV, robot or drone pays for charging
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/ev-depot-charging">
              How an autonomous EV fleet pays for charging at a shared depot
            </Link>
          </p>

          <h2 className="homeSectionTitle">Where this stands</h2>
          <p className="p">Patent pending, working today.</p>
          <p className="p">
            MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.
          </p>
          <p className="p">U.S. Patent Application No. 64/096,334, assigned to MPE Solutions, Inc.</p>

          <p className="p">
            Modern Pay Engine is{" "}
            <Link className="quietLink" href="/company">
              MPE Solutions, Inc.
            </Link>
          </p>
          <p className="p">
            MPE never takes custody of the money. Licensed partners execute every payment.
          </p>

          <div className="btnRow">
            <Link className="btnPrimary" href="#kyc">Talk to us</Link>
          </div>

          <p className="p machineBack">
            <Link className="quietLink" href="/machines">
              Machines
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/drone-charging">
              Drone charging
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/charging">
              Charging
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/hardware-identity">
              Hardware identity
            </Link>
            {" · "}
            <Link className="quietLink" href="/machines/mfam">
              MFAM
            </Link>
            {" · "}
            <Link className="quietLink" href="/company">
              Company
            </Link>
          </p>
        </div>
      </section>

      <HomeFaq items={siteOperatorsFaq} />

      <RequestAccess
        title="Talk to us."
        lede="Tell us what the machine may pay, and within which limits."
        submitLabel="Talk to us"
      />
    </main>
  );
}
