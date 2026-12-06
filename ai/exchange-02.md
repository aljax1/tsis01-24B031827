---
id: 2
date: 2026-12-06
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: implementation
---
## Prompt summary
Supplied the real name of my previous school so the placeholder in the Education section could be replaced.

## Exact prompt
КГУ «Общеобразовательная школа № 117»

## Complete response
Школа вписана в `src/i18n.js` на всех трёх языках, архив пересобран.
- KK: КММ «№ 117 жалпы білім беретін мектеп»
- RU: КГУ «Общеобразовательная школа № 117»
- EN: Municipal State Institution "General Education School No. 117"
Заглушек в квадратных скобках на сайте больше нет. В docs/02_content_privacy.md школа отмечена как публичная, из known_limitations убран пункт про школу. Казахский вариант переведён ассистентом, нужно проверить, как школа называется официально по-казахски.

## Output used
The three `edu2` strings in src/i18n.js and the updated privacy table.

## Problems found
The Kazakh and English names are translations by the assistant, not official names.

## Changes made
src/i18n.js (edu2 in kk/ru/en), docs/02_content_privacy.md, submission.json.

## Verification sources
Opened the site in KK, RU and EN and read the Education block; checked that no text in square brackets remains (grep on i18n.js).
