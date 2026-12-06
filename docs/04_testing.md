# Testing, security and quality

## Automated checks
`docs/evidence/run_checks.py` (Playwright/Chromium) executed locally on 2026-12-06 at desktop 1280 px and mobile 375 px: language switching, html lang, titles, sections, alt text, horizontal scroll, console errors, form validation. All passed; see `tests.csv` T-01..T-10.

## Manual user testing
Date: 2026-12-06. Tester: a friend (name not published for privacy).
Device and browser: iphone 14, safari.
Tested on the deployed site https://24b031827.freedev.app:
- Russian version (T-11): text is understandable, no errors found.
- Kazakh version (T-12): all special letters display correctly, no errors found.
- Menu button and contact form worked on the phone.
Defects found: none. Corrections made: none.

## Defects and corrections
None recorded yet. Add real defects only.

## HTTPS, input validation, secrets, authentication, failure handling, backup
- HTTPS: verify on the deployed InfinityFree URL (T-13).
- Input validation: contact form rejects empty input, maxlength 1000, text only via textContent (no HTML injection).
- Secrets: none in repository.
- Authentication: not used.
- Failure handling: localStorage wrapped in try/catch; unknown language falls back to English.
- Backup: GitHub repository.
