# Dani Zein · portfolio

danizein.me: I build AI systems for any company and put AI into any workflow. One calm page (what I build, the work, how I work, contact) plus private per-company pages.

## Run it

```bash
npm ci
npm run dev        # http://localhost:3000 (respects PORT)
```

Copy `.env.example` to `.env.local` and add a Resend key to make the contact form deliver.

## How it's built

- **Next.js 16** (App Router), **React 19**, **Tailwind CSS v4**. No 3D or animation libraries: motion is a gentle CSS fade and rise, switched off for reduced motion.
- **Case studies:** every fact lives in `lib/cases.ts`, one entry per product with a stable id. `components/CaseCard.tsx` renders a full case and is used on the home page and on every per-company page.
- **Rules for content:** only facts already public on the site. No prices, rates or salary, and phone screenshots show only the top half of the screen so in-app amounts stay out of view.

## Per-company pages

`/for/<slug>` is generated from `content/for/<slug>.json`, one file per company:

```json
{
  "slug": "lumen-ai-7k2f",
  "company": "Lumen AI",
  "role": "Head of AI Systems",
  "intro": "2-3 sentence personal opening for them",
  "why": "one line on why them",
  "cases": ["proof-of-talk", "hq"],
  "cv": true,
  "lang": "en",
  "made": "2026-12-11"
}
```

- `slug`: lowercase letters, digits and dashes, ending in a dash and a 4-character suffix; the file name must match.
- `cases`: 1 to 3 ids from `lib/cases.ts` (`caseIds`).
- `cv`: true only if `public/cv/<slug>.pdf` exists.
- `lang`: `en`, `fr` or `ar` (Arabic renders right to left; case studies stay in English).
- `made`: a real date, `YYYY-MM-DD`. Optional `"example": true` marks the sample.

`lib/for.ts` checks every file at build time; a bad file fails the build with a message naming the file and field. `/for/*` and `/cv/*` are noindex (robots meta, `X-Robots-Tag` header and `robots.txt`) and are never linked from the main site or the sitemap. `content/for/example-co-0000.json` is the sample page.
