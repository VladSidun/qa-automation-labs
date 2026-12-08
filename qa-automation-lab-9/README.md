# Лабораторна 9. Контейнеризація та CI/CD

Варіант 12. Набори Playwright із лабораторної 8 перевіряють Swag Labs і The Internet.
Контейнер відтворює середовище Linux, а GitHub Actions запускає послідовність
`quick → smoke → regression → report`. `regression` має чотири паралельні шарди.

## Локальний запуск і Docker

Потрібні Node.js 24 або 26, npm і Docker. Для Allure 2 у CI використано Java 17. Якщо Java старіша, задай JAVA_HOME на встановлену JDK 17 або новішу.
Команди виконуй у `qa-automation-lab-9`.

```powershell
npm ci
npx playwright install chromium
npm test
docker build -t shop-tests-lab9 .
npm run docker:test
npm run report
npm run report:allure
npm run allure:open
```

`docker:test` монтує `playwright-report/`, `test-results/`, `blob-report/` і
`allure-results/` на хост. Артефакти доступні після завершення контейнера.
Перед повторною локальною генерацією Allure з чистого прогону очисти
`allure-results/` або використовуй окремий каталог результатів.

```powershell
npm run docker:test -- --grep "@smoke"
npm test -- --grep-invert "@smoke"
npm test -- --grep "варіант 12"
```

Smoke позначено у трьох сценаріях. Це вхід, додавання товару до кошика і
наскрізна покупка на $51.81. Проєкт `setup` готує дві сесії для Swag Labs.

## Конвеєр і артефакти

Конфігурація міститься в `.github/workflows/tests.yml` у корені репозиторію.

| Завдання      | Ліміт | Результат                               |
| ------------- | ----- | --------------------------------------- |
| quick         | 5 хв  | ESLint, TypeScript, Prettier            |
| smoke         | 6 хв  | Критичні сценарії, HTML у разі помилки  |
| regression    | 8 хв  | Повний набір, blob та Allure по шардах  |
| report        | 6 хв  | Зведені HTML, JSON та Allure            |
| suite-timeout | 3 хв  | Експеримент із глобальним таймаутом     |
| job-timeout   | 1 хв  | Експеримент із лімітом завдання Actions |

Кожен звичайний виклик Playwright також має `globalTimeout: 180_000`.
Окремий тест має ліміт 45 с, твердження — 10 с. Це різні рівні, тож таймер
цілого набору може зупинити кілька тестів, які окремо вкладаються у свої бюджети.

`full-report` містить об’єднаний HTML і вкладення. `regression-summary` містить
JSON. `allure-report` показує іменовані кроки й вкладення. `allure-history`
зберігається для наступних прогонів і відновлюється з попереднього успішного
прогону `lab-9`, якщо артефакт ще доступний.

## Відтворення експериментів

- `lab-9-diagnostics` змінює очікування числа карток у регресії з 6 на 7. За
  помилки Playwright додає знімок, trace і номер шарду до звіту.
- `lab-9-unsharded` запускає той самий регресійний набір у одному завданні
  для порівняння з матрицею.
- `lab-9-timeout` додає дві контрольовані вправи. Playwright припиняє набір
  після 3 с, а GitHub Actions зупиняє завдання через 1 хвилину. Звичайні
  перевірки та звіт працюють окремо.

```powershell
npm run test:timeout
gh run list --limit 8
```

`test:timeout` завершується кодом 1 і залишає звіт в `output/timeout/html/`.
Це очікуваний результат вправи.

[Конспект до захисту](THEORY.md)
