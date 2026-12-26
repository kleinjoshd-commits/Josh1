import Link from "next/link";
import Nav from "@/components/Nav";
import RequestAccess from "@/components/RequestAccess";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import {
  aggregateHaulingFaq,
  aggregateHaulingH1,
  aggregateHaulingJsonLd,
} from "@/content/aggregateHauling";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/solutions/platforms/aggregate-hauling");

export default function AggregateHaulingPage() {
  return (
    <main className="sitePage">
      <JsonLd data={aggregateHaulingJsonLd} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <nav className="calcBreadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true"> &gt; </span>
            <Link href="/solutions/platforms">Platforms</Link>
            <span aria-hidden="true"> &gt; </span>
            <span>Aggregate hauling</span>
          </nav>
          <div className="ebTag">Platforms</div>
          <h1>{aggregateHaulingH1}</h1>
          <p className="ebSub">
            For aggregate, dump-truck, and bulk-haul platforms. Pay owner-operator haulers per load or per ticket into a wallet and card that carry the platform&apos;s brand.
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
          <h2 className="homeSectionTitle">Pay per load or per ticket</h2>
          <p className="p">
            Aggregate, dump-truck, and bulk-haul platforms pay owner-operator haulers when a load is done or a ticket is in. Those payouts can land in a wallet and card that carry the platform&apos;s brand, so the hauler is paid inside the product they already use to take work.
          </p>

          <h2 className="homeSectionTitle">Keep fuel, tires, and road spend on the platform card</h2>
          <p className="p">
            When a payout leaves the platform for an external bank account, later spend on fuel, tires, and other road costs happens somewhere else. A platform-branded card lets that everyday spend stay with the wallet the platform uses to pay haulers.
          </p>

          <h2 className="homeSectionTitle">Quick pay and early pay can stay in place</h2>
          <p className="p">
            If a platform already runs quick pay or early pay, the branded wallet and card sit alongside it. The wallet is a place for the payout to land and for the hauler to spend. It does not replace a quick pay or early pay program the platform already offers.
          </p>

          <h2 className="homeSectionTitle">Worker wallets and account numbers</h2>
          <p className="p">
            Each worker wallet can have its own account and routing number. Those numbers are for worker wallets only.{" "}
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
            <Link className="quietLink" href="/answers/fleet-platform-payouts">
              Fleet platform payouts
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

      <HomeFaq items={aggregateHaulingFaq} />

      <RequestAccess />
    </main>
  );
}
