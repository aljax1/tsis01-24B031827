---
id: 6
date: 2026-12-06
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: review
---
## Prompt summary
Asked for a code review of the website against the requirements, security, accessibility and maintainability.

## Exact prompt
Review src/index.html, src/i18n.js and src/style.css against requirements.csv, security, accessibility and maintainability. List concrete findings.

## Complete response
Замечания по коду:
R-01 (высокая): раздел Contact обещает связь «через форму», но форма ничего не отправляет - вводит в заблуждение. Нужен реальный контакт или честная формулировка.
R-02 (средняя): без JavaScript страница пустая, нужен хотя бы <noscript> с английским текстом.
R-03 (средняя): закреплённая шапка перекрывает заголовки при переходе по якорям, нужен scroll-margin-top.
R-04 (низкая): aria-label меню (Main) и блока языков (Language) всегда английские.
R-05 (низкая): цвет ошибки #b00020 плохо читается на тёмном фоне.
R-06 (низкая): нет meta-заголовка CSP; для статического сайта без ввода в HTML риск низкий.
Предложение по решениям: принять R-01, R-03, R-05; R-02 принять в виде noscript; R-06 отклонить. Проверить каждое замечание самому.

## Output used
R-01, R-03, R-04, R-05 applied as suggested; R-02 applied in a smaller form; R-06 not applied.

## Problems found
The suggested reason for rejecting R-06 (a meta CSP might break the host's injected ads) was a guess and is not verified, so it is documented as a limitation and not as a fact.

## Changes made
See docs/05_ai_review.md for the final decisions and the evidence for each one.

## Verification sources
Opened the code and the hosted site to confirm each finding; re-ran run_checks.py.
