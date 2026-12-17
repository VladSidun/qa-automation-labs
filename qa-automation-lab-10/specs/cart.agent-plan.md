# Swag Labs. План тестування кошика

## Application Overview

Кошик Swag Labs у браузері. За основу взято спостереження Playwright MCP для стандартного демо-сеансу. Кожен сценарій запускається незалежно, у новому контексті з tests/seed.spec.ts: користувач уже ввійшов і відкрив порожній кошик. Успіх означає виконання всіх очікувань сценарію. Розбіжність у маршруті, стані або тексті інтерфейсу означає провал. Сценарій P8 описує спостережувану поведінку поточної версії для порожнього кошика. Перевірка зупиняється на першій формі оформлення.

## Test Scenarios

### 1. Кошик Swag Labs

**Seed:** `tests/seed.spec.ts`

#### 1.1. P1. Початковий стан порожнього кошика

**File:** `tests/cart/empty-cart.spec.ts`

**Steps:**

1. Відкрийте кошик за допомогою seed та огляньте основний вміст. - expect: URL закінчується на /cart.html, відображається Your Cart. - expect: Видно заголовки QTY і Description. Рядків товарів і кнопок Remove у списку немає. - expect: Кнопка кошика має доступну назву Cart, empty, числової позначки немає. - expect: Відображаються кнопки Continue Shopping і Checkout.

#### 1.2. P2. Повернення до каталогу з порожнього кошика

**File:** `tests/cart/continue-shopping.spec.ts`

**Steps:**

1. У порожньому кошику натисніть Continue Shopping. - expect: Відкривається /inventory.html із заголовком Products і товарами. - expect: Кнопка кошика має доступну назву Cart, empty.
2. Натисніть кнопку кошика у шапці каталогу, не додаючи товарів. - expect: Відкривається /cart.html. Список товарів залишається порожнім.

#### 1.3. P3. Додавання одного товару та перевірка його даних

**File:** `tests/cart/add-one-product.spec.ts`

**Steps:**

1. Натисніть Continue Shopping. У картці Sauce Labs Backpack зафіксуйте опис і ціну $29.99 та натисніть Add to cart. - expect: Позначка кошика показує 1. У картці Backpack з’являється Remove.
2. Відкрийте кошик кнопкою у шапці. - expect: Відкривається /cart.html. Є рівно один рядок Sauce Labs Backpack із QTY 1 і кнопкою Remove. - expect: Опис збігається з описом у каталозі, ціна становить $29.99, позначка кошика показує 1.

#### 1.4. P4. Збереження першого товару під час додавання другого

**File:** `tests/cart/add-two-products.spec.ts`

**Steps:**

1. Перейдіть до каталогу через Continue Shopping, додайте Sauce Labs Backpack і відкрийте кошик. - expect: Відображається один рядок Backpack, позначка показує 1.
2. Натисніть Continue Shopping, додайте інший товар Sauce Labs Bike Light. - expect: Після повернення до каталогу Backpack має кнопку Remove. Після додавання Bike Light позначка кошика показує 2.
3. Знову відкрийте кошик. - expect: Відображаються рівно два рядки: Sauce Labs Backpack за $29.99 і Sauce Labs Bike Light за $9.99. У кожному рядку QTY 1. - expect: Позначка кошика показує 2.

#### 1.5. P5. Видалення одного товару з двох

**File:** `tests/cart/remove-one-of-two.spec.ts`

**Steps:**

1. Через Continue Shopping перейдіть до каталогу, додайте Sauce Labs Backpack і Sauce Labs Bike Light та відкрийте кошик. - expect: Видно обидва рядки. Позначка кошика показує 2.
2. У рядку Sauce Labs Backpack натисніть Remove. - expect: URL залишається /cart.html. Backpack зникає. Bike Light залишається єдиним рядком із QTY 1 і ціною $9.99. - expect: Позначка кошика змінюється на 1.

#### 1.6. P6. Видалення останнього товару

**File:** `tests/cart/remove-last-product.spec.ts`

**Steps:**

1. Через Continue Shopping перейдіть до каталогу, додайте лише Sauce Labs Bike Light та відкрийте кошик. - expect: Видно єдиний рядок Bike Light. Позначка кошика показує 1.
2. У рядку Bike Light натисніть Remove. - expect: Залишається сторінка Your Cart, рядків товарів немає, позначка зникає, доступна назва кнопки знову Cart, empty. - expect: Доступна кнопка Continue Shopping.

#### 1.7. P7. Спроба змінити кількість і повторно додати ту саму позицію

**File:** `tests/cart/quantity-read-only.spec.ts`

**Steps:**

1. Перейдіть до каталогу через Continue Shopping, додайте Sauce Labs Backpack та відкрийте кошик. - expect: Є один рядок Backpack, QTY показує 1.
2. Перевірте, чи можна збільшити QTY Backpack в інтерфейсі рядка. - expect: QTY 1 відображається звичайним текстом. У рядку немає поля редагування, селектора кількості або кнопок збільшення й зменшення. - expect: У рядку доступне видалення позиції через Remove.
3. Поверніться до каталогу через Continue Shopping і перевірте дії саме в картці Backpack. Відкрийте кошик знову. - expect: У картці Backpack доступна кнопка Remove, а дія Add to cart для цієї вже доданої позиції відсутня. - expect: Після повернення в кошик Backpack займає один рядок із QTY 1. Позначка кошика показує 1.

#### 1.8. P8. Оформлення з порожнього кошика і валідація порожньої форми

**File:** `tests/cart/empty-cart-checkout.spec.ts`

**Steps:**

1. У початковому порожньому кошику натисніть Checkout. - expect: Спостережувана поведінка: відкривається /checkout-step-one.html із заголовком Checkout: Your Information. - expect: Форма містить порожні First Name, Last Name та Zip/Postal Code. Кнопка кошика має доступну назву Cart, empty.
2. Залиште всі поля порожніми та натисніть Continue. - expect: Форма залишається на /checkout-step-one.html і показує повідомлення Error: First Name is required.
3. Натисніть Cancel. - expect: Відкривається /cart.html. Кошик залишається порожнім.
