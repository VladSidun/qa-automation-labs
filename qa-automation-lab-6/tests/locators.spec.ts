import { expect, test } from '@playwright/test';

test('п’ять стратегій знаходять одне поле Username', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('textbox', { name: 'Username', exact: true })
    .fill('locator-probe');

  const usernameLocators = [
    page.getByRole('textbox', { name: 'Username', exact: true }),
    page.getByPlaceholder('Username', { exact: true }),
    page.getByTestId('username'),
    page.locator('#user-name'),
    page.locator('xpath=//input[@id="user-name"]'),
  ];

  for (const locator of usernameLocators) {
    await expect(locator).toHaveCount(1);
    await expect(locator).toHaveValue('locator-probe');
  }
});
