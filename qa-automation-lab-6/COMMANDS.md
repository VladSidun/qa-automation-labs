# Команди для демонстрації лабораторної 6

Почати з підпапки `qa-automation-lab-6`.

```powershell
npm ci
npx playwright install chromium firefox
npm test -- --workers=2
npm run report
```

## Локатори і варіант 12

```powershell
npx playwright codegen --test-id-attribute=data-test https://www.saucedemo.com/
npx playwright test tests/locators.spec.ts
npx playwright test tests/problem-user.spec.ts
npm run test:ui
```

У Codegen натиснути Pick locator і вибрати Username. У звіті Playwright
відкрити DEF-01 або DEF-02, щоб побачити очікувану помилку твердження.

## Експеримент з очікуванням

```powershell
npm run experiment
Get-Content -LiteralPath 'results/wait/summary.json'
```

## Навмисне падіння та трасування

```powershell
npx playwright test --config=experiments/diagnostics.config.ts --project=chromium
$trace = Get-ChildItem -LiteralPath 'results/diagnostics' -Recurse -Filter trace.zip |
    Select-Object -First 1
npx playwright show-trace $trace.FullName
npx playwright test --config=experiments/diagnostics.config.ts --project=chromium --ui
npx playwright test --config=experiments/diagnostics.config.ts --project=chromium --debug
```

У Trace Viewer вибрати перевірку `toHaveCount`, відкрити `Before` і
`Errors`, потім переглянути `Network` та `Console`. Очікуване значення
дорівнює 7, фактичне — 6.

За проблеми з запуском графічного Inspector використайте покроковий режим CLI:

```powershell
npx playwright test --config=experiments/diagnostics.config.ts --project=chromium --debug=cli
```

Під’єднайтесь командою attach із виводу Playwright. Команда step-over
виконує наступну дію, а resume продовжує тест.

## Перевірки коду

```powershell
npm run lint
npm run typecheck
npm run format:check
```
