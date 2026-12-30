import Image from "next/image";
import HomeFaq from "@/components/HomeFaq";
import JsonLd from "@/components/JsonLd";
import Nav from "@/components/Nav";
import NvidiaInceptionLine from "@/components/NvidiaInceptionLine";
import RequestAccess from "@/components/RequestAccess";
import {
  b2bMfamBridge,
  b2bOutcomes,
  jpmorganProofPoint,
  marketingSettlementLine,
  nonBankDisclosure,
  siteOpening,
} from "@/content/claims";
import { companyFaq, faqPageSchema } from "@/content/faq";
import {
  cliffBio,
  cliffLinkedIn,
  coleBio,
  coleLinkedIn,
  joshBio,
  joshLinkedIn,
  kokRieBio,
  kokRieLinkedIn,
} from "@/content/mfam";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("/company");

type TeamMember = {
  name: string;
  title: string;
  photo: string;
  linkedin: string;
  bio?: string;
};

const team: TeamMember[] = [
  {
    name: "Cliff Beek",
    title: "Co-Founder and CEO",
    photo: "/CliffBeekMPE.png",
    linkedin: cliffLinkedIn,
    bio: cliffBio,
  },
  {
    name: "Josh Klein",
    title: "Co-Founder and COO",
    photo: "/JoshKleinMPE.png",
    linkedin: joshLinkedIn,
    bio: joshBio,
  },
  {
    name: "Kok Rie Ooi",
    title: "Managing Director, APAC",
    photo: "/KokRieOoiMPE.png",
    linkedin: kokRieLinkedIn,
    bio: kokRieBio,
  },
  {
    name: "Cole Mahoney",
    title: "Business Development and Strategic Partnerships",
    photo: "/ColeMahoneyMPE.png",
    linkedin: coleLinkedIn,
    bio: coleBio,
  },
  {
    name: "Naulissa Tuza",
    title: "Financial Analyst & Investor Relations",
    photo: "/NaulissaTuzaMPE.png",
    linkedin: "https://www.linkedin.com/in/naulissatuza/",
  },
];

export default function CompanyPage() {
  return (
    <main className="sitePage">
      <JsonLd data={faqPageSchema(companyFaq)} />
      <Nav />

      <section className="emeraldBand">
        <div className="ebWrap">
          <div className="ebTag">Company</div>
          <h1>MPE builds the software and never holds funds.</h1>
          <p className="ebSub">{siteOpening}</p>
          <p className="ebSub">
            {b2bOutcomes} {b2bMfamBridge}
          </p>
          <p className="ebSub">{marketingSettlementLine}</p>
          <NvidiaInceptionLine className="ebSub" />
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <h2 className="homeSectionTitle">The people building MPE.</h2>
          <div className="aboutTeamGrid">
            {team.map((m) => (
              <article
                key={m.name}
                className={m.bio ? "panel aboutTeamCard aboutTeamCardBio" : "panel aboutTeamCard"}
              >
                <div className="aboutTeamPhotoFrame">
                  <Image
                    src={m.photo}
                    alt={m.name}
                    width={480}
                    height={480}
                    className="aboutTeamPhoto"
                  />
                </div>
                <h3 className="aboutTeamName">{m.name}</h3>
                <p className="p aboutTeamRole">{m.title}</p>
                {m.bio ? <p className="aboutTeamBio">{m.bio}</p> : null}
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aboutTeamLinkedin"
                  aria-label={`${m.name} on LinkedIn`}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="deckLight">
        <div className="container deckInner">
          <h2 className="homeSectionTitle">Company background</h2>
          <p className="p">{jpmorganProofPoint}</p>
        </div>
      </section>

      <HomeFaq items={companyFaq} />

      <RequestAccess />

      <section className="companyEntity" aria-label="Company identity">
        <div className="container">
          <p className="companyEntityLine">
            Modern Pay Engine (MPE) is operated by MPE Solutions, Inc. (Washington, DC) and its Singapore affiliate, MPE Solutions Pte. Ltd.
          </p>
          <p className="companyEntityNote">
            MPE Solutions, Inc. is not affiliated with other companies that use the name MPE Solutions. {nonBankDisclosure}
          </p>
          <p className="companyEntityLegal">
            MPE Solutions, Inc. is a Delaware corporation formed November 4, 2025. D-U-N-S Number 150001614. MPE Solutions Pte. Ltd. was incorporated in Singapore on September 15, 2026.
          </p>
        </div>
      </section>
    </main>
  );
}
