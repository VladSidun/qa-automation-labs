import { expect, test } from '@playwright/test';
import { BACKPACK, BIKE_LIGHT, USERS } from './data';
import { openInventory, productCard } from './support/swag-labs';

test.describe('Каталог товарів', () => {
  test.beforeEach(async ({ page }) => {
    await openInventory(page, USERS.standard);
  });

  test('каталог містить шість товарів', async ({ page }) => {
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('сортування за зростанням ціни впорядковує всі товари', async ({
    page,
  }) => {
    const sorter = page.getByTestId('product-sort-container');
    await sorter.selectOption('lohi');

    await expect(sorter).toHaveValue('lohi');
    await expect(page.getByTestId('inventory-item-price')).toHaveText([
      '$7.99',
      '$9.99',
      '$15.99',
      '$15.99',
      '$29.99',
      '$49.99',
    ]);
  });

  test('додавання рюкзака оновлює лічильник кошика', async ({ page }) => {
    const badge = page.getByTestId('shopping-cart-badge');
    const backpack = productCard(page, BACKPACK);

    await expect(badge).toHaveCount(0);
    await backpack.getByRole('button', { name: 'Add to cart' }).click();

    await expect(badge).toHaveText('1');
    await expect(
      backpack.getByRole('button', { name: 'Remove' }),
    ).toBeVisible();
  });

  test('видалення ліхтаря очищає лічильник кошика', async ({ page }) => {
    const bikeLight = productCard(page, BIKE_LIGHT);
    const add = bikeLight.getByRole('button', { name: 'Add to cart' });
    const badge = page.getByTestId('shopping-cart-badge');
    await add.click();
    await expect(badge).toHaveText('1');

    await bikeLight.getByRole('button', { name: 'Remove' }).click();

    await expect(badge).toHaveCount(0);
    await expect(add).toBeVisible();
  });
});
