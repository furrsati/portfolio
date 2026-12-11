import { ArrowRight } from "lucide-react";
import CaseCard from "@/components/CaseCard";
import ContactForm from "@/components/ContactForm";
import ContactLinks from "@/components/ContactLinks";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import Nav from "@/components/Nav";
import { caseById, cases } from "@/lib/cases";
import { contact, siteUrl } from "@/lib/site";

const wrap = "mx-auto w-full max-w-[1280px] px-[max(1.25rem,env(safe-area-inset-left))] md:px-10";
const eyebrow = "text-[14px] font-medium tracking-[0.01em] text-text-3";
const h2 = "display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold";

/** What I build, each one proven by a case below. */
const capabilities: { title: string; body: string; seen: string[] }[] = [
  {
    title: "Agents that do the work",
    body: "Teams of AI agents that plan, build, review and ship, with a supervisor deciding what needs a person.",
    seen: ["hq"],
  },
  {
    title: "AI inside your workflow",
    body: "Automations your team writes as plain sentences, running on a schedule and never twice.",
    seen: ["proof-of-talk"],
  },
  {
    title: "AI that checks itself",
    body: "Duplicates caught by meaning, facts checked by two model families, and a person approving before anything goes live.",
    seen: ["yalla-trivia"],
  },
  {
    title: "AI that holds up in production",
    body: "Timeouts, fallbacks, a circuit breaker, retries and a cost log on every call.",
    seen: ["furrsati"],
  },
  {
    title: "The whole system around it",
    body: "Web, iOS and Android, backend, payments and admin, built as one system and handed to your team.",
    seen: ["furrsati", "collabfront", "altamira-village"],
  },
  {
    title: "Moves without downtime",
    body: "An old system rebuilt beside the live one and switched with one DNS change, every URL kept.",
    seen: ["proof-of-talk"],
  },
];

const steps: { name: string; body: string }[] = [
  { name: "Scope", body: "We agree what has to work, what can wait and what done means. You get a written scope and a dated first milestone." },
  { name: "Build", body: "I work on a staging link you can open any time. You see working software every week, not slides." },
  { name: "Ship", body: "Launch day, store review or a DNS cutover. I run it, and the old version stays ready as the rollback." },
  { name: "Hand over", body: "The admin, the docs and the access are yours. Your team runs it day to day without calling me." },
];

const live = cases.filter((c) => c.status === "Live").length;
const own = cases.filter((c) => c.credit === "Own product").length;
const [pot, hq, ...more] = cases;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dani Zein",
  url: siteUrl,
  email: `mailto:${contact.email}`,
  jobTitle: "Full-stack developer, AI systems",
  address: { "@type": "PostalAddress", addressCountry: "LB" },
  knowsLanguage: ["en", "ar", "fr"],
  sameAs: [contact.linkedin, contact.github],
};

export default function Home() {
  return (
    <>
      <a
        href="#work"
        className="sr-only z-[80] rounded-full bg-text px-4 py-2 text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to the work
      </a>
      <Nav />

      <main id="top">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(48% 55% at 78% 18%, rgba(250,162,27,.13), transparent 70%), radial-gradient(40% 45% at 100% 85%, rgba(86,86,255,.10), transparent 70%), radial-gradient(35% 40% at 10% 0%, rgba(220,184,119,.07), transparent 70%)",
            }}
          />
          <div className={`${wrap} relative pb-20 pt-[calc(8rem+env(safe-area-inset-top))] md:pb-28 md:pt-44 lg:pt-48`}>
            <p className={`${eyebrow} rise`}>Dani Zein · AI systems, end to end</p>
            <h1
              id="hero-title"
              className="display rise mt-5 max-w-[16ch] text-[clamp(2.6rem,8.4vw,6.75rem)] font-semibold [animation-delay:80ms]"
            >
              I build AI systems for any company, and put AI into any workflow.
            </h1>
            <p className="rise mt-7 max-w-[54ch] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.5] text-text-2 [animation-delay:160ms] [text-wrap:pretty]">
              Agents that do real work, AI inside the tools your team already uses, and the platform around them: designed,
              built and run in production. For a company of any size, as a contract or a role.
            </p>

            <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:240ms]">
              <a
                href="#work"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-text px-6 text-[16px] font-medium text-black transition-opacity hover:opacity-90 active:opacity-80"
              >
                See the work
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-[16px] font-medium text-text transition-colors hover:bg-white/[0.06] active:bg-white/10"
              >
                Get in touch
              </a>
            </div>

            <div className="rise mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:gap-6 [animation-delay:320ms]">
              <ul className="flex -space-x-2" aria-label="The seven products">
                {cases.map((c) => (
                  <li key={c.id} className="rounded-[24%] ring-2 ring-black">
                    <Logo src={c.logo} name={c.name} size={36} />
                  </li>
                ))}
              </ul>
              <p className="text-[15px] leading-snug text-text-2">
                <span className="text-text">{cases.length} products shipped.</span> {live} live on the App Store, Google Play and the web.
                <br className="hidden sm:block" /> Lebanon, working worldwide, in English, Arabic or French.
              </p>
            </div>
          </div>
        </section>

        {/* What I build */}
        <section aria-labelledby="build-title" className="border-t border-line py-24 md:py-32">
          <div className={wrap}>
            <div className="reveal max-w-[44rem]">
              <p className={eyebrow}>What I build</p>
              <h2 id="build-title" className={`${h2} mt-4`}>
                Any system, for any company.
              </h2>
              <p className="mt-6 text-[clamp(1.05rem,1.4vw,1.2rem)] leading-[1.55] text-text-2 [text-wrap:pretty]">
                From one automation to a whole platform. Each of these is already at work in the products below.
              </p>
            </div>

            <ul className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((cap, i) => (
                <li key={cap.title} className="reveal flex flex-col bg-black p-7 md:p-9" style={{ ["--delay" as string]: `${(i % 3) * 70}ms` }}>
                  <h3 className="text-[19px] font-semibold tracking-[-0.015em]">{cap.title}</h3>
                  <p className="mt-3 flex-1 text-[16px] leading-[1.55] text-text-2 [text-wrap:pretty]">{cap.body}</p>
                  <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-text-3">
                    <span>Seen in</span>
                    {cap.seen.map((id) => {
                      const c = caseById(id)!;
                      return (
                        <a key={id} href={`#${id}`} className="inline-flex items-center gap-1.5 text-text-2 transition-colors hover:text-text">
                          <Logo src={c.logo} name="" size={18} />
                          {c.name}
                        </a>
                      );
                    })}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Work */}
        <section id="work" aria-labelledby="work-title" className="border-t border-line py-24 md:py-32">
          <div className={wrap}>
            <div className="reveal max-w-[44rem]">
              <p className={eyebrow}>Selected work</p>
              <h2 id="work-title" className={`${h2} mt-4`}>
                {cases.length} products shipped.
              </h2>
              <p className="mt-6 text-[clamp(1.05rem,1.4vw,1.2rem)] leading-[1.55] text-text-2 [text-wrap:pretty]">
                {own} are my own, {cases.length - own} I built for clients. The deepest first: the summit where I am the technical
                lead, then the company I run with AI agents.
              </p>
            </div>

            <div className="mt-14 grid gap-8 md:gap-12">
              <CaseCard c={pot} />
              <CaseCard c={hq} />
            </div>

            <h3 className="reveal mt-24 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.025em] md:mt-32">More products</h3>
            <div className="mt-8 grid gap-8 md:gap-12">
              {more.map((c) => (
                <CaseCard key={c.id} c={c} />
              ))}
            </div>
          </div>
        </section>

        {/* How I work */}
        <section id="how" aria-labelledby="how-title" className="border-t border-line py-24 md:py-32">
          <div className={wrap}>
            <div className="reveal max-w-[44rem]">
              <p className={eyebrow}>How I work</p>
              <h2 id="how-title" className={`${h2} mt-4`}>
                One accountable person, start to finish.
              </h2>
              <p className="mt-6 text-[clamp(1.05rem,1.4vw,1.2rem)] leading-[1.55] text-text-2 [text-wrap:pretty]">
                From the first call to launch day, you always know what’s done and what’s next. AI does real work, and a person
                approves what matters.
              </p>
            </div>

            <ol className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.name} className="reveal bg-black p-7 md:p-9" style={{ ["--delay" as string]: `${i * 70}ms` }}>
                  <span className="text-[13px] tabular-nums text-text-3">0{i + 1}</span>
                  <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.015em]">{s.name}</h3>
                  <p className="mt-3 text-[16px] leading-[1.55] text-text-2 [text-wrap:pretty]">{s.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="reveal rounded-[28px] border border-line p-7 md:p-9">
                <h3 className="text-[19px] font-semibold tracking-[-0.015em]">As a contract</h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-text-2 [text-wrap:pretty]">
                  A system scoped, built and handed over, or AI added to the workflows you already run.
                </p>
              </div>
              <div className="reveal rounded-[28px] border border-line p-7 md:p-9" style={{ ["--delay" as string]: "70ms" }}>
                <h3 className="text-[19px] font-semibold tracking-[-0.015em]">As a role</h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-text-2 [text-wrap:pretty]">
                  Building and leading AI systems inside your team, for the long run.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line py-24 md:py-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(45% 50% at 15% 30%, rgba(250,162,27,.08), transparent 70%)" }}
          />
          <div className={`${wrap} relative grid gap-14 lg:grid-cols-2 lg:gap-20`}>
            <div className="reveal">
              <p className={eyebrow}>Contact</p>
              <h2 id="contact-title" className={`${h2} mt-4 max-w-[13ch]`}>
                Have a system to build, or a role to fill?
              </h2>
              <p className="mt-6 max-w-[44ch] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-[1.55] text-text-2 [text-wrap:pretty]">
                Tell me what has to work. I reply in English, Arabic or French.
              </p>
              <div className="mt-10">
                <ContactLinks />
              </div>
              <p className="mt-8 max-w-[44ch] text-[14px] leading-relaxed text-text-3">
                No testimonials here. Ask, and I’ll introduce you to the people I built for.
              </p>
            </div>
            <div className="reveal rounded-[28px] border border-line bg-card p-6 md:p-9" style={{ ["--delay" as string]: "80ms" }}>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
