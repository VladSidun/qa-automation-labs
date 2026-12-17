import { USERS } from '../data/session';
import { expect, test } from '../fixtures';

test.beforeEach(async ({ loginPage, page }) => {
  await loginPage.open();
  await loginPage.loginAs(USERS.standard);
  await page.goto('/cart.html');
});

test('локатор зламано: заголовок кошика', async ({ cartPage }) => {
  await expect(cartPage.title).toHaveText('Your Cart');
});

test.fixme('відсутня вимога: порожній кошик має показувати окреме повідомлення', async ({
  page,
}) => {
  // Список товарів порожній, а кнопка кошика має доступну назву «Cart, empty».
  // Окремого повідомлення в основній частині сторінки немає.
  await expect(
    page.getByText('Your cart is empty', { exact: true }),
  ).toBeVisible();
});
