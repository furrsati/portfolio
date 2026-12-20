# Two tailored applications for 20 Dec

Repos: none

## What I understood
Find AI-systems jobs that suit Dani and write a tailored CV and company page for each.

## Options considered
Greenhouse, Ashby and Lever boards, RemoteOK, Remotive, We Work Remotely and this month's Hacker News thread were read. Most roles were US-only, senior (5 to 10+ years in Python, Go or Rust), or at companies already written to. Dropped on purpose: Tavily (Greenhouse form asks about right to work in the UK/EU and needs 5+ years of Python), Exa and e2b (Ashby, not a top fit), Celonis (5+ years of Python), Distru (the AI Product Engineer post is no longer on its board), Matcha.fm and Axion Lab (pages could not be opened without JavaScript). The one LinkedIn find (Computational Designer) was not opened and is not AI systems work, so it was skipped.

## The chosen approach and why
Two live roles, both top fits that justify an Ashby form: Mastra (Product Engineer, remote; TypeScript agents, close to HQ) and Chatbase (Software Engineer, Cairo; TypeScript, Next.js, Supabase and LLMs, the stack Dani uses daily).

## Steps
Specs in content/cv, pages in content/for, PDFs built with scripts/cv-for.mjs from a local dev server; lint and build pass.

## What changes visibly
Two pages at /for/<slug> and two CVs at /cv/<slug>.pdf.

## Risks
Both are Ashby forms, which have stopped on a picture test lately. Chatbase is on site in Cairo and does not mention visas.

## Done when
PR merged and pages live.
