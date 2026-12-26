import Link from "next/link";
import Nav from "@/components/Nav";
import RequestAccess from "@/components/RequestAccess";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import {
  constructionCrewsFaq,
  constructionCrewsH1,
  constructionCrewsJsonLd,
} from "@/content/constructionCrews";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/solutions/platforms/construction-crews");

export default function ConstructionCrewsPage() {
  return (
    <main className="sitePage">
      <JsonLd data={constructionCrewsJsonLd} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <nav className="calcBreadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true"> &gt; </span>
            <Link href="/solutions/platforms">Platforms</Link>
            <span aria-hidden="true"> &gt; </span>
            <span>Construction crews</span>
          </nav>
          <div className="ebTag">Platforms</div>
          <h1>{constructionCrewsH1}</h1>
          <p className="ebSub">
            For construction payroll and subcontractor platforms. Crew pay lands in a wallet and card that carry the platform&apos;s brand, alongside any early pay the platform already offers.
          </p>
          <div className="btnRow">
            <Link className="btnPrimary" href="#kyc">Talk to us</Link>
            <Link className="btnSecondary" href="/tools/card-revenue-calculator">
              Model illustrative annual card revenue
            </Link>
          </div>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <h2 className="homeSectionTitle">Crew pay into a branded wallet and card</h2>
          <p className="p">
            Construction payroll and subcontractor platforms pay crews for work on a job. Those payouts can land in a wallet and card that carry the platform&apos;s brand, so crew pay stays inside the product the platform already uses to run payroll.
          </p>
          <p className="p">
            <Link className="quietLink" href="/answers/branded-worker-wallet">
              Branded worker wallet and card
            </Link>
          </p>

          <h2 className="homeSectionTitle">Keep fuel, materials, and supplies on the platform card</h2>
          <p className="p">
            When crew pay leaves the platform for an external bank account, later spend on fuel, materials, and supplies happens somewhere else. A platform-branded card lets that day-to-day crew spend stay with the wallet the platform uses to pay crews.
          </p>

          <h2 className="homeSectionTitle">For W-2 crews, the wallet is opt-in</h2>
          <p className="p">
            For W-2 crews, the wallet is opt-in and direct deposit stays the default. A crew member can choose the branded wallet. Direct deposit remains the default for W-2 pay.
          </p>

          <h2 className="homeSectionTitle">Early pay can stay in place</h2>
          <p className="p">
            If a platform already offers early pay, the branded wallet and card sit alongside it. The wallet is a place for crew pay to land and for the crew to spend. It does not replace an early pay program the platform already offers.
          </p>

          <h2 className="homeSectionTitle">Job-coded expense cards</h2>
          <p className="p">
            Foreman or crew expense cards are designed to support job cost coding, so spend on a job can be tied to that job.
          </p>

          <h2 className="homeSectionTitle">Worker wallets and account numbers</h2>
          <p className="p">
            Worker wallets can have their own account and routing numbers. Those numbers are for worker wallets only.{" "}
            <Link className="quietLink" href="/answers/worker-account-and-routing-number">
              Worker wallets can have their own account and routing numbers
            </Link>
            .
          </p>

          <h2 className="homeSectionTitle">Other financial service options</h2>
          <p className="p">
            Platforms can also add other financial service options through our partner network, including early pay, working capital options, and worker account-and-routing capabilities, subject to program approval.
          </p>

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
            <Link className="btnSecondary" href="/tools/card-revenue-calculator">
              Model illustrative annual card revenue
            </Link>
          </div>

          <p className="p machineBack">
            <Link className="quietLink" href="/solutions/platforms">
              Branded wallet and card for platforms
            </Link>
            {" · "}
            <Link className="quietLink" href="/answers/branded-worker-wallet">
              Branded worker wallet and card
            </Link>
            {" · "}
            <Link className="quietLink" href="/tools/card-revenue-calculator">
              Branded card revenue calculator
            </Link>
            {" · "}
            <Link className="quietLink" href="/answers/worker-account-and-routing-number">
              Worker account and routing number
            </Link>
          </p>
        </div>
      </section>

      <HomeFaq items={constructionCrewsFaq} />

      <RequestAccess />
    </main>
  );
}
