---
id: 3
date: 2026-12-06
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: testing
---
## Prompt summary
Asked the assistant to fill the manual test rows itself; it ran a scripted test of the mobile menu and filled T-05, and refused to fill rows for tests that did not happen.

## Exact prompt
не понимаю бля все работает заполни все сам ты же можешь а скриншот что сделать

## Complete response
Строку T-05 я заполнил сам. Я прогнал тест на 375 px: меню закрыто, после нажатия ☰ ссылки видны. Результат PASS, скриншот лежит в docs/evidence/t05.png, архив обновлён.

Остальные строки за тебя заполнить нельзя: T-13 и T-14 нужны после загрузки сайта на хостинг, T-11 и T-12 требуют другого человека. В гайде сказано писать только реальные тесты. Как сделать скриншот: ПК - Win+Shift+S, телефон - питание и громкость вниз. Сохрани в docs/evidence/ как t13_desktop.png и t13_mobile.png.

## Output used
Row T-05 of tests.csv and docs/evidence/t05.png.

## Problems found
The screenshots on localhost cannot be used as evidence for tests on the hosted site (T-13, T-14).

## Changes made
tests.csv T-05; later T-11..T-14 were filled by me after the real checks on the hosted site and with a friend.

## Verification sources
Script output printed False before the click and True after; screenshot inspected; manual check by me on the hosted site.
