import { BIKE_LIGHT, ONESIE, THREE_PRODUCTS } from '../data/products';
import { expect, test } from '../fixtures';

test('оформлення замовлення завершується подякою', async ({
  inventoryPage,
  cartPage,
  checkoutPage,
  makeCustomer,
}) => {
  await inventoryPage.product(BIKE_LIGHT).addToCart();
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutPage.fillCustomer(makeCustomer());
  await checkoutPage.continueToOverview();
  await checkoutPage.finish();
  await expect(checkoutPage.completeHeader).toHaveText(
    'Thank you for your order!',
  );
});

test('порожнє прізвище блокує перехід до огляду', async ({
  inventoryPage,
  cartPage,
  checkoutPage,
  makeCustomer,
}) => {
  await inventoryPage.product(ONESIE).addToCart();
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutPage.fillCustomer(makeCustomer({ lastName: '' }));
  await checkoutPage.continueToOverview();

  await expect(checkoutPage.error).toContainText('Last Name is required');
  await expect(checkoutPage.page).toHaveURL(/\/checkout-step-one\.html$/);
});

test(
  'варіант 12: купівля трьох товарів з підсумком 51.81 USD',
  { tag: '@smoke' },
  async (
    { inventoryPage, cartPage, checkoutPage, makeCustomer, customerSeed },
    testInfo,
  ) => {
    const expectedPrices = ['$29.99', '$9.99', '$7.99'];
    const taxCents = 384;
    const subtotalCents = expectedPrices
      .map((price) => Number(price.slice(1).replace('.', '')))
      .reduce((total, price) => total + price, 0);

    await test.step('Додати три товари та перевірити ціни', async () => {
      await expect(inventoryPage.header.cartBadge).toHaveCount(0);
      for (const [index, name] of THREE_PRODUCTS.entries()) {
        const card = inventoryPage.product(name);
        await expect(card.price).toHaveText(expectedPrices[index]);
        await card.addToCart();
      }
      await expect(inventoryPage.header.cartBadge).toHaveText('3');
    });

    await test.step('Перевірити склад кошика та перейти до оформлення', async () => {
      await inventoryPage.header.openCart();
      await expect(cartPage.names).toHaveText([...THREE_PRODUCTS]);
      await cartPage.checkout();
    });

    await test.step('Заповнити дані покупця та перейти до огляду', async () => {
      const customer = makeCustomer();
      await testInfo.attach('generated-customer', {
        body: JSON.stringify({ seed: customerSeed, customer }),
        contentType: 'application/json',
      });
      await checkoutPage.fillCustomer(customer);
      await checkoutPage.continueToOverview();
    });

    await test.step('Звірити товари, підсумок і податок', async () => {
      await expect(checkoutPage.names).toHaveText([...THREE_PRODUCTS]);
      await expect(checkoutPage.subtotal).toHaveText(
        'Item total: $' + (subtotalCents / 100).toFixed(2),
      );
      await expect(checkoutPage.tax).toHaveText(
        'Tax: $' + (taxCents / 100).toFixed(2),
      );
      await expect(checkoutPage.total).toHaveText(
        'Total: $' + ((subtotalCents + taxCents) / 100).toFixed(2),
      );
    });

    await test.step('Підтвердити замовлення та перевірити його завершення', async () => {
      await checkoutPage.finish();
      await expect(checkoutPage.page).toHaveURL(/\/checkout-complete\.html$/);
      await expect(checkoutPage.completeHeader).toHaveText(
        'Thank you for your order!',
      );
      await expect(checkoutPage.header.cartBadge).toHaveCount(0);
    });
  },
);
