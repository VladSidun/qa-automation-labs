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

test('варіант 12: купівля трьох товарів з підсумком 51.81 USD', async ({
  inventoryPage,
  cartPage,
  checkoutPage,
  makeCustomer,
  customerSeed,
}, testInfo) => {
  const expectedPrices = ['$29.99', '$9.99', '$7.99'];
  const taxCents = 384;
  const subtotalCents = expectedPrices
    .map((price) => Number(price.slice(1).replace('.', '')))
    .reduce((total, price) => total + price, 0);

  await expect(inventoryPage.header.cartBadge).toHaveCount(0);
  for (const [index, name] of THREE_PRODUCTS.entries()) {
    const card = inventoryPage.product(name);
    await expect(card.price).toHaveText(expectedPrices[index]);
    await card.addToCart();
  }
  await expect(inventoryPage.header.cartBadge).toHaveText('3');
  await inventoryPage.header.openCart();
  await expect(cartPage.names).toHaveText([...THREE_PRODUCTS]);
  await cartPage.checkout();

  const customer = makeCustomer();
  await testInfo.attach('generated-customer', {
    body: JSON.stringify({ seed: customerSeed, customer }),
    contentType: 'application/json',
  });
  await checkoutPage.fillCustomer(customer);
  await checkoutPage.continueToOverview();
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

  await checkoutPage.finish();
  await expect(checkoutPage.page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(checkoutPage.completeHeader).toHaveText(
    'Thank you for your order!',
  );
  await expect(checkoutPage.header.cartBadge).toHaveCount(0);
});
