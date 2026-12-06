# Testing, security and quality

## Automated checks
`docs/evidence/run_checks.py` (Playwright/Chromium) was run on 2026-12-06 on the local build at desktop 1280 px and mobile 375 px: language switching, html lang, titles, the eight sections, image alt text, horizontal scroll, console errors, form validation. All passed (tests.csv T-01..T-10). It was re-run after the review fixes (R-01..R-05) with the same result. T-05 (mobile menu) was checked with a separate scripted run and screenshot `evidence/t05.png`.

## Manual user testing
Date: 2026-12-06. Tester: a friend (name not published for privacy), on a phone, on the deployed site https://24b031827.freedev.app.
- Russian version (T-11): text understandable, no errors found.
- Kazakh version (T-12): special letters display correctly, no errors found.
- Menu button and contact form worked.
I also opened the deployed site over HTTPS on desktop and phone and in two desktop browsers (T-13, T-14).

## Defects and corrections
- Local test run failed once with ERR_CONNECTION_REFUSED because the test web server was not running; the server was started in the same command and the run passed.
- Review findings R-01, R-03, R-04, R-05 (misleading contact text, header covering anchors, English-only aria labels, error colour contrast) were fixed; see 05_ai_review.md.

## HTTPS, input validation, secrets, authentication, failure handling, backup
- HTTPS: the public site is served over HTTPS (checked in the browser).
- Input validation: contact form rejects empty input, maxlength 1000, text shown only via textContent (no HTML injection).
- Secrets: none in the repository (no keys, passwords or tokens).
- Authentication: not used.
- Failure handling: localStorage access wrapped in try/catch; unknown language falls back to English; `<noscript>` fallback.
- Backup: GitHub repository.
