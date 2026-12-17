// spec: specs/cart.agent-plan.md
// seed: tests/seed.spec.ts
import { BACKPACK, BIKE_LIGHT } from '../data/products';
import { INVENTORY_URL, USERS } from '../data/session';
import { expect, test } from '../fixtures';

test.describe('Кошик Swag Labs', () => {
  test.beforeEach(async ({ page, loginPage, inventoryPage, cartPage }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard);
    await expect(page).toHaveURL(INVENTORY_URL);
    await inventoryPage.header.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.names).toHaveCount(0);
  });

  test('P2. Повернення до каталогу з порожнього кошика', async ({
    page,
    inventoryPage,
    cartPage,
  }) => {
    // 1. У порожньому кошику натисніть Continue Shopping.
    await page
      .getByRole('button', { name: 'Continue Shopping', exact: true })
      .click();
    await expect(page).toHaveURL(INVENTORY_URL);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.cards.first()).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Cart, empty', exact: true }),
    ).toBeVisible();

    // 2. Натисніть кнопку кошика у шапці каталогу, не додаючи товарів.
    await inventoryPage.header.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.names).toHaveCount(0);
  });

  test('P5. Видалення одного товару з двох', async ({
    page,
    inventoryPage,
  }) => {
    const rows = page.getByTestId('cart-list').getByTestId('inventory-item');
    const backpackRow = rows.filter({
      has: page.getByText(BACKPACK, { exact: true }),
    });
    const bikeLightRow = rows.filter({
      has: page.getByText(BIKE_LIGHT, { exact: true }),
    });

    // 1. Через Continue Shopping перейдіть до каталогу, додайте Sauce Labs Backpack і Sauce Labs Bike Light та відкрийте кошик.
    await page
      .getByRole('button', { name: 'Continue Shopping', exact: true })
      .click();
    await inventoryPage.product(BACKPACK).addToCart();
    await inventoryPage.product(BIKE_LIGHT).addToCart();
    await inventoryPage.header.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(rows).toHaveCount(2);
    await expect(backpackRow).toBeVisible();
    await expect(bikeLightRow).toBeVisible();
    await expect(inventoryPage.header.cartBadge).toHaveText('2');

    // 2. У рядку Sauce Labs Backpack натисніть Remove.
    await backpackRow
      .getByRole('button', { name: 'Remove', exact: true })
      .click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(backpackRow).toHaveCount(0);
    await expect(rows).toHaveCount(1);
    await expect(bikeLightRow).toBeVisible();
    await expect(bikeLightRow.getByTestId('item-quantity')).toHaveText('1');
    await expect(bikeLightRow.getByTestId('inventory-item-price')).toHaveText(
      '$9.99',
    );
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('P8. Оформлення з порожнього кошика і валідація порожньої форми', async ({
    page,
    cartPage,
    checkoutPage,
  }) => {
    const form = page.getByRole('form', {
      name: 'Checkout information',
      exact: true,
    });

    // 1. У початковому порожньому кошику натисніть Checkout.
    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(page.getByTestId('title')).toHaveText(
      'Checkout: Your Information',
    );
    for (const name of ['First Name', 'Last Name', 'Zip/Postal Code']) {
      const field = form.getByRole('textbox', { name, exact: true });
      await expect(field).toBeVisible();
      await expect(field).toHaveValue('');
    }
    await expect(
      page.getByRole('button', { name: 'Cart, empty', exact: true }),
    ).toBeVisible();

    // 2. Залиште всі поля порожніми та натисніть Continue.
    await checkoutPage.continueToOverview();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutPage.error).toBeVisible();
    await expect(checkoutPage.error).toHaveText(
      'Error: First Name is required',
    );

    // 3. Натисніть Cancel.
    await form.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.names).toHaveCount(0);
  });
});
