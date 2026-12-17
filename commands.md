## Лабораторна 1

- `npm test` - прогін усіх тестів.
- `npm test -- tests/average.test.ts` - тести середнього арифметичного.
- `npm run test:watch -- --watch tests/average.test.ts` - автоматичний перезапуск тестів після збереження файлу;
- `npm run coverage` - прогін тестів і створення звіту покриття.
- `Invoke-Item .\coverage\index.html` - відкрити звіт покриття в браузері.
- `npm run lint` - перевірка коду лінтером.
- `npm run typecheck` - перевірка типів TypeScript.

## Лабораторна 2

- `npm test` - прогін усіх тестів.
- `npm test -- tests/order.test.ts` - тести модуля замовлення.
- `npm test -- tests/installment.test.ts` - тести розстрочки, варіант 12.
- `npm run coverage` - прогін тестів і створення звіту покриття.
- `Invoke-Item .\coverage\index.html` - відкрити звіт покриття в браузері.
- `npm run lint` - перевірка коду лінтером.
- `npm run typecheck` - перевірка типів TypeScript.

## Лабораторна 3

Виконувати в папці `qa-automation-lab-3`.

- `npm test` - прогін усіх тестів.
- `npm test -- tests/parking.test.ts` - тести паркування.
- `npm test -- tests/insurance.test.ts` - тести страховки, варіант 12.
- `npm run test:watch -- --watch tests/insurance.test.ts` - перезапуск тестів після збереження.
- `npm run coverage` - тести та звіт покриття.
- `Invoke-Item .\coverage\index.html` - відкрити звіт у браузері.
- `npm run lint` - перевірка коду лінтером.
- `npm run typecheck` - перевірка типів TypeScript.
- `git log --oneline --reverse lab-2..lab-3` - історія кроків TDD.

## Лабораторна 4

- `npm test` - прогін усіх тестів.
- `npm test -- tests/upload-service.test.ts` - тести сервісу завантаження.
- `npm test -- tests/http-file-storage.test.ts` - перевірка HTTP через MSW.
- `npm test -- tests/state-vs-interaction.test.ts` - стан і взаємодія.
- `npm run coverage` - тести та звіт покриття.
- `Invoke-Item .\coverage\index.html` - відкрити звіт.
- `npm run lint` - перевірка коду.
- `npm run typecheck` - перевірка типів.

## Лабораторна 5

- `npm test` - прогін усіх API-тестів.
- `npm test -- tests/sku.test.ts` - перевірки SKU, варіант 12.
- `npm run coverage` - тести й покриття застосунку.
- `Invoke-Item .\coverage\index.html` - відкрити покриття.
- `npm start` - сервер для Postman на порту 3000.
- `npm run test:newman` - колекція з 8 запитів; сервер має працювати.
- `npm run lint` - аналіз коду.
- `npm run typecheck` - перевірка типів.

## Лабораторна 10

`qa-automation-lab-10`. Локальний запуск Playwright потребує Chromium. Для візуального порівняння запускай Docker Desktop.

- `npm ci` - встановити залежності за package-lock.json.
- `npm run test:oracle` - порівняти результати трьох запитів ШІ на помилковій знижці.
- `npm run test:mutations` - перевірити п’ять мутацій знижки та три мутації доставки.
- `npm run test:stable` - запустити unit-тести й п’ять повторів API та UI сценаріїв на чотирьох воркерах.
- `docker build -t shop-tests-lab10 .` - зібрати образ із зафіксованою версією Playwright.
- `npm run docker:test -- -c playwright.visual.config.ts` - перевірити каталог і сторінку розрахунку за еталонами.
- `npm run report` - відкрити HTML-звіт останнього локального прогону.
- `gh run list --branch lab-10 --limit 6` - знайти прогони конвеєра лабораторної на GitHub.
