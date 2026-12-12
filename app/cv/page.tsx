import type { Metadata } from "next";
import { CvSheet } from "@/components/cv-sheet";
import { experience, me, skills } from "@/lib/cv";

/**
 * The one-page CV: exactly one A4 sheet, from his own CV's facts (lib/cv.ts). scripts/cv-pdf.mjs saves it as public/dani-zein-cv.pdf,
 * the file "Download CV" gives, and refuses when it no longer fits. Never indexed. The sheet itself is components/cv-sheet.tsx.
 */
export const metadata: Metadata = {
  title: "Dani Zein · CV",
  robots: { index: false, follow: false },
};

export default function Cv() {
  return <CvSheet title={me.title} line={me.line} summary={me.summary} experience={experience} skills={skills} />;
}
