# TSIS #01 personal website

## Student
Kairbek Abulkhair, KBTU Information Systems, ID 24B031827.

## Links
- Site: see submission.json
- Repository: see submission.json

## Scope
Single-page trilingual (KK/RU/EN) personal website with sections intro, education, subjects, activities, projects, plans, contact, privacy. No backend, no authentication.

## How to run
`cd src && python3 -m http.server 8000`, open http://localhost:8000. Automated checks: `python3 docs/evidence/run_checks.py http://localhost:8000/` (needs Playwright).

## Repository map
- `src/` site (index.html, style.css, i18n.js, assets/) uploaded to InfinityFree htdocs
- `docs/` requirements, privacy, design, tests, diagrams, evidence
- `ai/` real AI exchanges
- `submission/` final package files

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
