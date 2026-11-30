import { expect, test } from '@playwright/test';

test('Hello World з’являється після динамічного завантаження', async ({
  page,
}) => {
  await page.goto('/dynamic_loading/2');
  const finish = page.locator('#finish');
  await expect(finish).toHaveCount(0);

  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await expect(finish).toBeVisible({ timeout: 15_000 });
  await expect(finish).toHaveText('Hello World!');
  await expect(page.locator('#loading')).toBeHidden();
});
