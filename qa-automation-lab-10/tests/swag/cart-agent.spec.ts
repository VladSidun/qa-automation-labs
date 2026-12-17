// Adapted from generated proposals P2 and P5 in tests/agent-exercises/cart-generated.spec.ts.
import { BACKPACK, BIKE_LIGHT } from '../data/products';
import { INVENTORY_URL } from '../data/session';
import { expect, test } from '../fixtures';

test('повернення до каталогу залишає кошик порожнім', async ({
  page,
  inventoryPage,
  cartPage,
}) => {
  await inventoryPage.header.openCart();
  await expect(cartPage.names).toHaveCount(0);

  await cartPage.continueShopping();
  await expect(page).toHaveURL(INVENTORY_URL);
  await expect(inventoryPage.title).toHaveText('Products');
  await expect(inventoryPage.header.cartBadge).toHaveCount(0);

  await inventoryPage.header.openCart();
  await expect(cartPage.title).toHaveText('Your Cart');
  await expect(cartPage.names).toHaveCount(0);
});

test('видалення однієї позиції залишає іншу з правильною ціною', async ({
  page,
  inventoryPage,
  cartPage,
}) => {
  await inventoryPage.product(BACKPACK).addToCart();
  await inventoryPage.product(BIKE_LIGHT).addToCart();
  await inventoryPage.header.openCart();
  await expect(cartPage.names).toHaveText([BACKPACK, BIKE_LIGHT]);
  await expect(inventoryPage.header.cartBadge).toHaveText('2');

  await cartPage.remove(BACKPACK);
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(cartPage.names).toHaveText([BIKE_LIGHT]);
  await expect(cartPage.quantity(BIKE_LIGHT)).toHaveText('1');
  await expect(cartPage.price(BIKE_LIGHT)).toHaveText('$9.99');
  await expect(inventoryPage.header.cartBadge).toHaveText('1');
});
