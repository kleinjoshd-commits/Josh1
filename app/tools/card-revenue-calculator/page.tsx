import Link from "next/link";
import Nav from "@/components/Nav";
import RequestAccess from "@/components/RequestAccess";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import CardRevenueCalculator from "@/components/CardRevenueCalculator";
import { cardRevenueFaq, cardRevenueJsonLd } from "@/content/cardRevenue";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/tools/card-revenue-calculator");

export default function CardRevenueCalculatorPage() {
  return (
    <main className="sitePage calcPage">
      <JsonLd data={cardRevenueJsonLd} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <nav className="calcBreadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true"> &gt; </span>
            <Link href="/solutions/platforms">Platforms</Link>
            <span aria-hidden="true"> &gt; </span>
            <span>Card revenue calculator</span>
          </nav>
          <div className="ebTag">Tools</div>
          <h1>What could your platform earn when crews spend from a branded wallet?</h1>
          <p className="ebSub">
            Adjust the assumptions below. Every figure is an illustrative estimate, not a quote, a forecast, or a statement of MPE revenue.
          </p>
          <div className="btnRow">
            <Link className="btnPrimary" href="#kyc">Talk to us</Link>
            <Link className="btnSecondary" href="/solutions/platforms">Branded wallet and card for platforms</Link>
          </div>
        </div>
      </section>

      <section className="calcBand" aria-labelledby="calculator-title">
        <div className="hpWrap">
          <h2 id="calculator-title" className="calcHeading">
            Branded card revenue calculator
          </h2>
          <p className="calcHeadingLead">
            For platforms that pay contractors and crews. MPE never takes custody of the money.
          </p>
          <CardRevenueCalculator />
          <p className="calcAttribution">
            Modern Pay Engine is{" "}
            <Link className="quietLink" href="/company">
              MPE Solutions, Inc.
            </Link>
          </p>
          <p className="calcRelated">
            <Link className="quietLink" href="/solutions/platforms">Branded wallet and card for platforms</Link>
            {" · "}
            <Link className="quietLink" href="/company">MPE Solutions, Inc.</Link>
            {" · "}
            <Link className="quietLink" href="/answers/branded-worker-wallet">Branded worker wallet and card</Link>
            {" · "}
            <Link className="quietLink" href="/answers/worker-account-and-routing-number">
              Worker account and routing number
            </Link>
            {" · "}
            <Link className="quietLink" href="/answers/fleet-platform-payouts">Fleet platform payouts</Link>
            {" · "}
            <Link className="quietLink" href="/solutions/platforms/aggregate-hauling">
              Aggregate hauling platforms
            </Link>
            {" · "}
            <Link className="quietLink" href="/solutions/platforms/construction-crews">
              Construction crew platforms
            </Link>
            {" · "}
            <Link className="quietLink" href="/solutions/platforms/auto-transport">
              Auto-transport platforms
            </Link>
            {" · "}
            <Link className="quietLink" href="/solutions/platforms/payroll-cards">
              Payroll card and wallet for platforms
            </Link>
          </p>
        </div>
      </section>

      <HomeFaq items={cardRevenueFaq} />

      <RequestAccess />
    </main>
  );
}
