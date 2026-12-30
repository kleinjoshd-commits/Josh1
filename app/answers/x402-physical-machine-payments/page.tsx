import Link from "next/link";
import Nav from "@/components/Nav";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import RequestAccess from "@/components/RequestAccess";
import { faqPageSchema, type FaqEntry } from "@/content/faq";
import { CANONICAL_ORIGIN, pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/pageMeta";

const path = "/answers/x402-physical-machine-payments";
const pageUrl = `${CANONICAL_ORIGIN}${path}`;

export const metadata = pageMeta(path);

const liftableAnswer =
  "x402 is an open standard that adds per-request payments to HTTP, so software agents and services can pay for APIs and resources, commonly with stablecoins. A physical machine at the edge, such as a drone, robot or vehicle, also needs to prove which machine it is and to stay within spending rules its owner set, which is the identity and authority layer MFAM by Modern Pay Engine (MPE) is designed to provide.";

const layerComparison = [
  {
    layer: "x402 (open standard)",
    question: "How does a client pay for this HTTP resource?",
    runs: "Client and server software, with an optional facilitator",
    identity: "The paying client or wallet",
    authority: "Set in the client or agent software, or the account it spends from",
    payment: "Commonly stablecoins such as USDC",
    fit: "Software agents paying per API call or per resource",
  },
  {
    layer: "MPP, Machine Payments Protocol (co-authored by Stripe and Tempo)",
    question: "How does an agent pay for this API or service without a checkout screen?",
    runs: "Agent and server software",
    identity: "The paying agent",
    authority: "Set in the agent's software or payment method",
    payment: "Cards or stablecoins",
    fit: "Agents paying for APIs and digital services",
  },
  {
    layer: "Machine identity and owner-set authority at the edge (MFAM)",
    question: "Is this the exact machine, and does its owner allow this payment?",
    runs: "Designed to run on the machine, at the edge",
    identity: "The exact physical machine, using existing site software, or existing onboard secure hardware where present",
    authority: "The owner, in signed rules",
    payment: "Designed to be paid from the owner's existing account. Licensed partners execute every payment.",
    fit: "Physical machines paying at chargers, pads, ports, depots and sites",
  },
] as const;

const layerNote =
  "Descriptions of x402 and MPP summarize their public documentation as of December 2026. Modern Pay Engine is not affiliated with, endorsed by, or partnered with the organizations behind them. The layers can work together: an identity and authority layer can decide whether a machine may pay, and a payment protocol or network can carry and settle the payment.";

const faq = [
  {
    question: "What is x402?",
    answer:
      "x402 is an open standard for adding per-request payments to HTTP. A server quotes a price in its response, the client pays and retries with proof of payment, and a facilitator can verify and settle the payment.",
  },
  {
    question: "Can x402 be used by physical machines?",
    answer:
      "x402 defines how a payment request and proof travel, which any connected client can use. A physical machine also needs to prove which machine it is and to stay within its owner's spending rules, which is a separate identity and authority layer.",
  },
  {
    question: "Why does a physical machine need hardware identity to pay?",
    answer:
      "A software key or credential can be copied or moved. MFAM is designed to keep the machine's identity with that exact machine through existing site and back-office software, or on existing onboard secure hardware where present, with no custom hardware to add, so a charger or site can check that the request comes from that exact machine, not a copy.",
  },
  {
    question: "Does MFAM replace x402?",
    answer:
      "No. MFAM is designed to handle the machine's identity and the owner's spending authority. x402 handles a payment handshake for HTTP resources. They address different layers and can work together.",
  },
  {
    question: "Does a machine using MFAM need a crypto wallet?",
    answer:
      "No. Payment is designed to come from the owner's own account. Licensed partners execute every payment. MPE never takes custody of the money.",
  },
] as const satisfies readonly FaqEntry[];

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": `${pageUrl}#article`,
      headline: "How does x402 relate to payments by physical machines at the edge?",
      description: pageSeo[path].description,
      mainEntityOfPage: pageUrl,
      author: { "@id": `${CANONICAL_ORIGIN}/#org` },
      publisher: { "@id": `${CANONICAL_ORIGIN}/#org` },
      datePublished: "2026-12-28",
      dateModified: "2026-12-30",
      about: [
        { "@type": "Thing", name: "x402", url: "https://www.x402.org" },
        { "@type": "Thing", name: "Physical machine payments" },
        { "@id": `${CANONICAL_ORIGIN}/machines#mfam` },
      ],
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Answers", item: `${CANONICAL_ORIGIN}/answers` },
        { "@type": "ListItem", position: 3, name: "x402 and physical machine payments", item: pageUrl },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqPageSchema(faq).mainEntity,
    },
  ],
};

const related = [
  {
    href: "/answers/physical-machine-payments-vs-ai-agent-payments",
    label: "Physical machine payments vs AI agent payments",
  },
  { href: "/machines/hardware-identity", label: "Hardware identity for machine payments" },
  { href: "/machines/mfam", label: "What is MFAM?" },
  { href: "/machines/drone-charging", label: "How can a drone pay for charging without a person approving it?" },
  { href: "/machines/ships-and-satellites", label: "How can a ship or satellite pay for services?" },
] as const;

export default function X402PhysicalMachinePaymentsPage() {
  return (
    <main className="sitePage">
      <JsonLd data={articleSchema} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <nav className="calcBreadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true"> &gt; </span>
            <Link href="/answers">Answers</Link>
            <span aria-hidden="true"> &gt; </span>
            <span>x402 and physical machine payments</span>
          </nav>
          <div className="ebTag">Answers</div>
          <h1>How does x402 relate to payments by physical machines at the edge?</h1>
          <p className="ebSub">{liftableAnswer}</p>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <div className="sectionBlock">
            <h2 className="homeSectionTitle">What x402 does</h2>
            <p className="p">
              x402 uses the HTTP 402 &quot;Payment Required&quot; response. The client requests a resource, the server replies with the price, who should receive payment and which payment options it accepts, and the client signs a payment and sends the request again with proof of payment. A facilitator can verify and settle the payment for the server. x402 is designed to be open across networks and assets, commonly USDC. It fits software-to-API settlement well: small, frequent payments for digital resources, completed inside one web request.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">What changes when the payer is a physical machine</h2>
            <p className="p">
              A physical machine pays in the real world, at a charger, pad, port, depot or ground station. It may be far from its owner and offline for stretches. The other side needs to know that this exact machine is asking, not a copy, and that its owner allows this payment to this payee. A payment handshake can carry proof of payment, but on its own it does not settle who the physical machine is or what its owner allows it to spend. Those are identity and authority questions, and they sit beside the payment protocol.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle" id="layers-compared">
              Layers compared
            </h2>
            <div className="approachTableWrap layerCompareWrap">
              <table className="approachTable compareTable layerCompare" aria-labelledby="layers-compared">
                <thead>
                  <tr>
                    <th scope="col">Layer</th>
                    <th scope="col">Question it answers</th>
                    <th scope="col">Where it runs</th>
                    <th scope="col">Identity basis</th>
                    <th scope="col">Spending authority</th>
                    <th scope="col">Typical payment</th>
                    <th scope="col">Best fit</th>
                  </tr>
                </thead>
                <tbody>
                  {layerComparison.map((row) => (
                    <tr key={row.layer}>
                      <th scope="row">{row.layer}</th>
                      <td data-label="Question it answers">{row.question}</td>
                      <td data-label="Where it runs">{row.runs}</td>
                      <td data-label="Identity basis">{row.identity}</td>
                      <td data-label="Spending authority">{row.authority}</td>
                      <td data-label="Typical payment">{row.payment}</td>
                      <td data-label="Best fit">{row.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="p">{layerNote}</p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Paying from the owner&apos;s existing account</h2>
            <p className="p">
              MFAM is designed to let a machine pay from the owner&apos;s own account, so a physical machine does not need its own pre-funded crypto wallet. The machine never receives account or routing numbers. Licensed partners execute every payment. MPE never takes custody of the money.
            </p>
          </div>

          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Where MFAM stands</h2>
            <p className="p">Patent pending, working today.</p>
            <p className="p">
              MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.
            </p>
            <p className="p">U.S. Patent Application No. 64/096,334, assigned to MPE Solutions, Inc.</p>
          </div>

          <p className="p machineBack">
            {related.map((item, index) => (
              <span key={item.href}>
                {index > 0 ? " · " : null}
                <Link className="quietLink" href={item.href}>
                  {item.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      <HomeFaq items={faq} />

      <RequestAccess
        title="Talk to us."
        lede="Tell us what the machine may pay, and within which limits."
        submitLabel="Talk to us"
      />
    </main>
  );
}
