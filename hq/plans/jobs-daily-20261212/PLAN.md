# Jobs today: 12 applications (2026-12-12)

Repos: none

## What I understood
Find AI-systems jobs from public boards, write one tailored CV and company page for each, and hand the applications to HQ.

## Options considered
Render tailored CVs from a standalone HTML script, or from the site's own CV sheet.

## The chosen approach and why
The CV sheet is now one shared component; a company's CV is a small spec (content/cv) that can only reorder and pick from the master CV, rendered at /cv/<slug> and saved to PDF, so the layout is exactly the one Dani liked and nothing can be added.

## Steps
Sweep boards, research, write, make 12 CV PDFs and 12 company pages, open the pull request.

## What changes visibly
12 pages at /for/<slug> and 12 PDFs in /cv; /cv looks the same as before.

## Risks
| Risk | Answer |
| --- | --- |
| A tailored CV overflows one page | The script refuses it; all 12 fit |

## Done when
The pull request is merged and the pages are live.
