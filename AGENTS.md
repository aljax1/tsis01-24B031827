# Agent instructions

## Scope
Static trilingual personal website in `src/`. No frameworks, no build step, no backend.

## Commands
- Serve: `cd src && python3 -m http.server 8000`
- Test: `python3 docs/evidence/run_checks.py http://localhost:8000/`

## Conventions
- All visible text lives in the `T` dictionary in `src/i18n.js` (kk, ru, en); HTML uses `data-i18n` keys.
- Keep `data-testid` (lang-kk, lang-ru, lang-en, menu) and `data-section` markers.
- Switching language must update `<html lang>` and `<title>`.
- Semantic HTML, alt text on every image, no external http:// assets, no inline secrets.
- Do not add private data (phone, address, grades, documents).

## Acceptance criteria
See `docs/requirements.csv` (AC-01 to AC-09) and `docs/tests.csv`.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
