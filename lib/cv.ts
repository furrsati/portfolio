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
    "Technical lead at Proof of Talk, where I build every system the summit runs on: applications and passes, the door, badge printing, the team's internal system and the community app. Alongside it, five more products shipped end to end, from a company run by AI agents to marketplaces live on the App Store and Google Play.",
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
  intro:
    "An invitation-only summit inside the Louvre, in Paris and Abu Dhabi: 2,500 attendees and 120+ speakers in Paris in 2026. I build all of its code, from a guest's application to the badge printed at the door.",
  systems: [
    {
      icon: "ticket",
      title: "Applications and passes",
      body: "Guests apply instead of buying a ticket, then get their pass as a QR code, a PDF and in Apple and Google Wallet, with every reminder sent on its own.",
    },
    {
      icon: "scan",
      title: "The door",
      body: "A phone app the hosts scan passes with: find a guest by name, add a walk-in on the spot, and a practice mode for full rehearsals.",
    },
    {
      icon: "printer",
      title: "Badge printing",
      body: "A scan prints the guest's badge. A print station I wrote drives the label printers over the network or by USB, since the Louvre has no Wi-Fi for them.",
    },
    {
      icon: "layout",
      title: "The team's internal system",
      body: "Being built now: one record of every person and company for seven departments, with sales, contracts signed online, invoices, the programme and the pitch competition.",
    },
    {
      icon: "users",
      title: "The community app",
      body: "An app guests add to their home screen: their pass even offline, the agenda, people to meet, meetings and chat, with Face ID sign-in.",
    },
    {
      icon: "globe",
      title: "Website, SEO and automations",
      body: "Moved off WordPress with every URL kept, then grown on Google, with scheduled jobs that send follow-ups, passes and content, and an AI assistant in the admin.",
    },
  ] as System[],
  link: { label: "proofoftalk.io", href: "https://proofoftalk.io" },
};

/** What he works with, in groups a hiring manager scans. */
export const skills: { group: string; items: string[] }[] = [
  { group: "AI systems", items: ["Agents that plan, build and review", "LLM pipelines that check themselves", "Claude in production, with cost caps", "Automations in plain sentences"] },
  { group: "Product engineering", items: ["Next.js, React, TypeScript", "React Native and Expo", "Node.js, Postgres, Supabase", "Payments, realtime, admin"] },
  { group: "Running it", items: ["Zero-downtime migrations", "SEO and site speed", "Door scanning and label printers", "Arabic and right-to-left"] },
];
