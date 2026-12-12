// Saves tailored CVs as public/cv/<slug>.pdf from a running site (npm run build && npm start): node scripts/cv-for.mjs <slug>... [--base http://localhost:3000]
// Refuses a CV that does not fit one A4 page. CHROME may name the Chromium to use.
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const bi = args.indexOf("--base");
const base = bi >= 0 ? args.splice(bi, 2)[1] : "http://localhost:3000";
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
let failed = 0;
try {
  const page = await browser.newPage();
  for (const slug of args) {
    await page.goto(`${base}/cv/${slug}`, { waitUntil: "networkidle" });
    await page.emulateMedia({ media: "print" });
    const over = await page.evaluate(() => {
      const a = document.querySelector("article");
      return a.scrollHeight > a.clientHeight + 1 || [...a.querySelectorAll("*")].some((e) => e.getBoundingClientRect().bottom > a.getBoundingClientRect().bottom + 1);
    });
    if (over) { console.error(`${slug}: does not fit one page`); failed++; continue; }
    await page.pdf({ path: `public/cv/${slug}.pdf`, format: "A4", printBackground: true, preferCSSPageSize: true });
    console.log(`Saved public/cv/${slug}.pdf`);
  }
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
