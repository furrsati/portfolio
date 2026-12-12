/**
 * Who Dani is, as the home page and the one-page CV (/cv, saved as CV_PDF) both say it. One source, so the site and the PDF never disagree.
 * Lead with his thinking: strategy, architecture, planning and the engineering (Dani, 11 Dec), never with door or ticket chores.
 * What he has done is only what he has built; what he can build for a company is said as an offer, never as past work.
 * His own CV (Dani, 11 Dec, the AWS version) is the truth about his experience, with his own corrections: Furrsati since 2022, freelancing since 2020: nothing beyond it. Only facts already public, no prices, no private figures.
 */

/** The one-page CV as a file, made from /cv (scripts/cv-pdf.mjs). */
export const CV_PDF = "/dani-zein-cv.pdf";

export const me = {
  name: "Dani Zein",
  title: "AI systems engineer",
  line: "I build the systems companies run on, and put AI into every workflow.",
  summary:
    "I turn how a business works into software it can run on: the strategy, the architecture and the code, from the first plan to the day it goes live. Technical lead at Proof of Talk, the summit held inside the Louvre, and the builder of four more products, from a company run by AI agents to marketplaces on the App Store and Google Play.",
  place: "Lebanon, working worldwide",
  languages: "Arabic, English, French, German (basic)",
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

/** His experience, newest first, from his own CV: the one-page CV's main column. */
export type Experience = { role: string; org: string; when: string; where: string; points: string[] };
export const experience: Experience[] = [
  {
    role: "Technical Lead, Web & Platform",
    org: "Proof of Talk",
    when: "Apr 2026 – Present",
    where: "Remote · invitation-only executive summit at the Louvre, Paris and Abu Dhabi",
    points: [
      "Sole owner of the company's technology: strategy, architecture, development, database, hosting, deployments and SEO.",
      "Designed one platform that brought speaker invitations, applications, attendees and sponsors together, replacing scattered outside tools; its CRM runs automations the team writes in plain sentences.",
      "Planned and led the move off a 50-plugin WordPress site to custom Next.js and Supabase: built in parallel, 42 redirects, one DNS switch, no URL lost.",
      "Now designing the company's internal system for seven departments, and a community app for attendees.",
    ],
  },
  {
    role: "Founder & Lead Engineer",
    org: "Furrsati",
    when: "2022 – Present",
    where: "Freelance marketplace for Lebanon and MENA · live on the App Store, Google Play and the web",
    points: [
      "Designed and built the whole platform solo for iOS, Android and web, in English, French and Arabic.",
      "Milestone escrow that splits to the cent, with payouts through OMT, Whish, crypto and Stripe; payment events fire only after the database commits.",
      "Built the internal system the team runs it from, with AI inside: it reads identity documents, matches clients and freelancers, and logs the cost of every call; 700+ freelancers signed up before launch.",
    ],
  },
  {
    role: "Creator",
    org: "HQ, multi-agent AI platform",
    when: "2026 – Present",
    where: "Own product · a self-hosted control room for AI agents",
    points: [
      "Orchestrates Claude and Codex agents across five projects, with a crash-safe task queue, scheduled runs, shared memory and a supervisor agent that escalates only what needs a person.",
      "Its agents run SEO and upkeep across my products, from daily search fixes to error reviews and repairs; its Creative Studio learns a brand's look and tone and makes reels.",
    ],
  },
  {
    role: "Freelance Full-Stack Engineer",
    org: "Client projects",
    when: "2020 – Present",
    where: "Remote, worldwide",
    points: [
      "Collabfront: creator and brand marketplace with escrow, subscriptions and a fully right-to-left Arabic interface, live on the App Store.",
      "Yalla Trivia: an admin with an AI engine that drafts, de-duplicates by meaning and fact-checks questions with two model families: 7,516 human-approved questions in 3 languages.",
      "NRG Tools: bilingual store, brand site and an ERP dashboard for sales, P&L, VAT and stock, kept in sync with their own database.",
      "Also: e-commerce for Autre Paris and a delivery app in Kano, Nigeria.",
    ],
  },
  {
    role: "Founder",
    org: "Glide",
    when: "Nov 2026 – Present",
    where: "Creative agency for motion-graphics videos and animated websites, powered by HQ's Creative Studio",
    points: [],
  },
];

export const education: { what: string; where: string; when: string }[] = [
  { what: "BSc Information Technology Management", where: "Lebanese American University (LAU)", when: "2025" },
  { what: "Lebanese Baccalaureate", where: "Deutsche Schule Beirut", when: "2021" },
];

export const award = { what: "Winner, FMIC Pitch Competition", body: "LAU's Fouad Makhzoumi Innovation Center, for Furrsati" };

/** Skills, grouped as his CV groups them. */
export type Skill = { group: string; items: string };
export const skills: Skill[] = [
  { group: "AI", items: "Multi-agent orchestration, supervisor agents, agent memory, LLM reliability (circuit breakers, retries, cost tracking), AI fact-checking, Claude, Codex" },
  { group: "Engineering", items: "TypeScript, React, Next.js, React Native, Expo, Node.js, Fastify, PostgreSQL, Prisma, Drizzle, Supabase, Redis, Stripe" },
  { group: "Delivery", items: "Vercel, DNS, zero-downtime migrations, App Store and Google Play releases, Git" },
  { group: "Business", items: "Product strategy, planning, go-to-market, pitching" },
];
