import Image from "next/image";
import { AppWindow, ArrowUpRight, Bot, Building2, Compass, Download, Layers, Map as MapIcon, Plug, Smartphone, Sparkles, TrendingUp, Workflow } from "lucide-react";
import ContactLinks from "@/components/ContactLinks";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import Nav from "@/components/Nav";
import { cases, statusCopy, type Case } from "@/lib/cases";
import { award, CV_PDF, education, me, now, offers, stack, steps, type Icon as IconName, type Item } from "@/lib/cv";
import { contact, siteUrl } from "@/lib/site";

const wrap = "mx-auto w-full max-w-[1120px] px-[max(1.25rem,env(safe-area-inset-left))] md:px-8";
const label = "text-[13px] font-semibold uppercase tracking-[0.08em] text-text-3";
const h2 = "display mt-3 text-[clamp(2rem,4.4vw,3.1rem)] font-semibold";

/** Each item's icon, on an iOS system colour. */
const icons: Record<IconName, { Icon: typeof Bot; color: string }> = {
  compass: { Icon: Compass, color: "#FF9500" },
  layers: { Icon: Layers, color: "#007AFF" },
  building: { Icon: Building2, color: "#5856D6" },
  phone: { Icon: Smartphone, color: "#FF2D55" },
  growth: { Icon: TrendingUp, color: "#34C759" },
  sparkles: { Icon: Sparkles, color: "#AF52DE" },
  bot: { Icon: Bot, color: "#FF9500" },
  plug: { Icon: Plug, color: "#30B0C7" },
  app: { Icon: AppWindow, color: "#007AFF" },
  flow: { Icon: Workflow, color: "#34C759" },
  map: { Icon: MapIcon, color: "#FF2D55" },
};

/** One item: its coloured icon, a title and a line. */
function Tile({ item, className }: { item: Item; className: string }) {
  const { Icon, color } = icons[item.icon];
  return (
    <li className={className}>
      <span
        className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.25)]"
        style={{ background: `linear-gradient(180deg, ${color}E6, ${color})` }}
      >
        <Icon className="h-[21px] w-[21px]" strokeWidth={2} aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.015em]">{item.title}</h3>
      <p className="mt-1.5 text-[15px] leading-[1.55] text-text-2 [text-wrap:pretty]">{item.body}</p>
    </li>
  );
}

const pot = cases.find((c) => c.id === "proof-of-talk")!;
/** Furrsati, Collabfront and Yalla Trivia first (Dani, 11 Dec), then HQ, the engine behind them. */
const others = ["furrsati", "collabfront", "yalla-trivia", "hq"].map((id) => cases.find((c) => c.id === id)!);
const live = cases.filter((c) => c.status === "Live").length;

/** Only numbers already public. */
const numbers: { n: string; what: string }[] = [
  { n: String(cases.length), what: "products shipped, end to end" },
  { n: String(live), what: "live in public hands today" },
  { n: "2", what: "summits at the Louvre, Paris and Abu Dhabi" },
  { n: "4", what: "languages: Arabic, English, French, German" },
];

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
        <section aria-labelledby="hero-title" className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(42% 50% at 88% 12%, rgba(255,149,0,.13), transparent 70%), radial-gradient(38% 46% at 70% 0%, rgba(255,45,85,.08), transparent 70%), radial-gradient(40% 50% at 100% 60%, rgba(88,86,214,.08), transparent 70%)",
            }}
          />
          <div className={`${wrap} relative pb-16 pt-[calc(7.5rem+env(safe-area-inset-top))] md:pb-24 md:pt-40`}>
            <p className="rise inline-flex items-center gap-2 rounded-full border border-line bg-card/80 py-1.5 pl-1.5 pr-3.5 text-[14px] font-medium text-text-2 backdrop-blur">
              <Logo src={pot.logo} name="" size={22} />
              {now.role} at {now.company}
            </p>
            <h1 id="hero-title" className="display rise mt-6 max-w-[17ch] text-[clamp(2.7rem,7.4vw,5.6rem)] font-semibold [animation-delay:60ms]">
              I build the systems companies run on, and put AI into{" "}
              <span className="bg-[linear-gradient(100deg,#FF9500_0%,#FF2D55_45%,#5856D6_100%)] bg-clip-text text-transparent">every workflow.</span>
            </h1>
            <p className="rise mt-7 max-w-[60ch] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-[1.55] text-text-2 [animation-delay:120ms] [text-wrap:pretty]">
              {me.summary}
            </p>
            <div className="no-print rise mt-9 flex flex-wrap gap-3 [animation-delay:180ms]">
              <a
                href={CV_PDF}
                download
                className="inline-flex h-12 items-center gap-2 rounded-full bg-text px-6 text-[16px] font-medium text-paper shadow-[0_8px_24px_-10px_rgba(0,0,0,.5)] transition-transform hover:-translate-y-px active:translate-y-0"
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

            <dl className="rise mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-4 [animation-delay:240ms]">
              {numbers.map((x) => (
                <div key={x.what} className="bg-card/90 p-5 md:p-6">
                  <dt className="sr-only">{x.what}</dt>
                  <dd>
                    <span className="block text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-none tracking-[-0.04em]">{x.n}</span>
                    <span className="mt-2 block text-[14px] leading-[1.4] text-text-3">{x.what}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Now: Proof of Talk */}
        <section id="now" aria-labelledby="now-title" className={`${wrap} pb-24 md:pb-32`}>
          <article className="reveal overflow-hidden rounded-[32px] border border-line bg-card shadow-[0_1px_2px_rgba(0,0,0,.04),0_24px_60px_-28px_rgba(0,0,0,.25)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[16/8]">
              <Image
                src={pot.film?.poster ?? pot.media.shots[0].src}
                alt="The Louvre pyramid at sunset"
                fill
                priority
                sizes="(min-width: 1120px) 1056px, 100vw"
                className="scale-[1.14] object-cover object-[50%_45%]"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_40%,rgba(0,0,0,.78)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
                <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-white/75">Since April 2026 · {now.where}</p>
                <h2 id="now-title" className="display mt-2 text-[clamp(2rem,5vw,3.6rem)] font-semibold">
                  {now.role}, {now.company}
                </h2>
              </div>
            </div>

            <div className="p-5 md:p-8">
              <p className="mb-6 max-w-[64ch] px-1 pt-1 text-[clamp(1.05rem,1.5vw,1.2rem)] leading-[1.55] text-text [text-wrap:pretty]">{now.intro}</p>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {now.systems.map((s) => (
                  <Tile key={s.title} item={s} className="rounded-[22px] bg-sunk/70 p-5 md:p-6" />
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-1">
                <p className="text-[14px] text-text-3">{pot.stack.join(" · ")}</p>
                <a
                  href={now.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-4 text-[14px] text-text-2 transition-colors hover:text-text"
                >
                  {now.link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </section>

        {/* Everything else he shipped */}
        <section id="work" aria-labelledby="work-title" className={`${wrap} pb-24 md:pb-32`}>
          <p className={`${label} reveal`}>Also built</p>
          <h2 id="work-title" className={`${h2} reveal max-w-[22ch]`}>
            The products, and the AI systems behind them.
          </h2>
          <p className="reveal mt-5 max-w-[62ch] text-[clamp(1.05rem,1.5vw,1.2rem)] leading-[1.55] text-text-2 [text-wrap:pretty]">
            For each one I built the app people use and the internal system the team runs it from, with AI doing real work inside: checking identities, writing and checking questions, and agents that handle SEO and upkeep.
          </p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {others.map((c, i) => (
              <li key={c.id} className={`reveal ${i === 0 || i === others.length - 1 ? "md:col-span-2" : ""}`} style={{ ["--delay" as string]: `${(i % 2) * 80}ms` }}>
                <WorkCard c={c} wide={i === 0 || i === others.length - 1} />
              </li>
            ))}
          </ul>
        </section>

        {/* What he can build for a company */}
        <section id="build" aria-labelledby="build-title" className={`${wrap} pb-24 md:pb-32`}>
          <p className={`${label} reveal`}>What I can build for you</p>
          <h2 id="build-title" className={`${h2} reveal max-w-[22ch]`}>
            Any system your company runs on, with AI where it pays.
          </h2>
          <ul className="reveal mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {offers.map((o) => (
              <Tile key={o.title} item={o} className="rounded-[24px] border border-line bg-card p-6 md:p-7" />
            ))}
          </ul>
          <p className="reveal mt-6 px-1 text-[14px] leading-[1.6] text-text-3">{stack}</p>
        </section>

        {/* How he works */}
        <section id="how" aria-labelledby="how-title" className={`${wrap} pb-24 md:pb-32`}>
          <p className={`${label} reveal`}>How I work</p>
          <h2 id="how-title" className={`${h2} reveal max-w-[22ch]`}>
            Thinking and planning first. Then the build.
          </h2>
          <ol className="reveal mt-10 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((st, i) => (
              <li key={st.title} className="bg-card p-6 md:p-7">
                <span className="text-[13px] font-semibold tabular-nums text-text-3">0{i + 1}</span>
                <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em]">{st.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-text-2 [text-wrap:pretty]">{st.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Education and recognition */}
        <section aria-labelledby="edu-title" className={`${wrap} pb-24 md:pb-32`}>
          <p id="edu-title" className={`${label} reveal`}>Education and recognition</p>
          <ul className="reveal mt-6 grid gap-4 md:grid-cols-3">
            <li className="rounded-[24px] border border-line bg-card p-6">
              <p className="text-[13px] font-semibold text-[#d9363e]">Award</p>
              <p className="mt-2 text-[17px] font-semibold tracking-[-0.015em]">{award.what}</p>
              <p className="mt-1 text-[15px] leading-[1.5] text-text-2">{award.body}</p>
            </li>
            {education.map((e) => (
              <li key={e.what} className="rounded-[24px] border border-line bg-card p-6">
                <p className="text-[13px] font-semibold tabular-nums text-text-3">{e.when}</p>
                <p className="mt-2 text-[17px] font-semibold tracking-[-0.015em]">{e.what}</p>
                <p className="mt-1 text-[15px] leading-[1.5] text-text-2">{e.where}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className={`${wrap} pb-24 md:pb-32`}>
          <div className="reveal relative overflow-hidden rounded-[32px] bg-[#111113] p-8 text-paper md:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "radial-gradient(50% 80% at 100% 0%, rgba(255,149,0,.22), transparent 70%), radial-gradient(40% 70% at 85% 100%, rgba(88,86,214,.22), transparent 70%)" }}
            />
            <div className="relative">
              <h2 id="contact-title" className="display max-w-[16ch] text-[clamp(2.2rem,5.4vw,4rem)] font-semibold">
                Let’s build what your company runs on.
              </h2>
              <p className="mt-5 max-w-[48ch] text-[17px] leading-[1.55] text-paper/70">
                A contract or a role, remote or on site. I reply in English, Arabic or French.
              </p>
              <div className="mt-9 [&_a]:border-white/15 [&_a]:bg-white/[0.06] [&_a]:text-paper [&_button]:border-white/25 [&_button]:bg-white/10 [&_button]:text-paper">
                <ContactLinks />
              </div>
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

/** One product: its picture (HQ shows its own mark), name, what it is and where to see it. */
function WorkCard({ c, wide }: { c: Case; wide: boolean }) {
  const shot = c.media.shots[0];
  const link = c.links[0];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-card shadow-[0_1px_2px_rgba(0,0,0,.03)] transition-shadow hover:shadow-[0_20px_50px_-28px_rgba(0,0,0,.3)]">
      <div className={`relative w-full overflow-hidden ${wide ? "aspect-[16/9] md:aspect-[21/8]" : "aspect-[16/10]"}`} style={{ background: c.accent }}>
        {c.id === "hq" ? (
          <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(60%_90%_at_50%_50%,#2a2523,#121011)]">
            <div aria-hidden="true" className="absolute h-[70%] w-[50%] rounded-full bg-[conic-gradient(from_0deg,#FF6B4A,#C27FE8,#2BB5C8,#34C759,#FF6B4A)] opacity-30 blur-3xl" />
            <Logo src={c.logo} name={c.name} size={wide ? 132 : 104} className="relative shadow-[0_20px_60px_-10px_rgba(0,0,0,.6)]" />
          </div>
        ) : c.media.kind === "phone" ? (
          <div className="absolute left-1/2 top-[12%] w-[40%] max-w-[240px] -translate-x-1/2 overflow-hidden rounded-[22px] shadow-[0_30px_60px_-20px_rgba(0,0,0,.45)] ring-1 ring-black/10 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1.5">
            <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="240px" className="block h-auto w-full" />
          </div>
        ) : (
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            sizes={wide ? "(min-width: 1120px) 1056px, 100vw" : "(min-width: 768px) 528px, 100vw"}
            className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.02]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-center gap-3">
          <Logo src={c.logo} name="" size={36} />
          <div className="min-w-0">
            <h3 className="text-[18px] font-semibold leading-tight tracking-[-0.02em]">{c.name}</h3>
            <p className="text-[13px] text-text-3">
              {c.credit} · {c.platforms}
            </p>
          </div>
          <span
            title={statusCopy[c.status]}
            className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-[12px] font-medium ${c.status === "Live" ? "bg-[#34C759]/12 text-[#1f8a3e]" : "bg-sunk text-text-2"}`}
          >
            {c.status}
          </span>
        </div>
        <p className="mt-4 text-[16px] leading-[1.5] text-text [text-wrap:pretty]">{c.headline}</p>
        <p className="mt-2 text-[14px] leading-[1.5] text-text-3">{c.role}</p>
        {c.inside && (
          <div className="mt-5 rounded-[18px] bg-sunk/70 p-4">
            <p className="flex items-center gap-1.5 text-[13px] font-semibold text-text-2">
              <Sparkles className="h-3.5 w-3.5 text-[#AF52DE]" strokeWidth={2.2} aria-hidden="true" />
              Inside its internal system
            </p>
            <ul className="mt-2 space-y-1.5 text-[14px] leading-[1.5] text-text-2">
              {c.inside.map((x) => (
                <li key={x} className="relative pl-3.5">
                  <span aria-hidden="true" className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-[#AF52DE]/70" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          {link ? (
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${c.name}: ${link.label}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-[14px] text-text-2 transition-colors hover:text-text"
            >
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </a>
          ) : (
            c.note && <span className="text-[14px] text-text-3">{c.note}</span>
          )}
        </div>
      </div>
    </article>
  );
}
