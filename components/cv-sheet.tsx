import { award, education, me, type Experience, type Skill } from "@/lib/cv";
import { contact } from "@/lib/site";

export type CvSheetProps = { title: string; line: string; summary: string; experience: Experience[]; skills: Skill[]; email?: string };

const head = "text-[7.8pt] font-semibold uppercase tracking-[0.12em] text-[#d9363e]";
const bare = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "");

export function CvSheet({ title, line, summary, experience, skills, email = contact.email }: CvSheetProps) {
  return (
    <div className="flex min-h-screen justify-center bg-sunk py-10 print:block print:bg-white print:py-0">
      <style>{`@page { size: A4; margin: 0 } @media print { html, body { background: #fff } }`}</style>
      <article className="flex h-[297mm] w-[210mm] flex-col overflow-hidden bg-white px-[13mm] py-[11mm] text-[8.6pt] leading-[1.42] text-[#1d1d1f] shadow-[0_10px_40px_-12px_rgba(0,0,0,.18)] print:shadow-none [&>*]:shrink-0">
        <div aria-hidden="true" className="-mx-[13mm] -mt-[11mm] mb-[8mm] h-[2mm] bg-[linear-gradient(90deg,#FF9500,#FF2D55,#5856D6)]" />

        <header>
          <h1 className="text-[27pt] font-semibold leading-none tracking-[-0.035em]">{me.name}</h1>
          <p className="mt-[2mm] text-[11pt] font-medium tracking-[-0.01em]">
            {title} <span className="text-[#86868b]">·</span> <span className="text-[#55555c]">{line}</span>
          </p>
          <p className="mt-[1.6mm] text-[8.2pt] text-[#55555c]">
            Beirut, Lebanon · open to remote work or relocation · {email} · danizein.me · {bare(contact.linkedin)}
          </p>
        </header>

        <p className="mt-[4.5mm] border-t border-black/10 pt-[4mm] text-[8.8pt] leading-[1.45] text-[#3a3a3f]">{summary}</p>

        <div className="mt-[5mm] grid flex-1 grid-cols-[1fr_51mm] gap-x-[8mm]">
          <main>
            <h2 className={head}>Experience</h2>
            <ol className="mt-[2.6mm] space-y-[4.4mm]">
              {experience.map((x) => (
                <li key={x.org}>
                  <div className="flex items-baseline justify-between gap-[3mm]">
                    <p className="text-[9.6pt] font-semibold tracking-[-0.01em]">
                      {x.role} <span className="text-[#86868b]">·</span> {x.org}
                    </p>
                    <p className="shrink-0 text-[7.8pt] tabular-nums text-[#86868b]">{x.when}</p>
                  </div>
                  <p className="mt-[0.4mm] text-[7.8pt] italic text-[#86868b]">{x.where}</p>
                  {x.points.length > 0 && (
                    <ul className="mt-[1.4mm] space-y-[1mm]">
                      {x.points.map((p) => (
                        <li key={p} className="relative pl-[3mm] text-[#3a3a3f]">
                          <span aria-hidden="true" className="absolute left-0 top-[0.62em] h-[1mm] w-[1mm] rounded-full bg-[#d9363e]" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </main>

          <aside className="space-y-[5mm] border-l border-black/10 pl-[6mm]">
            <section>
              <h2 className={head}>Skills</h2>
              <dl className="mt-[2mm] space-y-[2mm]">
                {skills.map((s) => (
                  <div key={s.group}>
                    <dt className="font-semibold">{s.group}</dt>
                    <dd className="text-[7.9pt] text-[#55555c]">{s.items}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2 className={head}>Education</h2>
              <ul className="mt-[2mm] space-y-[2mm]">
                {education.map((e) => (
                  <li key={e.what}>
                    <p className="font-semibold">{e.what}</p>
                    <p className="text-[7.9pt] text-[#55555c]">
                      {e.where}, {e.when}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className={head}>Award</h2>
              <p className="mt-[2mm] font-semibold">{award.what}</p>
              <p className="text-[7.9pt] text-[#55555c]">{award.body}</p>
            </section>
            <section>
              <h2 className={head}>Languages</h2>
              <p className="mt-[2mm] text-[#55555c]">{me.languages}</p>
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
