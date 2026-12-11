import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import CaseCard from "@/components/CaseCard";
import ContactLinks from "@/components/ContactLinks";
import { caseById } from "@/lib/cases";
import { getForPage, getForPages } from "@/lib/for";
import { contact } from "@/lib/site";
import { copy } from "./copy";

/**
 * A page prepared for one company, from content/for/<slug>.json.
 * Never indexed, never linked from the main site or the sitemap.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return getForPages().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getForPage((await params).slug);
  if (!page) return {};
  const title = `${copy[page.lang].preparedFor} ${page.company} · Dani Zein`;
  return {
    title,
    description: page.why,
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
    alternates: { canonical: `/for/${page.slug}` },
    openGraph: { title, description: page.why, url: `/for/${page.slug}` },
    twitter: { title, description: page.why },
  };
}

const wrap = "mx-auto w-full max-w-[1280px] px-[max(1.25rem,env(safe-area-inset-left))] md:px-10";

export default async function ForPage({ params }: Props) {
  const page = getForPage((await params).slug);
  if (!page) notFound();

  const t = copy[page.lang];
  const dir = page.lang === "ar" ? "rtl" : "ltr";
  const chosen = page.cases.map((id) => caseById(id)!);
  const made = new Intl.DateTimeFormat(t.locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${page.made}T00:00:00Z`));

  return (
    <div lang={page.lang} dir={dir}>
      <header className="border-b border-line pt-[env(safe-area-inset-top)]">
        <div className={`${wrap} flex h-16 items-center justify-between`}>
          <Link href="/" className="inline-flex h-11 items-center text-[17px] font-semibold tracking-[-0.015em]" lang="en" dir="ltr">
            Dani Zein
          </Link>
          {page.example && (
            <span className="rounded-full border border-line-strong px-3 py-1 text-[13px] text-text-2">{t.sample}</span>
          )}
        </div>
      </header>

      <main>
        <section aria-labelledby="for-title" className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(50% 60% at 80% 10%, rgba(250,162,27,.12), transparent 70%), radial-gradient(40% 50% at 0% 100%, rgba(86,86,255,.08), transparent 70%)" }}
          />
          <div className={`${wrap} relative pb-20 pt-16 md:pb-28 md:pt-28`}>
            <p className="rise text-[15px] font-medium text-text-3">{t.preparedFor}</p>
            <h1 id="for-title" className="display rise mt-3 text-[clamp(3rem,10vw,7.5rem)] font-semibold [animation-delay:80ms]">
              {page.company}
            </h1>
            <p className="rise mt-5 text-[clamp(1.15rem,1.8vw,1.5rem)] text-text-2 [animation-delay:140ms]">
              {t.forRole} <span className="text-text">{page.role}</span>
            </p>

            <p className="rise mt-10 max-w-[38ch] text-[clamp(1.35rem,2.4vw,2rem)] font-medium leading-[1.35] tracking-[-0.015em] [animation-delay:200ms] [text-wrap:pretty]">
              {page.intro}
            </p>

            <div className="rise mt-10 max-w-[44rem] rounded-[24px] border border-line bg-card p-6 [animation-delay:260ms] md:p-8">
              <p className="text-[14px] text-text-3">{t.why}</p>
              <p className="mt-2 text-[18px] leading-[1.5] text-text [text-wrap:pretty]">{page.why}</p>
            </div>

            <div className="rise mt-10 flex flex-wrap gap-3 [animation-delay:320ms]">
              {page.cv && (
                <a
                  href={`/cv/${page.slug}.pdf`}
                  download
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-text px-6 text-[16px] font-medium text-black transition-opacity hover:opacity-90 active:opacity-80"
                >
                  <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  {t.cv}
                </a>
              )}
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-[16px] font-medium text-text transition-colors hover:bg-white/[0.06] active:bg-white/10"
              >
                {t.email}
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="for-work" className="border-t border-line py-20 md:py-28">
          <div className={wrap}>
            <h2 id="for-work" className="reveal display max-w-[22ch] text-[clamp(2rem,4.5vw,3.5rem)] font-semibold">
              {t.work}
            </h2>
            {t.workNote && <p className="reveal mt-4 text-[15px] text-text-3">{t.workNote}</p>}
            <div className="mt-12 grid gap-8 md:gap-12">
              {chosen.map((c, i) => (
                <CaseCard key={c.id} c={c} priority={i === 0} />
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="for-contact" className="border-t border-line py-20 md:py-28">
          <div className={`${wrap} reveal`}>
            <h2 id="for-contact" className="display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold">
              {t.contactTitle}
            </h2>
            <p className="mt-5 max-w-[44ch] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-[1.55] text-text-2">{t.contactBody}</p>
            <div className="mt-9">
              <ContactLinks labels={{ copy: t.copyEmail, copied: t.copied, email: t.email }} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line pb-[max(2.5rem,calc(env(safe-area-inset-bottom)+1.5rem))] pt-10 text-[14px] text-text-3">
        <div className={`${wrap} flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between`}>
          <p>
            {t.made} {made}
          </p>
          <Link href="/" className="text-text-2 underline-offset-4 hover:text-text hover:underline">
            {t.allWork}
          </Link>
        </div>
      </footer>
    </div>
  );
}
