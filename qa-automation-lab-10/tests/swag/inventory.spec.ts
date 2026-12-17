import { BACKPACK, BIKE_LIGHT } from '../data/products';
import { expect, test } from '../fixtures';

test('каталог містить шість товарів', async ({ inventoryPage }, testInfo) => {
  await expect(inventoryPage.title).toHaveText('Products');
  const diagnosticRun = process.env.LAB9_FAIL_INVENTORY === '1';
  if (diagnosticRun) {
    const shard = testInfo.config.shard;
    await testInfo.attach('regression-shard', {
      body: shard ? `${shard.current}/${shard.total}` : 'unsharded',
      contentType: 'text/plain',
    });
  }
  await test.step('Перевірити кількість товарів у каталозі', async () => {
    await expect(inventoryPage.cards).toHaveCount(diagnosticRun ? 7 : 6);
  });
});

test('сортування за зростанням ціни впорядковує всі картки', async ({
  inventoryPage,
}) => {
  await inventoryPage.sortBy('lohi');
  await expect(inventoryPage.prices).toHaveText([
    '$7.99',
    '$9.99',
    '$15.99',
    '$15.99',
    '$29.99',
    '$49.99',
  ]);
});

test(
  'додавання рюкзака оновлює лічильник',
  { tag: '@smoke' },
  async ({ inventoryPage }) => {
    const card = inventoryPage.product(BACKPACK);
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
    await card.addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await expect(card.removeButton).toBeVisible();
  },
);

test('видалення ліхтаря очищає лічильник', async ({ inventoryPage }) => {
  const card = inventoryPage.product(BIKE_LIGHT);
  await card.addToCart();
  await expect(inventoryPage.header.cartBadge).toHaveText('1');
  await card.remove();
  await expect(inventoryPage.header.cartBadge).toHaveCount(0);
  await expect(card.addButton).toBeVisible();
});
