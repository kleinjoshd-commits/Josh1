/** Public MFAM naming. No person is credited with MFAM here. */

export const mfamByMpe =
  "MFAM (Machine Financial Authority Module) by Modern Pay Engine";

/** Status line for MFAM. Use this wording wherever status is stated. */
export const mfamStatusLine = "Patent pending, working today.";

/** Machines MFAM is designed for, and the one that works today. */
export const mfamDesignedForLine =
  "MFAM is designed for ships, trucks, drones and satellites. It works on a drone today.";

/** The only machine described as running today. Does not repeat "It works on a drone today." */
export const mfamDroneLine =
  "MFAM works on a drone today, paying a charging pad when it lands, and the pad powers on only after a valid signed payment.";

/** Software-first MFAM. No custom hardware to manufacture or add. */
export const mfamSoftwareFirstLine =
  "MFAM is designed to run through existing operations control, telematics, and back-office software, or on the secure hardware a machine already carries where present. There is no custom hardware to manufacture or add to a vehicle, aircraft, or vessel.";

/** Opening definition on /machines/mfam. Approved four sentences, replacing the old definition. */
export const mfamDefinition =
  "MFAM is a system designed to let machines pay for what they use, only within the owner's signed rules, from the owner's own account. MFAM is designed for ships, trucks, drones and satellites. It works on a drone today. Patent pending, working today.";

/** Exact visible membership sentence. The words are the link. No logo or badge. */
export const nvidiaInceptionSentence = "MPE is an NVIDIA Inception member.";

export const nvidiaInceptionUrl = "https://www.nvidia.com/en-us/startups/";

/** Not a live claim. MFAM does not run on NVIDIA hardware today. */
export const mfamJetsonLine =
  "MFAM is designed to run on NVIDIA Jetson at the edge. It does not yet run on NVIDIA hardware.";

/** Honest follow-on. Evaluating only. Not a live deployment. */
export const mfamJetsonNextLine =
  "Next, MPE is evaluating NVIDIA Jetson as MFAM's edge host.";

/** First sentence of the approved custody line. */
export const machinesNoAccountNumbers =
  "Machines never receive account or routing numbers.";

/** Approved three-sentence custody line. Sentence 1 is machinesNoAccountNumbers. */
export const machineCustodyLine =
  `${machinesNoAccountNumbers} MPE never holds funds. Licensed partners execute every payment.`;

/** GTC QR framing on /machines/mfam. Sentence 1 of the custody line is extended to the full three-sentence unit. */
export const mfamQrLead =
  "MFAM, the Machine Financial Authority Module, is a system for identity and authority for machines. It is designed as a guardrail for physical AI and, as designed, for agentic AI at the edge: a machine can pay for what it uses, only within the owner's signed rules, from the owner's own account. No person has to approve each payment. The owner stays in control. " +
  machineCustodyLine +
  " That is how MPE approaches trustworthy AI for machine payments.";

/** Patent citation, where the application is cited. */
export const patentCitation =
  "U.S. Patent Application No. 64/096,334, assigned to MPE Solutions, Inc.";

/** First half of the shared machines paragraph. It does not include the designed-for line. */
export const mfamLimitsLine =
  "Once machines can move value, two questions matter: who are they, and who sets their limits? MFAM, the Machine Financial Authority Module by Modern Pay Engine, is designed to give each satellite, ship or robot its own identity and the authority to pay within its owner's rules, from the owner's own account, with no custom hardware to manufacture or add.";

/** Shared machines paragraph. The designed-for sentence is inside it, so a page that prints this line should not print mfamDesignedForLine again. */
export const mfamVisibleLine = `${mfamLimitsLine} ${mfamDesignedForLine} ${mfamStatusLine}`;

/** Verbatim bio for /company. The company is behind MFAM. */
export const cliffBio =
  "Cliff Beek is Co-Founder and CEO of Modern Pay Engine, the company behind MFAM, the Machine Financial Authority Module. He has spent years leading space and satellite communications companies, including SpaceChain and Cloud Constellation.";

/** Already published on /company. Schema may repeat this URL and no other profile. */
export const cliffLinkedIn = "https://www.linkedin.com/in/cliff-beek-b2163/";

/** Verbatim /company bios. No person is credited with MFAM. */
export const joshBio =
  "Josh Klein is Co-Founder and COO of Modern Pay Engine. He leads MPE's operations, partnerships and business development, and has spent his career building and leading revenue teams and advising early-stage companies across technology, space and manufacturing.";

/** Already published on /company. Schema may repeat this URL and no other profile. */
export const joshLinkedIn = "https://www.linkedin.com/in/kleinjoshd/";

/** Verbatim /company bio. No person is credited with MFAM. */
export const kokRieBio =
  "Kok Rie Ooi is Managing Director, APAC at Modern Pay Engine, based in Singapore. A board advisor and managing partner across deep tech companies, Kok Rie brings expertise in cybersecurity, AI governance, space technology and sustainability, and holds an MBA from Imperial College London.";

/** Already published on /company. Schema may repeat this URL and no other profile. */
export const kokRieLinkedIn =
  "https://www.linkedin.com/in/kok-rie-ooi-%E7%8E%8B%E5%9B%BD%E7%A4%BC-mba-bsc-computing-1a3a551/";

/** Verbatim /company bio. No person is credited with MFAM. */
export const coleBio =
  "Cole Mahoney leads Business Development and Strategic Partnerships at Modern Pay Engine. Cole builds MPE's relationships with banking partners, regional financial institutions and enterprise platforms, drawing on a background in client-focused roles centered on relationships and retention.";

/** Already published on /company. Schema may repeat this URL and no other profile. */
export const coleLinkedIn = "https://www.linkedin.com/in/cole-mahoney-67978b144/";

export const shipsLead =
  "A ship or satellite can pay for services on its own when two things are true: it can prove which machine it is, and it has authority from its owner to pay within set rules. MFAM (Machine Financial Authority Module) by Modern Pay Engine is designed to give a machine both, with no custom hardware to manufacture or add. MFAM is designed to run through existing operations control, telematics, and back-office software, or on the secure hardware a machine already carries where present. The machine's systems ask. MFAM is designed to initiate and sign only the payments that fit the owner's signed rules, and payment is designed to be made from the owner's own funded account. MPE never holds funds.";

export const hardwareLead =
  "A machine that pays needs an identity a charger, pad, or site can trust. MFAM (Machine Financial Authority Module) by Modern Pay Engine is designed to give a machine that identity and to initiate and sign only the payments that fit the owner's signed rules. There is no custom hardware to manufacture or add to a vehicle, aircraft, or vessel. MFAM is designed to bind identity to the secure hardware a machine already carries where present, or to run through existing site, operations control, telematics, and back-office software.";

export const chargingLead =
  "An electric vehicle, robot or drone can pay for its own charging when it can prove which machine it is and has authority from its owner to pay within set rules. MFAM (Machine Financial Authority Module) by Modern Pay Engine (MPE) is designed to give a machine both, with every payment designed to be made from the owner's own account. There is no custom hardware to manufacture or add. For vehicles and robots, MFAM is designed to run through existing operations control, telematics, and back-office software, or on the secure hardware a machine already carries where present.";

export const mfamLead =
  "MFAM is the Machine Financial Authority Module, made by Modern Pay Engine (MPE): identity and authority for machines. MFAM is designed to initiate and sign only the payments that fit the owner's signed rules. Payment is designed to be made from the owner's own account.";

/** Opening answer on /machines/payments. Two sentences. */
export const machinePaymentsLead =
  "A machine payments platform is software designed to let a machine pay from its owner's own account within the owner's rules. Modern Pay Engine (MPE) builds that platform with MFAM (Machine Financial Authority Module), which is designed to sign only the payments that fit the rules the owner sets.";

export const entityLine =
  "Modern Pay Engine (MPE) is MPE Solutions, Inc, at modernpayengine.com. On this site, MFAM always means MPE's Machine Financial Authority Module.";

export const physicalMachinesCategory = "Payments for physical autonomous machines.";

export const physicalMachinesIntro =
  "Payments for physical autonomous machines: identity and authority for machines, from MPE.";

export const addedMachineGuides = [
  {
    href: "/machines/drone-charging",
    title: "How can a drone pay for charging without a person approving it?",
    body: "A drone pays a charging pad within its owner's rules.",
  },
  {
    href: "/answers/physical-machine-payments-vs-ai-agent-payments",
    title: "How are payments for physical autonomous machines different from AI agent payments?",
    body: "Machine identity and owner-set limits, beyond an agent wallet alone.",
  },
] as const;
