import { BACKPACK, BOLT_T_SHIRT } from '../data/products';
import { expect, test } from '../fixtures';

test('DEF-01: під problem_user фото має відповідати рюкзаку', async ({
  inventoryPage,
  problemInventoryPage,
}) => {
  const reference = inventoryPage.product(BACKPACK).image;
  const image = problemInventoryPage.product(BACKPACK).image;
  await expect(reference).toHaveAttribute('src', /sauce-backpack.+\.jpg$/);
  const expectedSrc = await reference.getAttribute('src');
  if (expectedSrc === null) throw new Error('Еталонне фото не має src');
  await expect(image).toBeVisible();

  test.fail(true, 'DEF-01: problem_user бачить sl-404 замість фото рюкзака');
  await expect(image).toHaveAttribute('src', expectedSrc);
});

test('DEF-02: під problem_user футболка Bolt має додаватися до кошика', async ({
  inventoryPage,
  problemInventoryPage,
}) => {
  const reference = inventoryPage.product(BOLT_T_SHIRT);
  await reference.addToCart();
  await expect(inventoryPage.header.cartBadge).toHaveText('1');
  await expect(reference.removeButton).toBeVisible();

  await expect(problemInventoryPage.header.cartBadge).toHaveCount(0);
  await problemInventoryPage.product(BOLT_T_SHIRT).addToCart();
  test.fail(
    true,
    'DEF-02: лічильник кошика відсутній після додавання футболки Bolt',
  );
  await expect(problemInventoryPage.header.cartBadge).toHaveText('1');
});
