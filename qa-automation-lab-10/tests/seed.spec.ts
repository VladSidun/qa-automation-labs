import { USERS, INVENTORY_URL } from './data/session';
import { expect, test } from './fixtures';

test('seed переходимо до кошика після входу', async ({
  loginPage,
  inventoryPage,
  page,
}) => {
  await loginPage.open();
  await loginPage.loginAs(USERS.standard);
  await expect(page).toHaveURL(INVENTORY_URL);
  await inventoryPage.header.openCart();
  await expect(page).toHaveURL(/cart\.html$/);
});
