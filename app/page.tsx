import Image from "next/image";
import { ArrowUpRight, Download, Globe, LayoutDashboard, Printer, ScanLine, Sparkles, Ticket, Users, Workflow } from "lucide-react";
import ContactLinks from "@/components/ContactLinks";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import Nav from "@/components/Nav";
import { cases, statusCopy } from "@/lib/cases";
import { CV_PDF, me, now, skills, type SystemIcon } from "@/lib/cv";
import { contact, siteUrl } from "@/lib/site";

const wrap = "mx-auto w-full max-w-[1080px] px-[max(1.25rem,env(safe-area-inset-left))] md:px-8";
const label = "text-[13px] font-semibold uppercase tracking-[0.08em] text-text-3";
const h2 = "display mt-3 text-[clamp(1.9rem,4vw,2.75rem)] font-semibold";

const icons: Record<SystemIcon, typeof Ticket> = {
  ticket: Ticket,
  scan: ScanLine,
  printer: Printer,
  layout: LayoutDashboard,
  users: Users,
  globe: Globe,
  workflow: Workflow,
  sparkles: Sparkles,
};

const pot = cases.find((c) => c.id === "proof-of-talk")!;
const others = cases.filter((c) => c.id !== "proof-of-talk");

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: me.name,
  url: siteUrl,
  email: `mailto:${contact.email}`,
  jobTitle: me.title,
  worksFor: { "@type": "Organization", name: now.company, url: now.link.href },
  address: { "@type": "PostalAddress", addressCountry: "LB" },
  knowsLanguage: ["en", "ar", "fr"],
  sameAs: [contact.linkedin, contact.github],
};

export default function Home() {
  return (
    <>
      <Nav />

      <main id="top">
        {/* Who */}
        <section aria-labelledby="hero-title" className={`${wrap} pb-16 pt-[calc(7.5rem+env(safe-area-inset-top))] md:pb-24 md:pt-40`}>
          <p className="rise text-[15px] font-medium text-text-3">
            {me.name} · {me.title}
          </p>
          <h1 id="hero-title" className="display rise mt-4 max-w-[18ch] text-[clamp(2.5rem,6.6vw,4.9rem)] font-semibold [animation-delay:60ms]">
            {me.line}
          </h1>
          <p className="rise mt-6 max-w-[60ch] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-[1.55] text-text-2 [animation-delay:120ms] [text-wrap:pretty]">
            {me.summary}
          </p>
          <div className="no-print rise mt-8 flex flex-wrap gap-3 [animation-delay:180ms]">
            <a
              href={CV_PDF}
              download
              className="inline-flex h-12 items-center gap-2 rounded-full bg-text px-6 text-[16px] font-medium text-paper transition-opacity hover:opacity-90 active:opacity-80"
            >
              <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full border border-line-strong bg-card px-6 text-[16px] font-medium text-text transition-colors hover:bg-black/[0.03] active:bg-black/[0.05]"
            >
              Get in touch
            </a>
          </div>
          <dl className="rise mt-12 grid grid-cols-1 gap-x-10 gap-y-4 border-t border-line pt-6 text-[15px] sm:grid-cols-3 [animation-delay:240ms]">
            <div>
              <dt className="text-text-3">Now</dt>
              <dd className="mt-0.5 text-text">
                {now.role}, {now.company}
              </dd>
            </div>
            <div>
              <dt className="text-text-3">Based</dt>
              <dd className="mt-0.5 text-text">{me.place}</dd>
            </div>
            <div>
              <dt className="text-text-3">Languages</dt>
              <dd className="mt-0.5 text-text">{me.languages}</dd>
            </div>
          </dl>
        </section>

        {/* Now: Proof of Talk */}
        <section id="now" aria-labelledby="now-title" className={`${wrap} pb-20 md:pb-28`}>
          <article className="reveal overflow-hidden rounded-[28px] border border-line bg-card shadow-[0_1px_2px_rgba(0,0,0,.04),0_12px_40px_-16px_rgba(0,0,0,.12)]">
            <div className="relative aspect-[16/7] w-full bg-sunk">
              <Image
                src={pot.film?.poster ?? pot.media.shots[0].src}
                alt="The Louvre pyramid at sunset, on the Proof of Talk site"
                fill
                priority
                sizes="(min-width: 1080px) 1016px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 md:p-10">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <Logo src={pot.logo} name={pot.name} size={44} />
                <div className="min-w-0">
                  <p className={label}>Now · {now.where}</p>
                  <h2 id="now-title" className="mt-1 text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.025em]">
                    {now.role}, {now.company}
                  </h2>
                </div>
                <a
                  href={now.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-auto inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-4 text-[14px] text-text-2 transition-colors hover:text-text"
                >
                  {now.link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
              <p className="mt-6 max-w-[62ch] text-[17px] leading-[1.6] text-text-2 [text-wrap:pretty]">{now.intro}</p>

              <ul className="mt-8 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                {now.systems.map((s) => {
                  const Icon = icons[s.icon];
                  return (
                    <li key={s.title} className="bg-card p-5 md:p-6">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-sunk text-accent">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-[16px] font-semibold tracking-[-0.01em]">{s.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-[1.55] text-text-2 [text-wrap:pretty]">{s.body}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        </section>

        {/* Before: everything else he shipped */}
        <section id="work" aria-labelledby="work-title" className={`${wrap} pb-20 md:pb-28`}>
          <p className={`${label} reveal`}>Also built</p>
          <h2 id="work-title" className={`${h2} reveal`}>
            {others.length} more products, end to end.
          </h2>
          <ul className="reveal mt-8 divide-y divide-line overflow-hidden rounded-[24px] border border-line bg-card">
            {others.map((c) => {
              const link = c.links[0];
              return (
                <li key={c.id} className="flex gap-4 p-5 md:gap-6 md:p-6">
                  <Logo src={c.logo} name={c.name} size={48} className="mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{c.name}</h3>
                      <p className="text-[14px] text-text-3">
                        {c.credit} · {c.platforms} · <span title={statusCopy[c.status]}>{c.status}</span>
                      </p>
                    </div>
                    <p className="mt-1.5 text-[15px] leading-[1.55] text-text [text-wrap:pretty]">{c.headline}</p>
                    <p className="mt-1 text-[14px] leading-[1.5] text-text-3">{c.role}</p>
                  </div>
                  {link && (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${c.name}: ${link.label}`}
                      className="no-print hidden h-10 shrink-0 items-center gap-1.5 self-center rounded-full border border-line px-4 text-[14px] text-text-2 transition-colors hover:text-text sm:inline-flex"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* What he works with */}
        <section aria-labelledby="skills-title" className={`${wrap} pb-20 md:pb-28`}>
          <p className={`${label} reveal`}>What I bring</p>
          <h2 id="skills-title" className={`${h2} reveal`}>
            From the first idea to the system people use every day.
          </h2>
          <div className="reveal mt-8 grid gap-4 md:grid-cols-3">
            {skills.map((g) => (
              <div key={g.group} className="rounded-[24px] border border-line bg-card p-6">
                <h3 className="text-[16px] font-semibold tracking-[-0.01em]">{g.group}</h3>
                <ul className="mt-3 space-y-2 text-[15px] leading-[1.5] text-text-2">
                  {g.items.map((i) => (
                    <li key={i} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className={`${wrap} pb-24 md:pb-32`}>
          <div className="reveal rounded-[28px] bg-text p-8 text-paper md:p-12">
            <h2 id="contact-title" className="display text-[clamp(2rem,4.6vw,3.25rem)] font-semibold">
              Let’s build what your company runs on.
            </h2>
            <p className="mt-4 max-w-[48ch] text-[17px] leading-[1.55] text-paper/70">
              A contract or a role, remote or on site. I reply in English, Arabic or French.
            </p>
            <div className="mt-8 [&_a]:border-white/15 [&_a]:bg-white/[0.06] [&_a]:text-paper [&_button]:border-white/25 [&_button]:bg-white/10 [&_button]:text-paper">
              <ContactLinks />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      {/* Structured data: static, built from our own constants. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
