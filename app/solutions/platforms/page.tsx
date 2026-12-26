import Link from "next/link";
import Nav from "@/components/Nav";
import RequestAccess from "@/components/RequestAccess";
import { HostApp, SplitStory } from "@/components/ProductVisuals";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import { faqPageSchema, workerPayoutFaq, workerPayoutLine } from "@/content/faq";
import { payoutService } from "@/content/schema";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/solutions/platforms");

export default function PlatformsPage() {
  return (
    <main className="sitePage">
      <JsonLd data={payoutService} />
      <JsonLd data={faqPageSchema(workerPayoutFaq)} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <div className="ebTag">Platforms</div>
          <h1>Pay your people, and earn from it.</h1>
          <p className="ebSub">
            Workforce, gig, fleet and logistics software. You embed MPE and keep your app.
          </p>
          <div className="btnRow">
            <Link className="btnPrimary" href="#kyc">Talk to us</Link>
          </div>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <SplitStory visual={<HostApp screen="both" />}>
            <h2 className="homeSectionTitle">The job</h2>
            <p className="p">
              Your people get paid from the app they already use.
            </p>
            <p className="p">
              Your branded wallet and card for the people you pay. You can earn a share of their card spend. Launch without building your own payments stack. MPE never holds funds.
            </p>
            <p className="p">
              <Link className="quietLink" href="/tools/card-revenue-calculator">
                Branded card revenue calculator
              </Link>
            </p>
            <p className="p">
              <Link className="quietLink" href="/solutions/platforms/aggregate-hauling">
                Branded wallet and card for aggregate hauling platforms
              </Link>
            </p>
            <p className="p">
              <Link className="quietLink" href="/solutions/platforms/construction-crews">
                Branded wallet and card for construction crew platforms
              </Link>
            </p>
            <p className="p">
              <Link className="quietLink" href="/solutions/platforms/auto-transport">
                Branded wallet and card for auto-transport dispatch platforms
              </Link>
            </p>
            <p className="p">
              <Link className="quietLink" href="/solutions/platforms/payroll-cards">
                Branded payroll card and wallet for platforms
              </Link>
            </p>
            <h2 className="homeSectionTitle">Paying workers, drivers and crews</h2>
            <p className="p">{workerPayoutLine}</p>
            <p className="p">
              <Link className="quietLink" href="/answers">Worker payout answers</Link>
            </p>
            <h2 className="homeSectionTitle">How you integrate</h2>
            <p className="p">Embed the screens and keep your app.</p>
            <h2 className="homeSectionTitle">What you get</h2>
            <ul className="trustList">
              <li>KYC, with document and selfie checks in your app</li>
              <li>Payouts to bank, debit card and mobile wallet</li>
              <li>Payout status on a webhook</li>
            </ul>
          </SplitStory>
        </div>
      </section>

      <HomeFaq items={workerPayoutFaq} />

      <RequestAccess />
    </main>
  );
}
