import { EMPTY_STORAGE_STATE, INVENTORY_URL, USERS } from '../data/session';
import { expect, test } from '../fixtures';

test.use({ storageState: EMPTY_STORAGE_STATE });

test.beforeEach(async ({ loginPage }) => {
  await loginPage.open();
});

test('поле Username приймає введення', async ({ loginPage }) => {
  await loginPage.enterUsername('locator-probe');
  await expect.poll(() => loginPage.usernameValue()).toBe('locator-probe');
});

test(
  'коректний вхід відкриває каталог',
  { tag: '@smoke' },
  async ({ loginPage, page }) => {
    await loginPage.loginAs(USERS.standard);
    await expect(page).toHaveURL(INVENTORY_URL);
  },
);

test('заблокований акаунт залишається на сторінці входу', async ({
  loginPage,
  page,
}) => {
  await loginPage.loginAs(USERS.locked);
  await expect(loginPage.error).toContainText(/locked out/i);
  await expect(page).toHaveURL(/\/$/);
});

test('порожня форма залишається на сторінці входу', async ({
  loginPage,
  page,
}) => {
  await loginPage.submitEmptyForm();
  await expect(loginPage.error).toContainText(/Username is required/i);
  await expect(page).toHaveURL(/\/$/);
});
