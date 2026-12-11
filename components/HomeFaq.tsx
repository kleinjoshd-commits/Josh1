import Link from "next/link";
import { homeFaq, type FaqEntry } from "@/content/faq";

type AnswerLink = { href: string; phrase: string };

function AnswerBody({ answer, link }: { answer: string; link?: AnswerLink }) {
  if (!link) return answer;
  const at = answer.indexOf(link.phrase);
  if (at < 0) return answer;
  return (
    <>
      {answer.slice(0, at)}
      <Link href={link.href}>{link.phrase}</Link>
      {answer.slice(at + link.phrase.length)}
    </>
  );
}

/** Server-rendered. The same array feeds FAQPage JSON-LD. */
export default function HomeFaq({
  items = homeFaq,
  lead,
  more,
  answerLinks,
}: {
  items?: readonly FaqEntry[];
  lead?: string;
  more?: { href: string; label: string };
  answerLinks?: Readonly<Record<string, AnswerLink>>;
}) {
  return (
    <section className="hpFaq" id="questions" aria-labelledby="questions-title">
      <div className="hpWrap">
        <h2 id="questions-title">Questions</h2>
        {lead ? <p className="hpFaqLead">{lead}</p> : null}
        {items.map((item) => (
          <div key={item.question}>
            <h3>{item.question}</h3>
            <p><AnswerBody answer={item.answer} link={answerLinks?.[item.question]} /></p>
          </div>
        ))}
        {more ? (
          <p className="hpFaqLead">
            <Link href={more.href}>{more.label}</Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
