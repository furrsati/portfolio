import { ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { statusCopy, type Case } from "@/lib/cases";

/**
 * One case study as a calm card: who, the headline, the story in three beats, the hard parts and where to see it.
 * Used on every /for/<slug> page. The copy is English, so the card always reads left to right, even inside an Arabic page.
 */
export default function CaseCard({ c }: { c: Case }) {
  const titleId = `${c.id}-title`;
  const beats = [
    ["The challenge", c.challenge],
    ["What I built", c.built],
    ["The result", c.result],
  ] as const;
  return (
    <article id={c.id} lang="en" dir="ltr" aria-labelledby={titleId} className="reveal rounded-[28px] border border-line bg-card p-6 sm:p-8 md:p-10">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <Logo src={c.logo} name={c.name} size={44} />
        <div className="min-w-0">
          <h3 id={titleId} className="text-[20px] font-semibold leading-tight tracking-[-0.02em]">
            {c.name}
          </h3>
          <p className="mt-0.5 text-[14px] text-text-3">
            {c.credit} · {c.platforms} · <span title={statusCopy[c.status]}>{c.status}</span>
          </p>
        </div>
        <div className="ml-auto flex flex-wrap gap-2">
          {c.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-4 text-[14px] text-text-2 transition-colors hover:text-text"
            >
              {l.label}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </a>
          ))}
        </div>
      </header>

      <p className="mt-6 text-[clamp(1.3rem,2.2vw,1.75rem)] font-medium leading-[1.25] tracking-[-0.02em] [text-wrap:balance]">{c.headline}</p>
      <p className="mt-3 text-[15px] text-text-3">My part: {c.role}</p>

      <dl className="mt-8 grid gap-6 md:grid-cols-3">
        {beats.map(([k, v]) => (
          <div key={k}>
            <dt className="text-[13px] font-semibold uppercase tracking-[0.08em] text-text-3">{k}</dt>
            <dd className="mt-2 text-[15px] leading-[1.6] text-text-2 [text-wrap:pretty]">{v}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-8 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-3">
        {c.highlights.slice(0, 3).map((h) => (
          <li key={h.title} className="bg-paper p-5">
            <p className="text-[15px] font-semibold tracking-[-0.01em]">{h.title}</p>
            <p className="mt-1 text-[14px] leading-[1.55] text-text-2">{h.body}</p>
          </li>
        ))}
      </ul>

      {c.note && <p className="mt-5 text-[14px] text-text-3">{c.note}</p>}
    </article>
  );
}
