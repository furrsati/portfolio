/**
 * Who Dani is, as the home page and the one-page CV (/cv, saved as CV_PDF) both say it. One source, so the site and the PDF never disagree.
 * Only facts already public, no prices, no private figures, nothing beyond what he has built.
 */

/** The one-page CV as a file, made from /cv (scripts/cv-pdf.mjs). */
export const CV_PDF = "/dani-zein-cv.pdf";

export const me = {
  name: "Dani Zein",
  title: "AI systems engineer",
  line: "I build the systems companies run on, and put AI into every workflow.",
  summary:
    "Technical lead at Proof of Talk, where I built every system the summit runs on: tickets, the door, badge printing, the team's internal system and the community app. Before that, seven products shipped end to end, from a company run by AI agents to marketplaces live on the App Store and Google Play.",
  place: "Lebanon, working worldwide",
  languages: "English, Arabic, French",
} as const;

export type System = { icon: SystemIcon; title: string; body: string };
export type SystemIcon = "ticket" | "scan" | "printer" | "layout" | "users" | "globe" | "workflow" | "sparkles";

/** Proof of Talk: the role, and each system he built there. */
export const now = {
  company: "Proof of Talk",
  role: "Technical lead",
  where: "Paris and Abu Dhabi",
  intro: "",
  systems: [] as System[],
  link: { label: "proofoftalk.io", href: "https://proofoftalk.io" },
};

/** What he works with, in groups a hiring manager scans. */
export const skills: { group: string; items: string[] }[] = [
  { group: "AI systems", items: ["Agents that plan, build and review", "LLM pipelines that check themselves", "Claude and OpenAI in production", "Automations in plain sentences"] },
  { group: "Product engineering", items: ["Next.js, React, TypeScript", "React Native and Expo", "Node.js, Postgres, Supabase", "Payments, realtime, admin"] },
  { group: "Running it", items: ["Zero-downtime migrations", "SEO and site speed", "Hardware at the door: scanners and printers", "Arabic and right-to-left"] },
];
