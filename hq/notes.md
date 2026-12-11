# Portfolio: notes

- **What it is:** Dani Zein's portfolio site. Dark, cinematic, seven products shown as 3D devices, live mini-demos, and a contact form that sends through Resend.
- **Stack:** Next.js 16 (App Router), React 19, Tailwind v4, framer-motion, three.js / react-three-fiber, Lenis scroll.
- **Where things live:** project facts in `lib/content/projects.ts`; 3D in `components/three/`; demos in `components/bento/tiles/`; screenshots in `public/work/`.
- **Build:** `npm ci`, then `npm run lint` and `npm run build`. There is no test script and no separate typecheck script (`next build` typechecks).
- **Env:** copy `.env.example` to `.env.local`; a Resend key makes the contact form deliver. Not needed to build.
- **Ships:** its own Vercel project; HQ merges the pull request to main and deploys it. Never push to main directly.
- **Live address:** https://portfolio.vercel.app
- **Run locally:** `npm run dev` on http://localhost:3000.
