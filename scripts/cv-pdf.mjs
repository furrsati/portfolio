// Saves the one-page CV (/cv) as public/dani-zein-cv.pdf, the file "Download CV" gives. Run it against a running site after the CV's words change:
//   npm run build && npm start   (another terminal)   then   node scripts/cv-pdf.mjs [http://localhost:3000/cv]
// CHROME may name the Chromium to use; otherwise Playwright's own.
import { chromium } from "playwright-core";

const url = process.argv[2] ?? "http://localhost:3000/cv";
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  await page.pdf({ path: "public/dani-zein-cv.pdf", format: "A4", printBackground: true, preferCSSPageSize: true });
  const pages = await page.evaluate(() => Math.ceil(document.querySelector("article").scrollHeight / document.querySelector("article").clientHeight));
  if (pages > 1) throw new Error("The CV no longer fits one page: shorten its words in lib/cv.ts or lib/cases.ts");
  console.log("Saved public/dani-zein-cv.pdf");
} finally {
  await browser.close();
}
