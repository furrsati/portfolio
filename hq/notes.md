# Portfolio: notes

- **What it is:** Dani Zein's site, danizein.me: one light, calm page that reads like his CV. Proof of Talk first (every system he built there), then his other products in one list, what he brings, and contact. No 3D, no device frames, no dark theme (Dani, 11 Dec).
- **Stack:** Next.js 16 (App Router), React 19, Tailwind v4, lucide-react. Nothing else at runtime.
- **Where things live:** his words in `lib/cv.ts` (who he is, Proof of Talk's systems, skills) and `lib/cases.ts` (every product; its ids are used by the per-company pages); the home page `app/page.tsx`; the one-page CV `app/cv/page.tsx`; per-company pages `content/for/<slug>.json` at `/for/<slug>` (checked by `lib/for.ts`), with their CVs in `public/cv/`.
- **Download CV:** `public/dani-zein-cv.pdf`, an A4 page saved from `/cv`. When `lib/cv.ts` or `lib/cases.ts` change, run the site (`npm run build && npm start`) and then `npm run cv` (set `CHROME` to a Chromium if Playwright has none); it refuses if the CV no longer fits one page.
- **Build:** `npm ci`, then `npm run lint` and `npm run build` (`next build` typechecks).
- **Ships:** Dani's own Vercel project; HQ merges the pull request to main and deploys it. Never push to main directly.
- **Live address:** https://www.danizein.me
- **Run locally:** `npm run dev` on http://localhost:3000.
