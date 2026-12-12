import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { experience, me, skills, type Experience, type Skill } from "./cv";

/**
 * Tailored CVs: content/cv/<slug>.json says how the master CV (lib/cv.ts) is ordered and emphasised for one company; the sheet is rendered
 * at /cv/<slug> and saved as public/cv/<slug>.pdf (scripts/cv-for.mjs). A spec can only reorder and choose: every point is an index into
 * the master's points, every skill an item of the master's list, so nothing that isn't in his CV can appear.
 *
 * { "slug": "lumen-ai-7k2f", "title": "optional", "line": "optional", "summary": "…",
 *   "experience": [{ "org": "Proof of Talk", "points": [0, 2] }, …],       orgs as in lib/cv.ts, points = indices
 *   "skills": [{ "group": "AI", "items": ["Claude", "Codex"] }, …] }        groups and items as in lib/cv.ts
 */
export type CvSpec = {
  slug: string;
  title?: string;
  line?: string;
  summary: string;
  experience: { org: string; points: number[] }[];
  skills: { group: string; items: string[] }[];
};

export type TailoredCv = { title: string; line: string; summary: string; experience: Experience[]; skills: Skill[] };

const DIR = path.join(process.cwd(), "content", "cv");
const bad = (file: string, m: string) => new Error(`content/cv/${file}: ${m}`);

export function tailor(file: string, raw: unknown): TailoredCv {
  const s = raw as CvSpec;
  if (!s || typeof s !== "object" || file !== `${s.slug}.json`) throw bad(file, "the file must be named <slug>.json and hold a JSON object");
  if (typeof s.summary !== "string" || s.summary.length < 40 || s.summary.length > 520) throw bad(file, '"summary" must be 40 to 520 characters');
  const exp = s.experience.map((e) => {
    const master = experience.find((x) => x.org === e.org);
    if (!master) throw bad(file, `unknown org "${e.org}"`);
    const points = e.points.map((i) => {
      if (!master.points[i]) throw bad(file, `${e.org} has no point ${i}`);
      return master.points[i];
    });
    return { ...master, points };
  });
  const sk = s.skills.map((g) => {
    const master = skills.find((x) => x.group === g.group);
    if (!master) throw bad(file, `unknown skill group "${g.group}"`);
    const have = master.items.split(/, (?![^(]*\))/);
    for (const i of g.items) if (!have.includes(i)) throw bad(file, `"${i}" is not in the master ${g.group} skills`);
    return { group: g.group, items: g.items.join(", ") };
  });
  return { title: s.title ?? me.title, line: s.line ?? me.line, summary: s.summary, experience: exp, skills: sk };
}

export function cvSlugs(): string[] {
  return existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)) : [];
}

export function getTailoredCv(slug: string): TailoredCv | undefined {
  const file = `${slug}.json`;
  if (!cvSlugs().includes(slug)) return undefined;
  return tailor(file, JSON.parse(readFileSync(path.join(DIR, file), "utf8")));
}
