---
id: 1
date: 2026-12-06
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: planning
---
## Prompt summary
Gave the assistant the assignment, the lesson file, the submission guide and the template; it planned the repository and built the first version.

## Exact prompt
(The first message had no typed text: a screenshot of the Teams assignment plus the files Lesson 14 - Software Engineering - TSIS 01.pdf, TSIS #01 Submission Guide 1.pdf and tsis01-template.zip.)

## Complete response
(Final message of the assistant; its tool calls are not reproduced.)

Я собрал репозиторий `tsis01-24B031827.zip` на основе шаблона. Он готов примерно наполовину: сайт и черновики документов сделаны, но реальные доказательства придётся добавить тебе.

Что уже сделано: сайт в `src/` на KK/RU/EN с кнопками `lang-kk/ru/en`, кнопкой меню `menu`, всеми 8 блоками `data-section`, сменой `<html lang>` и `<title>`, alt у картинок, без внешних библиотек. Playwright-проверки на десктопе и 375 px прошли. Документы: requirements.csv (9 FR, 7 NFR, 6 US, 9 AC, 2 итерации), tests.csv (14 тестов), диаграммы Mermaid, карта сайта и макеты, 01_requirements, 02_content_privacy, 03_design, 04_testing, README, AGENTS, LICENSES, submission.json.

Что нужно сделать тебе: заполнить школу и достижения, загрузить сайт на InfinityFree, провести ручной тест с другим человеком, заполнить ai/exchange-01…06, 05_ai_review, 06_deployment, 07_reflection, 08_checkpoints только реальными записями, создать GitHub-репозиторий, тег v1.0, собрать submission/ и отправить MS Forms с 40-символьным SHA.

## Output used
The generated site, docs 01-04, CSV files, diagrams and the check script were used as the base of the project.

## Problems found
School name was only a placeholder; contact text claimed the form sends messages (it does not); docs 05-08, ai/ and submission PDFs were not done.

## Changes made
Placeholders were replaced and the contact text corrected in later steps (exchange-02 and exchange-05). Remaining documents were completed afterwards.

## Verification sources
Submission guide PDF (required names, formats, markers); local Playwright run (docs/evidence/run_checks.py).
