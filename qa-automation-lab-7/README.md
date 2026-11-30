# Лабораторна 7 — складні сценарії UI

Варіант 12. Playwright і TypeScript. Об’єкт перевірок — навчальний стенд
[The Internet](https://the-internet.herokuapp.com/).

## Запуск

Команди виконуються в папці `qa-automation-lab-7`. Потрібні Node.js 24, npm і
доступ до стенду.

```powershell
npm ci
npx playwright install chromium
npm test
npm run report
```

Для варіанта 12 окремо:

```powershell
npm test -- tests/large-table.spec.ts
```

У лабораторії за потреби можна передати адресу наданого викладачем стенду
через `THE_INTERNET_BASE_URL`. Playwright записує звіт у
`playwright-report/index.html`, а файли тестів — у `test-results/`.
Для інтерактивного запуску є `npm run test:ui`.

## Структура

| Файл                             | Сценарії                                             |
| -------------------------------- | ---------------------------------------------------- |
| `playwright.config.ts`           | Chromium, базова адреса, тайм-аути та звіти          |
| `tests/forms.spec.ts`            | Dropdown, прапорці, повзунок                         |
| `tests/tables.spec.ts`           | Рядки, пошук Conway, сортування, сума                |
| `tests/dialogs.spec.ts`          | Alert, confirm і prompt                              |
| `tests/files.spec.ts`            | Вивантаження навчального TXT та завантаження 1Mb.dat |
| `tests/browser-contexts.spec.ts` | Нова вкладка і редактор TinyMCE у фреймі             |
| `tests/dynamic.spec.ts`          | Поява Hello World! і зникнення індикатора            |
| `tests/large-table.spec.ts`      | 50 рядків та комірка 10.16, варіант 12               |

## Результати

На публічному стенді в Chromium пройшли 17 тестів. У першій таблиці
`/tables` є чотири платежі на суму 251 USD. Саме цю фактичну суму перевірено.
Для варіанта 12 рядок і стовпець рахуються від одиниці, а індекси `nth()` —
від нуля. У `/large` рядок 10 і стовпець 16 дають текст `10.16`.

```powershell
npm run lint
npm run typecheck
npm run format:check
```

Теоретична підготовка до захисту — у [THEORY.md](THEORY.md).
