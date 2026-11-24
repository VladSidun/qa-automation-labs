# Лабораторна 6 — Playwright

Варіант 12. Вебінтерфейс навчального магазину [Swag Labs](https://www.saucedemo.com/).
Виконавець — Сідун Владислав Владиславович, 4 курс, група ІПЗ 3.

## Запуск

Потрібні Node.js 24 і доступ до стенду. Команди виконуються з папки
`qa-automation-lab-6`.

```powershell
npm ci
npx playwright install chromium firefox
npm test
npm run lint
npm run typecheck
npm run format:check
npm run report
```

HTML-звіт — `playwright-report/index.html`. Для локального стенду, якщо його
надав викладач, можна встановити `$env:SWAG_LABS_BASE_URL = 'http://localhost:3000'`.

## Результат запуску

24 листопада 2026 року повний набір пройшов у Chromium і Firefox в
офіційному контейнері Playwright. Зафіксовано 16 звичайних успіхів і 4
очікувані падіння без несподіваних результатів. На цій машині нативний
Firefox не стартував через Windows SideBySide (mozglue). Для відтворення
підсумкового запуску з увімкненим Docker Desktop:

```powershell
pwsh -File scripts/test-docker.ps1
```

Звіт контейнера зберігається в `output/docker/playwright-report/index.html`.
Експеримент із паузами виконано в Chromium на Windows. У всіх трьох серіях
0 невдалих повторів із 10. Загальний час — 90,82 с для паузи 1000 мс,
76,55 с для твердження очікування та 129,46 с для паузи 5000 мс. У цьому
вимірі Login уже завершився до початку паузи.

## Що перевіряється

- `tests/locators.spec.ts` — роль, підказка, data-test, CSS та XPath знаходять
  те саме поле Username.
- `tests/login.spec.ts` — звичайний вхід, заблокований акаунт і порожня форма.
  В обох негативних сценаріях тест перевіряє повідомлення та URL сторінки входу.
- `tests/inventory.spec.ts` — шість товарів, повний порядок цін після
  сортування, лічильник під час додавання й видалення товару.
- `tests/problem-user.spec.ts` — два незалежні порівняння з
  `standard_user`. Рюкзак показує заглушку `sl-404`, а Sauce Labs Bolt
  T-Shirt не потрапляє до кошика після натискання Add to cart.

У кожному сценарії варіанта тест спочатку перевіряє очікувану поведінку
`standard_user` в окремому контексті. `test.fail` позначає очікуване
падіння перед твердженням для `problem_user`. Якщо дефект виправлять і
твердження пройде, Playwright повідомить про несподіваний успіх.

## Експеримент і діагностика

```powershell
npm run experiment
npx playwright test --config=experiments/diagnostics.config.ts --project=chromium
$trace = Get-ChildItem -LiteralPath 'results/diagnostics' -Recurse -Filter trace.zip |
    Select-Object -First 1
npx playwright show-trace $trace.FullName
```

Експеримент порівнює 10 послідовних запусків Chromium для кожного режиму.
Усі вимірювання зберігаються в `results/wait/`. Діагностичний тест навмисно
падає на очікуванні семи товарів. Основний набір запускається з `tests/`.
Команди для захисту є в [COMMANDS.md](COMMANDS.md), а пояснення в
[THEORY.md](THEORY.md).
