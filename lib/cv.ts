/**
 * Who Dani is, as the home page and the one-page CV (/cv, saved as CV_PDF) both say it. One source, so the site and the PDF never disagree.
 * Lead with his thinking: strategy, architecture, planning and the engineering (Dani, 11 Dec), never with door or ticket chores.
 * What he has done is only what he has built; what he can build for a company is said as an offer, never as past work.
 * Only facts already public, no prices, no private figures.
 */

/** The one-page CV as a file, made from /cv (scripts/cv-pdf.mjs). */
export const CV_PDF = "/dani-zein-cv.pdf";

export const me = {
  name: "Dani Zein",
  title: "AI systems engineer",
  line: "I build the systems companies run on, and put AI into every workflow.",
  summary:
    "I turn how a business works into software it can run on: the strategy, the architecture and the code, from the first plan to the day it goes live. Technical lead at Proof of Talk, the summit held inside the Louvre, and the builder of five more products, from a company run by AI agents to marketplaces on the App Store and Google Play.",
  place: "Lebanon, working worldwide",
  languages: "English, Arabic, French",
} as const;

export type Icon = "compass" | "layers" | "building" | "phone" | "growth" | "sparkles" | "bot" | "plug" | "app" | "flow" | "map";
export type Item = { icon: Icon; title: string; body: string };

/** Proof of Talk: the role, and what he owns there. */
export const now = {
  company: "Proof of Talk",
  role: "Technical lead",
  where: "Paris and Abu Dhabi",
  intro:
    "An invitation-only summit inside the Louvre, in Paris and Abu Dhabi: 2,500 attendees and 120+ speakers in Paris in 2026. As technical lead I own its technology: the strategy, the architecture and the code.",
  systems: [
    {
      icon: "compass",
      title: "Strategy and architecture",
      body: "I planned the move from a WordPress site with about 50 plugins to one custom platform, chose the stack, and staged the switch so not one page was lost.",
    },
    {
      icon: "layers",
      title: "One platform, end to end",
      body: "Applications, digital passes, sponsors, speakers and the admin run on one system I designed, from a guest's first click to their arrival on the day.",
    },
    {
      icon: "building",
      title: "The company's operating system",
      body: "Designing and building the internal platform the whole team will run on: seven departments, one record of every person and company, sales and invoicing built in.",
    },
    {
      icon: "phone",
      title: "A product for the community",
      body: "An app for attendees to plan their days, meet the right people and keep their pass with them, designed as a product of its own.",
    },
    {
      icon: "growth",
      title: "Growth that runs itself",
      body: "A daily SEO routine, tracking of how ChatGPT, Claude and Gemini describe the summit, and scheduled jobs that publish and follow up on their own.",
    },
    {
      icon: "sparkles",
      title: "AI where it pays",
      body: "An AI assistant inside the team's admin, with a monthly spending cap, so AI helps every day without surprise costs.",
    },
  ] as Item[],
  link: { label: "proofoftalk.io", href: "https://proofoftalk.io" },
};

/** What he can build for a company: offers, not claims of past work. */
export const offers: Item[] = [
  { icon: "bot", title: "AI agents for your operations", body: "Agents that take on real work, like research, drafting, triage and follow-ups, with a person approving what matters." },
  { icon: "plug", title: "AI inside the tools you use", body: "AI connected to your CRM, inbox, documents and data, so routine work runs on its own." },
  { icon: "building", title: "Internal systems", body: "The one place your team works from: clients, sales, contracts, invoicing, scheduling and reporting." },
  { icon: "app", title: "Products for your customers", body: "Web and mobile apps with payments and an admin, built to launch and built to grow." },
  { icon: "flow", title: "Automation and data", body: "Integrations, scheduled jobs and dashboards that keep every number true without anyone copying it by hand." },
  { icon: "map", title: "AI strategy and roadmap", body: "Where AI pays off first, what to build, buy or skip, and a plan your team can follow." },
];

/** How he works: thinking and planning first, then the build. */
export const steps: { title: string; body: string }[] = [
  { title: "Understand", body: "How the business really works, who it serves and the numbers that matter." },
  { title: "Plan", body: "The architecture, a staged roadmap, the risks, and what done means." },
  { title: "Build", body: "Working software every week, on a link you can open any time." },
  { title: "Launch and improve", body: "A calm switch with a way back, then measured and made better." },
];

/** The tools, in one line. */
export const stack = "TypeScript · Next.js · React · React Native · Node.js · Postgres · Supabase · Claude · Stripe · Vercel";
