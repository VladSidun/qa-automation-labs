import { expect, test } from '@playwright/test';
import { INVENTORY_URL, LOGIN_URL, USERS } from './data';
import { submitLogin } from './support/swag-labs';

test.describe('Вхід до системи', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('коректні дані відкривають каталог', async ({ page }) => {
    await submitLogin(page, USERS.standard);

    await expect(page).toHaveURL(INVENTORY_URL);
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('title')).toBeVisible();
  });

  test('заблокований акаунт залишається на сторінці входу', async ({
    page,
  }) => {
    await submitLogin(page, USERS.locked);

    const error = page.getByTestId('error');
    await expect(error).toBeVisible();
    await expect(error).toContainText(/locked out/i);
    await expect(page).toHaveURL(LOGIN_URL);
  });

  test('порожні поля не дозволяють увійти', async ({ page }) => {
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    const error = page.getByTestId('error');
    await expect(error).toBeVisible();
    await expect(error).toContainText(/Username is required/i);
    await expect(page).toHaveURL(LOGIN_URL);
  });
});
