import Link from "next/link";
import Nav from "@/components/Nav";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import RequestAccess from "@/components/RequestAccess";
import { answerIndexIntro, answerPages } from "@/content/answers";
import { addedMachineGuides, physicalMachinesCategory } from "@/content/mfam";
import { faqPageSchema, workerAnswerFaq } from "@/content/faq";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/answers");

export default function AnswersPage() {
  return (
    <main className="sitePage">
      <JsonLd data={faqPageSchema(workerAnswerFaq)} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <div className="ebTag">Answers</div>
          <h1>Worker payout answers</h1>
          <p className="ebSub">{answerIndexIntro}</p>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <div className="cardGrid2">
            {answerPages.map((item) => (
              <Link className="panel" href={item.path} key={item.path}>
                <h3 style={{ marginTop: 0 }}>{item.question}</h3>
                <p className="p" style={{ marginTop: 10 }}>{item.description}</p>
                <span className="go">Open</span>
              </Link>
            ))}
          </div>
          <div className="sectionBlock">
            <h2 className="homeSectionTitle">Machine payment answers</h2>
            <div className="cardGrid2">
              <Link className="panel" href="/answers/physical-machine-payments-vs-ai-agent-payments">
                <h3 style={{ marginTop: 0 }}>
                  How are payments for physical autonomous machines different from AI agent payments?
                </h3>
                <p className="p" style={{ marginTop: 10 }}>{physicalMachinesCategory}</p>
                <span className="go">Open</span>
              </Link>
              <Link className="panel" href={addedMachineGuides[0].href}>
                <h3 style={{ marginTop: 0 }}>{addedMachineGuides[0].title}</h3>
                <p className="p" style={{ marginTop: 10 }}>{addedMachineGuides[0].body}</p>
                <span className="go">Open</span>
              </Link>
              <Link className="panel" href="/answers/x402-physical-machine-payments">
                <h3 style={{ marginTop: 0 }}>How does x402 relate to payments by physical machines at the edge?</h3>
                <p className="p" style={{ marginTop: 10 }}>
                  x402 handles HTTP payment requests. Physical machines also need their own identity and owner-set spending authority at the edge.
                </p>
                <span className="go">Open</span>
              </Link>
            </div>
          </div>
          <p className="p machineBack">
            <Link className="quietLink" href="/solutions/platforms">
              Platforms
            </Link>
            {" · "}
            <Link className="quietLink" href="/solutions/businesses">
              Businesses without an app
            </Link>
            {" · "}
            <Link className="quietLink" href="/platform">
              Platform
            </Link>
          </p>
        </div>
      </section>

      <HomeFaq items={workerAnswerFaq} />

      <RequestAccess />
    </main>
  );
}
