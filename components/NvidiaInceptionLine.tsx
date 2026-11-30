import { nvidiaInceptionSentence, nvidiaInceptionUrl } from "@/content/mfam";

/** Text-only membership line. The sentence itself is the link. No mark or badge. */
export default function NvidiaInceptionLine({ className }: { className?: string }) {
  return (
    <p className={className}>
      <a className="nvidiaInceptionLink" href={nvidiaInceptionUrl} rel="noopener noreferrer">
        {nvidiaInceptionSentence}
      </a>
    </p>
  );
}
