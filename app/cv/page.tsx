import type { Metadata } from "next";
import { cases } from "@/lib/cases";
import { me, now, skills } from "@/lib/cv";
import { contact } from "@/lib/site";

/**
 * The one-page CV: exactly one A4 sheet, from the same words as the home page. scripts/cv-pdf.mjs saves it as public/dani-zein-cv.pdf,
 * the file "Download CV" gives. Never indexed.
 */
export const metadata: Metadata = {
  title: "Dani Zein · CV",
  robots: { index: false, follow: false },
};

const others = cases.filter((c) => c.id !== "proof-of-talk");
const head = "text-[8.5pt] font-semibold uppercase tracking-[0.09em] text-[#d9363e]";
const bare = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "");

export default function Cv() {
  return (
    <div className="flex min-h-screen justify-center bg-sunk py-10 print:block print:bg-white print:py-0">
      <style>{`@page { size: A4; margin: 0 } @media print { html, body { background: #fff } }`}</style>
      <article className="flex h-[297mm] w-[210mm] flex-col bg-white px-[15mm] py-[13mm] text-[9pt] leading-[1.42] text-[#1d1d1f] shadow-[0_10px_40px_-12px_rgba(0,0,0,.18)] print:shadow-none">
        <div aria-hidden="true" className="-mx-[15mm] -mt-[13mm] mb-[9mm] h-[2mm] bg-[linear-gradient(90deg,#FF9500,#FF2D55,#5856D6)]" />
        <header className="flex items-end justify-between gap-6 border-b border-black/10 pb-[5mm]">
          <div>
            <h1 className="text-[26pt] font-semibold leading-none tracking-[-0.03em]">{me.name}</h1>
            <p className="mt-[2mm] text-[11.5pt] font-medium text-[#55555c]">{me.title}</p>
          </div>
          <ul className="space-y-[0.6mm] text-right text-[8.5pt] text-[#55555c]">
            <li>{contact.email}</li>
            <li>danizein.me</li>
            <li>{bare(contact.linkedin)}</li>
            <li>{me.place}</li>
          </ul>
        </header>

        <p className="mt-[5mm] text-[10.5pt] font-medium leading-[1.35] tracking-[-0.01em]">{me.line}</p>
        <p className="mt-[2mm] text-[#55555c]">{me.summary}</p>

        <section className="mt-[6mm]">
          <div className="flex items-baseline justify-between">
            <h2 className={head}>Now</h2>
            <p className="text-[8.5pt] text-[#86868b]">{now.where}</p>
          </div>
          <p className="mt-[1.5mm] text-[11pt] font-semibold tracking-[-0.01em]">
            {now.role}, {now.company}
          </p>
          <p className="mt-[1mm] text-[#55555c]">{now.intro}</p>
          <ul className="mt-[3mm] grid grid-cols-2 gap-x-[7mm] gap-y-[2.4mm]">
            {now.systems.map((s) => (
              <li key={s.title}>
                <p className="font-semibold">{s.title}</p>
                <p className="text-[#55555c]">{s.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-[6mm]">
          <h2 className={head}>Also built</h2>
          <ul className="mt-[2mm] space-y-[2.2mm]">
            {others.map((c) => (
              <li key={c.id} className="grid grid-cols-[30mm_1fr] gap-x-[4mm]">
                <div>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-[8pt] text-[#86868b]">{c.credit}</p>
                </div>
                <div>
                  <p>{c.headline}</p>
                  <p className="text-[8.5pt] text-[#86868b]">
                    {c.platforms} · {c.stack.slice(0, 5).join(", ")}
                    {c.links[0] ? ` · ${bare(c.links[0].href)}` : ""}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-auto grid grid-cols-3 gap-[6mm] border-t border-black/10 pt-[4mm]">
          {skills.map((g) => (
            <div key={g.group}>
              <h2 className={head}>{g.group}</h2>
              <ul className="mt-[1.5mm] space-y-[0.6mm] text-[8.5pt] text-[#55555c]">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <p className="mt-[3mm] text-[8pt] text-[#86868b]">Languages: {me.languages}</p>
      </article>
    </div>
  );
}
