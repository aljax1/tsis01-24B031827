# AI workflow and agentic review

## Context given to the agent
The agent (Claude, claude.ai chat) had the full source of src/ (index.html, i18n.js, style.css), docs/requirements.csv, AGENTS.md and the repository map from the same conversation, and was asked to review against requirements, security, accessibility and maintainability.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Contact section claimed contact goes "through this form" but the form sends nothing: misleading | accepted | Verified: the form only shows a message. Contact text now points to the GitHub profile and states the form is a demo | commit 8c562bd; src/i18n.js (contact_txt, form_note), src/index.html; tests T-06, T-07 |
| R-03 | Sticky header hides section titles after anchor jumps; add scroll-margin-top | accepted | Verified in browser: titles were under the header | commit 8c562bd; src/style.css (section scroll-margin-top) |
| R-04 | aria-labels of nav and language group were English-only | accepted | Verified: screen reader would read English on KK/RU pages | commit 8c562bd; src/i18n.js (nav_aria, lang_aria), src/index.html |
| R-05 | Error text color #b00020 has poor contrast in dark mode | accepted | Verified visually in dark mode; replaced with CSS variable --err | commit 8c562bd; src/style.css (--err) |
| R-02 | Page is empty without JavaScript; add server-side fallback | corrected | Full server-side rendering is out of scope for a static site, so only a minimal English <noscript> block with a GitHub link was added | commit 8c562bd; src/index.html (<noscript>) |
| R-06 | Add Content-Security-Policy meta tag | rejected | Site has no user HTML and no external assets; a meta CSP risks breaking the free host's injected scripts. Not verified on the host, so left out and listed as a limitation | not changed; no commit; docs/03_design.md (to add as limitation) |

Automated checks re-run after the fixes (docs/evidence/run_checks.py): all checks true, no console errors.
