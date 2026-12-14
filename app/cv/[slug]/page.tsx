import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CvSheet } from "@/components/cv-sheet";
import { cvSlugs, getTailoredCv } from "@/lib/cv-tailor";

/** One company's CV (content/cv/<slug>.json), the same sheet as /cv. scripts/cv-for.mjs saves it as public/cv/<slug>.pdf. Never indexed. */
export const dynamicParams = false;
export const metadata: Metadata = { title: "Dani Zein · CV", robots: { index: false, follow: false } };
export const generateStaticParams = () => cvSlugs().map((slug) => ({ slug }));

export default async function TailoredCv({ params }: { params: Promise<{ slug: string }> }) {
  const cv = getTailoredCv((await params).slug);
  if (!cv) notFound();
  return <CvSheet {...cv} email="zeindani82@gmail.com" />;
}
