import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { caseIds } from "./cases";

/**
 * Per-company pages: one JSON file per company in content/for/<slug>.json,
 * rendered at /for/<slug>. Read and checked at build time; a bad file stops
 * the build with a message that names the file and the field.
 *
 * {
 *   "slug": "lumen-ai-7k2f",          lowercase letters, digits, dashes; ends in -<4 letters or digits>; same as the file name
 *   "company": "Lumen AI",
 *   "role": "Head of AI Systems",
 *   "intro": "2-3 sentence personal opening for them",
 *   "why": "one line on why them",
 *   "cases": ["proof-of-talk", "hq"],  1 to 3 ids from lib/cases.ts, no repeats
 *   "cv": true,                       true only if public/cv/<slug>.pdf exists
 *   "lang": "en" | "fr" | "ar",       ar renders right to left
 *   "made": "2026-12-11",             a real calendar date, YYYY-MM-DD
 *   "example": true                   optional; marks the sample file
 * }
 */

export type Lang = "en" | "fr" | "ar";

export type ForPage = {
  slug: string;
  company: string;
  role: string;
  intro: string;
  why: string;
  cases: string[];
  cv: boolean;
  lang: Lang;
  made: string;
  example?: boolean;
};

const DIR = path.join(process.cwd(), "content", "for");
const CV_DIR = path.join(process.cwd(), "public", "cv");

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*-[a-z0-9]{4}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const LANGS: readonly Lang[] = ["en", "fr", "ar"];
const REQUIRED = ["slug", "company", "role", "intro", "why", "cases", "cv", "lang", "made"] as const;
const ALLOWED = new Set<string>([...REQUIRED, "example"]);

function text(file: string, data: Record<string, unknown>, key: string, max: number): string {
  const v = data[key];
  if (typeof v !== "string" || !v.trim()) throw bad(file, `"${key}" must be a non-empty string`);
  if (v.length > max) throw bad(file, `"${key}" is ${v.length} characters; keep it under ${max}`);
  return v.trim();
}

function bad(file: string, message: string) {
  return new Error(`content/for/${file}: ${message}`);
}

function isRealDate(s: string) {
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** Checks one parsed file and returns it typed, or throws with a clear message. */
export function validateForPage(file: string, raw: unknown): ForPage {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) throw bad(file, "must be a JSON object");
  const data = raw as Record<string, unknown>;

  for (const key of REQUIRED) if (!(key in data)) throw bad(file, `missing "${key}"`);
  for (const key of Object.keys(data)) if (!ALLOWED.has(key)) throw bad(file, `unknown field "${key}"`);

  const slug = text(file, data, "slug", 80);
  if (!SLUG_RE.test(slug)) {
    throw bad(file, `"slug" "${slug}" must be lowercase letters, digits and dashes, ending in a dash and a 4-character suffix (like "lumen-ai-7k2f")`);
  }
  if (file !== `${slug}.json`) throw bad(file, `the file must be named "${slug}.json" to match its slug`);

  const cases = data.cases;
  if (!Array.isArray(cases) || cases.length < 1 || cases.length > 3) throw bad(file, `"cases" must list 1 to 3 case ids`);
  for (const id of cases) {
    if (typeof id !== "string" || !caseIds.includes(id)) {
      throw bad(file, `"cases" has "${String(id)}", which is not a case id. Valid ids: ${caseIds.join(", ")}`);
    }
  }
  if (new Set(cases).size !== cases.length) throw bad(file, `"cases" lists the same id twice`);

  if (typeof data.cv !== "boolean") throw bad(file, `"cv" must be true or false`);
  if (data.cv && !existsSync(path.join(CV_DIR, `${slug}.pdf`))) {
    throw bad(file, `"cv" is true but public/cv/${slug}.pdf does not exist`);
  }

  if (typeof data.lang !== "string" || !LANGS.includes(data.lang as Lang)) throw bad(file, `"lang" must be "en", "fr" or "ar"`);

  const made = text(file, data, "made", 10);
  if (!DATE_RE.test(made) || !isRealDate(made)) throw bad(file, `"made" must be a real date written YYYY-MM-DD`);

  if ("example" in data && typeof data.example !== "boolean") throw bad(file, `"example" must be true or false`);

  return {
    slug,
    company: text(file, data, "company", 120),
    role: text(file, data, "role", 160),
    intro: text(file, data, "intro", 900),
    why: text(file, data, "why", 300),
    cases: cases as string[],
    cv: data.cv,
    lang: data.lang as Lang,
    made,
    ...(data.example === true ? { example: true } : {}),
  };
}

let cache: ForPage[] | undefined;

/** Every per-company page. Throws (and so fails the build) on the first bad file. */
export function getForPages(): ForPage[] {
  if (cache) return cache;
  const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => !f.startsWith(".")) : [];
  cache = files.map((file) => {
    if (!file.endsWith(".json")) throw bad(file, "only .json files belong in content/for");
    let raw: unknown;
    try {
      raw = JSON.parse(readFileSync(path.join(DIR, file), "utf8"));
    } catch (e) {
      throw bad(file, `is not valid JSON (${(e as Error).message})`);
    }
    return validateForPage(file, raw);
  });
  return cache;
}

export const getForPage = (slug: string) => getForPages().find((p) => p.slug === slug);
