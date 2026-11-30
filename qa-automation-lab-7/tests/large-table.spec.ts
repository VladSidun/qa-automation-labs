import { expect, test } from '@playwright/test';

test('варіант 12: велика таблиця містить 50 рядків даних', async ({ page }) => {
  await page.goto('/large');
  const rows = page.locator('#large-table tbody').getByRole('row');
  await expect(rows).toHaveCount(50);
});

test('варіант 12: у рядку 10 і стовпці 16 міститься 10.16', async ({
  page,
}) => {
  await page.goto('/large');
  const table = page.locator('#large-table');
  const row = table.locator('tbody').getByRole('row').nth(9);

  await expect(table.getByRole('columnheader').nth(15)).toHaveText('16');
  await expect(row.getByRole('cell').nth(15)).toHaveText('10.16');
});
