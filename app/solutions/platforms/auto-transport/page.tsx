import Link from "next/link";
import Nav from "@/components/Nav";
import RequestAccess from "@/components/RequestAccess";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import {
  autoTransportFaq,
  autoTransportH1,
  autoTransportJsonLd,
} from "@/content/autoTransport";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/solutions/platforms/auto-transport");

export default function AutoTransportPage() {
  return (
    <main className="sitePage">
      <JsonLd data={autoTransportJsonLd} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <nav className="calcBreadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true"> &gt; </span>
            <Link href="/solutions/platforms">Platforms</Link>
            <span aria-hidden="true"> &gt; </span>
            <span>Auto-transport</span>
          </nav>
          <div className="ebTag">Platforms</div>
          <h1>{autoTransportH1}</h1>
          <p className="ebSub">
            For auto-transport dispatch platforms. Carrier pay lands in a wallet and card that carry the platform&apos;s brand, alongside faster pay the platform already offers.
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
          <h2 className="homeSectionTitle">Carrier pay into a branded wallet and card</h2>
          <p className="p">
            Auto-transport and car-hauler dispatch platforms pay carriers when a haul is done. Those payouts can land in a wallet and card that carry the platform&apos;s brand, so the carrier is paid inside the product they already use to take work.
          </p>

          <h2 className="homeSectionTitle">Keep fuel and road spend on the platform card</h2>
          <p className="p">
            When carrier pay leaves the platform for an external bank account, later spend on fuel and other road costs happens somewhere else. A platform-branded card lets that everyday spend stay with the wallet the platform uses to pay carriers.
          </p>

          <h2 className="homeSectionTitle">Faster pay and a fuel card can stay in place</h2>
          <p className="p">
            If a platform already offers faster pay, the branded wallet and card sit alongside it. If the platform already offers a fuel card, that card can stay in place too. The wallet is a place for carrier pay to land and for the carrier to spend.
          </p>

          <h2 className="homeSectionTitle">Worker wallets and account numbers</h2>
          <p className="p">
            Worker wallets can have their own account and routing numbers. Those numbers are for worker wallets only.{" "}
            <Link className="quietLink" href="/answers/worker-account-and-routing-number">
              Worker account and routing number
            </Link>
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

      <HomeFaq items={autoTransportFaq} />

      <RequestAccess />
    </main>
  );
}
