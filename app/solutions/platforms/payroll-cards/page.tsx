import Link from "next/link";
import Nav from "@/components/Nav";
import RequestAccess from "@/components/RequestAccess";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import {
  payrollCardsCompare,
  payrollCardsFaq,
  payrollCardsH1,
  payrollCardsJsonLd,
} from "@/content/payrollCards";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/solutions/platforms/payroll-cards");

const brandedLabel = "Platform-branded card and wallet with MPE";
const legacyLabel = "Typical legacy payroll card";

export default function PayrollCardsPage() {
  return (
    <main className="sitePage">
      <JsonLd data={payrollCardsJsonLd} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <nav className="calcBreadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true"> &gt; </span>
            <Link href="/solutions/platforms">Platforms</Link>
            <span aria-hidden="true"> &gt; </span>
            <span>Payroll cards</span>
          </nav>
          <div className="ebTag">Platforms</div>
          <h1>{payrollCardsH1}</h1>
          <p className="ebSub">
            A payroll card and wallet that carry the platform&apos;s brand, designed to give workers a clearer alternative to legacy payroll cards that charge junk fees.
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
          <h2 className="homeSectionTitle">A payroll card and wallet in the platform brand</h2>
          <p className="p">
            Platforms that pay workers can offer a payroll card and wallet that carry the platform&apos;s brand. Pay lands in the wallet, and workers can spend on the matching card inside the product they already use.
          </p>
          <p className="p">
            <Link className="quietLink" href="/answers/branded-worker-wallet">
              Branded worker wallet and card
            </Link>
          </p>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle" id="payroll-card-compare">
              Platform-branded card and wallet, compared with a typical legacy payroll card
            </h2>
            <div className="approachTableWrap payrollCompareWrap">
              <table className="approachTable compareTable payrollCompare" aria-labelledby="payroll-card-compare">
                <thead>
                  <tr>
                    <th scope="col"> </th>
                    <th scope="col">{brandedLabel}</th>
                    <th scope="col">{legacyLabel}</th>
                  </tr>
                </thead>
                <tbody>
                  {payrollCardsCompare.map((row) => (
                    <tr key={row.aspect}>
                      <th scope="row">{row.aspect}</th>
                      <td data-label={brandedLabel}>{row.branded}</td>
                      <td data-label={legacyLabel}>{row.legacy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h2 className="homeSectionTitle">Worker wallets and account numbers</h2>
          <p className="p">
            Each worker wallet can have its own account and routing number. Those numbers are for worker wallets only.{" "}
            <Link className="quietLink" href="/answers/worker-account-and-routing-number">
              Worker account and routing number
            </Link>
          </p>

          <h2 className="homeSectionTitle">For W-2 workers, the wallet is opt-in</h2>
          <p className="p">
            For W-2 workers, the wallet is opt-in and direct deposit stays the default.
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

      <HomeFaq items={payrollCardsFaq} />

      <RequestAccess />
    </main>
  );
}
