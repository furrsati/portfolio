/**
 * Every case study on the site, in the order the home page shows them.
 *
 * This file is the single list of valid case ids. The per-company pages in
 * content/for/*.json pick 1 to 3 of these ids in their "cases" field, and the
 * build fails if a file names an id that is not here. Ids are stable: rename a
 * product's display name freely, but never change its id.
 *
 * Only facts already public on danizein.me belong here. No prices, no private
 * figures, no invented clients or metrics.
 */

export type CaseStatus = "Live" | "Pre-launch" | "Staging" | "Store-ready" | "Internal";

export type Case = {
  /** Stable kebab-case id, used by content/for/*.json. */
  id: string;
  name: string;
  /** The product's Arabic name, when it has one. */
  nameAr?: string;
  credit: "Own product" | "Client work";
  status: CaseStatus;
  /** Where it runs, in words. */
  platforms: string;
  /** Dani's part in it, one short line. */
  role: string;
  headline: string;
  challenge: string;
  built: string;
  result: string;
  highlights: { title: string; body: string }[];
  /** What Dani did on it. */
  did: string[];
  stack: string[];
  /** Brand colour, used for a quiet glow behind the screenshots. */
  accent: string;
  /** App icon under /public. */
  logo: string;
  /**
   * Screenshots under /public. "web" shots are landscape. "phone" shots are
   * portrait and only their top half is shown, which keeps in-app amounts out
   * of view.
   */
  media: { kind: "web" | "phone"; shots: { src: string; alt: string; width: number; height: number }[] };
  /** A short screen recording, shown with controls and never autoplayed. */
  film?: { src: string; poster: string; label: string };
  /** Shown when there is no public link. */
  note?: string;
  links: { label: string; href: string }[];
};

const phone = (src: string, alt: string, width = 1206, height = 2622) => ({ src, alt, width, height });
const web = (src: string, alt: string, width = 2560, height = 1607) => ({ src, alt, width, height });

export const cases: Case[] = [
  {
    id: "proof-of-talk",
    name: "Proof of Talk",
    credit: "Client work",
    status: "Live",
    platforms: "Web",
    role: "Technical lead: every system it runs on, from applications and passes to the door, badge printing, SEO and the automations",
    headline: "An invitation-only summit at the Louvre, moved off WordPress with one DNS change and zero lost URLs.",
    challenge:
      "An executive summit held inside the Louvre in Paris and Abu Dhabi ran on an ageing WordPress site with about 50 plugins, and every new edition needed a developer.",
    built:
      "A custom Next.js and Supabase platform: application funnels, passes in Apple and Google Wallet, a door app that scans passes and prints badges on label printers, and an admin with a sponsor CRM the team edits as plain sentences.",
    result:
      "Switched over with one DNS change while WordPress stayed up as the rollback. Every old URL still works, and a new edition is now a content task.",
    highlights: [
      { title: "Zero-downtime cutover", body: "Built in parallel, 42 redirects, one DNS switch, nothing lost." },
      { title: "A CRM that runs itself", body: "Sponsor automations the team writes as sentences, run hourly and never twice." },
      { title: "Badges at the door", body: "A scan prints the badge, through a print station that works over the network or by USB." },
    ],
    did: ["Technical lead", "Passes & door", "Badge printing", "Admin & CRM", "Automations", "SEO"],
    stack: ["Next.js", "Supabase", "Postgres", "GSAP", "Resend", "Vercel"],
    accent: "#DCB877",
    logo: "/logos/proof-of-talk.png",
    media: { kind: "web", shots: [web("/work/pot-film-poster.jpg", "The Proof of Talk home page: the Louvre pyramid at sunset under the site's navigation", 1920, 1206)] },
    film: { src: "/work/pot-film.mp4", poster: "/work/pot-film-poster.jpg", label: "The film that plays as you scroll the Proof of Talk site" },
    links: [{ label: "proofoftalk.io", href: "https://proofoftalk.io" }],
  },
  {
    id: "hq",
    name: "HQ",
    credit: "Own product",
    status: "Internal",
    platforms: "Web and Mac",
    role: "Designed and built it, end to end",
    headline: "A software company run by AI agents. They plan, build, review, ship and run the marketing on their own.",
    challenge:
      "Running several AI coding agents by hand means babysitting terminals, answering the same questions twice and losing work when a process dies.",
    built:
      "Claude Code sessions that take a plan, build it, review each other's work, ship it and run the marketing, from a crash-safe queue, on schedules, with shared memory. A supervisor answers what it can and escalates the rest. Around them: a doctor that repairs the system, a review of every error, a Studio that makes and posts reels, and SEO loops, all behind an iOS-quality app.",
    result: "Only the decisions that need a person reach me. Everything else is planned, built, checked and shipped by the agents.",
    highlights: [
      { title: "Supervisor routing", body: "Workers ask the supervisor first; after 10 minutes it escalates to me." },
      { title: "It repairs itself", body: "A doctor watches the system and fixes what breaks, and every error goes through a review." },
      { title: "Marketing on its own", body: "A Studio makes and posts reels, and SEO loops fix the highest-value pages every day." },
      { title: "Guardrails that fail closed", body: "Risky commands are blocked, and anything unreadable is refused." },
    ],
    did: ["Architecture", "AI agents", "Backend", "Realtime", "App design", "Security"],
    stack: ["TypeScript", "Claude", "Fastify", "SQLite", "React", "Electron"],
    accent: "#D4714E",
    logo: "/logos/hq.png",
    media: { kind: "web", shots: [web("/work/hq-1.jpg", "HQ's home screen: the missions agents are working on now, and what they finished today")] },
    note: "Private tool. Walkthrough on request.",
    links: [],
  },
  {
    id: "furrsati",
    name: "Furrsati",
    nameAr: "فرصتي",
    credit: "Own product",
    status: "Live",
    platforms: "iOS, Android and web",
    role: "Product, apps, backend, payments and AI",
    headline: "A freelance marketplace where money moves only when the work is approved.",
    challenge:
      "Freelancers across Lebanon and MENA wait weeks to get paid, and clients pay upfront for work that may never arrive. Nobody trusts the other side with the money.",
    built:
      "A marketplace on iOS, Android and the web. Every milestone is funded into escrow, released when the client approves, and paid out through OMT, Whish or crypto. Chat with voice notes, KYC with the camera, and paid video consultations.",
    result:
      "Live on the App Store and Google Play, in English, French and Arabic, with a 73-page admin that runs disputes, KYC and payouts.",
    highlights: [
      { title: "AI with a safety net", body: "Claude features with a circuit breaker, retries and a cost log on every call." },
      { title: "Escrow to the cent", body: "A payment can only split one way: amount = fee + payout." },
      { title: "Truthful realtime", body: "Chat and payment events go out only after the database commits." },
    ],
    did: ["Product", "iOS & Android", "Backend", "Payments", "Admin", "AI"],
    stack: ["React Native", "Node.js", "Postgres", "Prisma", "Stripe", "Socket.io", "Redis", "Claude"],
    accent: "#FAA21B",
    logo: "/logos/furrsati.png",
    media: {
      kind: "phone",
      shots: [phone("/work/furrsati-1.jpg", "Furrsati's home screen on iPhone, with Ask AI to find someone")],
    },
    links: [
      { label: "furrsati.com", href: "https://furrsati.com" },
      { label: "App Store", href: "https://apps.apple.com/us/app/furrsati-freelance-hire/id6759173862" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.furrsatiltd.freelance" },
    ],
  },
  {
    id: "collabfront",
    name: "Collabfront",
    credit: "Client work",
    status: "Live",
    platforms: "iOS, Android and web",
    role: "Apps, backend, payments and admin",
    headline: "Brands and creators find each other, agree terms and get paid safely.",
    challenge: "Brands need creators they can trust, and creators need to know they'll be paid, whether the deal is cash or product.",
    built:
      "A marketplace for paid campaigns, barter deals and direct bookings, with the payment held in escrow, Stripe subscriptions for brands, and live messaging, all in English, French and Arabic.",
    result: "Live on the App Store and the web, with Arabic running fully right to left, and updates shipped over the air.",
    highlights: [
      { title: "Escrow on bookings", body: "Money is held until the content is delivered and approved." },
      { title: "Arabic, properly", body: "The whole interface mirrors right to left, not just the words." },
      { title: "Safe over-the-air updates", body: "Every update passes a preflight gate before it reaches phones." },
    ],
    did: ["iOS & Android", "Backend", "Payments", "Admin", "Web", "RTL"],
    stack: ["Expo", "React Native", "Express", "Prisma", "Supabase", "Stripe", "Socket.io"],
    accent: "#5656FF",
    logo: "/logos/collabfront.png",
    media: {
      kind: "phone",
      shots: [
        phone("/work/collabfront-2.jpg", "Collabfront on iPhone: starting a new campaign, paid, barter or model shoot"),
        phone("/work/collabfront-1.jpg", "Collabfront on iPhone: top creators and matches for a brand"),
      ],
    },
    links: [
      { label: "collabfront.me", href: "https://collabfront.me" },
      { label: "App Store", href: "https://apps.apple.com/us/app/collabfront/id6760047475" },
    ],
  },
  {
    id: "yalla-trivia",
    name: "Yalla Trivia",
    nameAr: "يلا تريفيا",
    credit: "Client work",
    status: "Pre-launch",
    platforms: "Web and TV",
    role: "Product, game, AI pipeline and platform",
    headline: "A Lebanese game show for the couch, with a question bank that checks its own facts.",
    challenge:
      "Lebanese players had no trivia game that sounded like home. Generic apps use formal Arabic, and static question packs run out.",
    built:
      "A two-team game show on one shared screen, with a 36-card board and charades handed off to a phone by QR. Behind it, an AI engine drafts, de-duplicates and fact-checks questions in Arabic, English and French.",
    result: "7,516 approved questions across 97 sub-themes, each one approved by a person before it can be played. Launching soon.",
    highlights: [
      { title: "An AI that checks itself", body: "Duplicates caught by meaning, facts checked by two model families." },
      { title: "A person approves every question", body: "Nothing reaches a player until it passes every check and someone signs it off." },
      { title: "TV to phone, live", body: "The actor scans a code and reads the word privately on their own phone." },
    ],
    did: ["Product", "Game design", "Frontend", "Backend", "AI pipeline", "Payments"],
    stack: ["Next.js", "Supabase", "Postgres", "Drizzle", "Claude", "Tailwind CSS"],
    accent: "#B61F24",
    logo: "/logos/yalla-trivia.png",
    media: { kind: "web", shots: [web("/work/yalla-1.jpg", "Yalla Trivia on a TV screen", 2560, 1440)] },
    links: [{ label: "yallatrivia.app", href: "https://www.yallatrivia.app" }],
  },
  {
    id: "altamira-village",
    name: "Altamira Village",
    credit: "Client work",
    status: "Staging",
    platforms: "Web",
    role: "Full stack, A to Z",
    headline: "A luxury hotel in Caracas with its own booking system, built for slow, manual payments.",
    challenge:
      "A hotel, spa, casino and shopping complex in Caracas needed a site guests could book from in Spanish or English, even though most payments arrive slowly by Pago Móvil or Zelle.",
    built:
      "The whole thing, A to Z: a bilingual website for rooms, dining, spa and events, a four-step booking flow, a custom booking engine that audits every step, and a Spanish admin panel where staff run reservations, rooms, offers and content.",
    result: "Running on staging and matched to the designer's files down to 652 individual text spans, ready for the hotel's own domain.",
    highlights: [
      { title: "Bookings over slow rails", body: "Pago Móvil and Zelle payments wait in review; every step is audited and emailed." },
      { title: "An admin the staff runs", body: "Reservations, rooms, offers and content, with only valid next steps offered." },
      { title: "Pixel-true, in two languages", body: "Spanish and English with localized URLs, checked against the designer's files." },
    ],
    did: ["Full stack", "Booking engine", "Admin panel", "Bilingual site", "Design fidelity"],
    stack: ["Next.js", "Postgres", "Drizzle", "Neon", "Puppeteer", "Vercel"],
    accent: "#C88A3D",
    logo: "/logos/altamira.png",
    media: { kind: "web", shots: [web("/work/altamira-1.jpg", "The Altamira Village website")] },
    links: [],
  },
  {
    id: "newsgate",
    name: "NewsGate",
    nameAr: "نيوز غيت",
    credit: "Client work",
    status: "Store-ready",
    platforms: "iOS and Android",
    role: "Apps, Arabic and release",
    headline: "An Arabic news app that stays fast on bad networks and a worse API.",
    challenge:
      "A Lebanese news outlet had a website and an API it doesn't control: broken rows, dates without time zones and pagination that drifts.",
    built:
      "A native Arabic reader, right to left throughout, with a breaking-news ticker, sections, video and the live stream, offline bookmarks and breaking-news alerts. Every API row is checked on its own.",
    result: "Store-ready: a 17.6 MB Android release, down from 45 MB, and about 308 tests, some run against the live API.",
    highlights: [
      { title: "Bad data can't blank a screen", body: "A broken story is dropped on its own; the feed stays whole." },
      { title: "Arabic done right", body: "Beirut time, Levantine month names and hand-written plural rules." },
      { title: "Works offline", body: "Saved stories and the feed stay readable with no connection." },
    ],
    did: ["iOS & Android", "Arabic & RTL", "API integration", "Release"],
    stack: ["Expo", "React Native", "TanStack Query", "Zod", "Firebase", "TypeScript"],
    accent: "#FFBF3F",
    logo: "/logos/newsgate.png",
    media: {
      kind: "phone",
      shots: [
        phone("/work/newsgate-2.jpg", "NewsGate on a phone: an Arabic story, right to left", 1161, 2535),
        phone("/work/newsgate-3.jpg", "NewsGate on a phone: the video player", 1170, 2550),
      ],
    },
    links: [{ label: "newsgate.tv", href: "https://www.newsgate.tv" }],
  },
];

/** Every valid case id, in display order. */
export const caseIds: string[] = cases.map((c) => c.id);

export const caseById = (id: string): Case | undefined => cases.find((c) => c.id === id);

export const statusCopy: Record<CaseStatus, string> = {
  Live: "In public hands today",
  "Pre-launch": "Built, not yet public",
  Staging: "Running on a staging address",
  "Store-ready": "Release built, not yet published",
  Internal: "In daily use behind a login",
};
