import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { statusCopy, type Case } from "@/lib/cases";

/**
 * One full case study: screens, the story in three beats, the hard parts,
 * what I did and where to see it. Used on the home page and on every
 * /for/<slug> page, so a company sees exactly what the site shows.
 *
 * The copy is English, so the card always reads left to right, even inside an
 * Arabic page.
 */
export default function CaseCard({ c, priority = false }: { c: Case; priority?: boolean }) {
  const titleId = `${c.id}-title`;
  return (
    <article
      id={c.id}
      lang="en"
      dir="ltr"
      aria-labelledby={titleId}
      className="reveal overflow-hidden rounded-[28px] border border-line bg-card md:rounded-[36px]"
    >
      <Media c={c} priority={priority} />

      <div className="grid gap-10 p-6 sm:p-8 md:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:p-14">
        <header>
          <div className="flex items-center gap-3">
            <Logo src={c.logo} name={c.name} size={44} />
            <div className="min-w-0">
              <h3 id={titleId} className="flex flex-wrap items-baseline gap-x-2 text-[22px] font-semibold leading-tight tracking-[-0.02em]">
                {c.name}
                {c.nameAr && (
                  <span lang="ar" dir="rtl" className="text-[17px] font-normal text-text-3">
                    {c.nameAr}
                  </span>
                )}
              </h3>
              <p className="mt-0.5 text-[14px] text-text-3">
                {c.credit} · {c.platforms}
              </p>
            </div>
          </div>

          <p className="mt-7 text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.02em] [text-wrap:balance]">
            {c.headline}
          </p>

          <dl className="mt-7 grid gap-4 text-[15px] leading-snug">
            <div className="flex flex-col gap-1">
              <dt className="text-text-3">My part</dt>
              <dd className="text-text">{c.role}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-text-3">Status</dt>
              <dd className="flex items-center gap-2 text-text">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full ${c.status === "Live" ? "bg-[#6EE7A8]" : "bg-[#E9C46A]"}`}
                />
                {c.status}
                <span className="text-text-3">· {statusCopy[c.status]}</span>
              </dd>
            </div>
          </dl>
        </header>

        <ol className="grid gap-7">
          {(
            [
              ["The challenge", c.challenge],
              ["What I built", c.built],
              ["The result", c.result],
            ] as const
          ).map(([label, body], i) => (
            <li key={label} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3">
              <span aria-hidden="true" className="pt-[3px] text-[13px] tabular-nums text-text-3">
                0{i + 1}
              </span>
              <div>
                <h4 className="text-[15px] font-medium text-text">{label}</h4>
                <p className="mt-1.5 text-[16px] leading-[1.6] text-text-2 [text-wrap:pretty]">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <ul
        className={`grid gap-px border-t border-line bg-line ${c.highlights.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}
      >
        {c.highlights.map((h) => (
          <li key={h.title} className="bg-card p-6 sm:p-8 lg:p-10">
            <p className="text-[16px] font-medium tracking-[-0.01em] text-text">{h.title}</p>
            <p className="mt-2 text-[15px] leading-[1.55] text-text-2 [text-wrap:pretty]">{h.body}</p>
          </li>
        ))}
      </ul>

      <footer className="flex flex-col gap-6 border-t border-line p-6 sm:p-8 md:flex-row md:items-end md:justify-between lg:px-14 lg:py-10">
        <div className="grid gap-3">
          <ul className="flex flex-wrap gap-1.5" aria-label="What I did">
            {c.did.map((d) => (
              <li key={d} className="rounded-full border border-line px-3 py-1 text-[13px] text-text-2">
                {d}
              </li>
            ))}
          </ul>
          <p className="text-[13px] leading-relaxed text-text-3">
            <span className="sr-only">Built with </span>
            {c.stack.join(" · ")}
          </p>
        </div>

        {c.links.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {c.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line-strong px-4 text-[14px] text-text transition-colors hover:bg-white/[0.06] active:bg-white/10"
                >
                  {l.label}
                  <ArrowUpRight className="h-4 w-4 text-text-3" strokeWidth={1.8} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          c.note && <p className="text-[14px] text-text-3">{c.note}</p>
        )}
      </footer>
    </article>
  );
}

function Media({ c, priority }: { c: Case; priority: boolean }) {
  const glow = `radial-gradient(70% 90% at 50% 0%, ${c.accent}2e, transparent 70%), radial-gradient(50% 60% at 85% 100%, ${c.accent}14, transparent 70%)`;

  if (c.media.kind === "phone") {
    // Phones rise from the bottom edge of the panel; only the top half of each screen shows.
    return (
      <div className="flex items-end justify-center gap-4 px-6 pt-10 sm:gap-8 sm:pt-14" style={{ background: glow }}>
        {c.media.shots.map((s, i) => (
          <div
            key={s.src}
            className="w-[min(44%,260px)] shrink-0 rounded-t-[30px] border border-b-0 border-white/15 bg-black p-[5px] pb-0 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] sm:rounded-t-[42px] sm:p-[7px] sm:pb-0"
          >
            <div className="overflow-hidden rounded-t-[25px] sm:rounded-t-[35px]" style={{ aspectRatio: `${s.width} / ${Math.round(s.height * 0.5)}` }}>
              <Image
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                priority={priority && i === 0}
                sizes="(min-width: 768px) 260px, 44vw"
                className="block h-auto w-full"
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  const shot = c.media.shots[0];
  return (
    <div className="px-4 pt-4 sm:px-8 sm:pt-8 md:px-12 md:pt-12" style={{ background: glow }}>
      <div className="mx-auto max-w-[1180px] overflow-hidden rounded-t-[14px] border border-b-0 border-white/12 bg-black shadow-[0_30px_90px_-30px_rgba(0,0,0,.9)] md:rounded-t-[20px]">
        <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-white/10 px-3 md:h-9 md:px-4">
          <span className="h-2 w-2 rounded-full bg-white/15 md:h-2.5 md:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-white/15 md:h-2.5 md:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-white/15 md:h-2.5 md:w-2.5" />
        </div>
        {c.film ? (
          <video
            className="block aspect-[1920/1206] h-auto w-full bg-black"
            src={c.film.src}
            poster={c.film.poster}
            controls
            muted
            playsInline
            preload="none"
            aria-label={c.film.label}
          />
        ) : (
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            priority={priority}
            sizes="(min-width: 1280px) 1180px, 92vw"
            className="block h-auto w-full"
          />
        )}
      </div>
    </div>
  );
}
