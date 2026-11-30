import { expect, test } from '@playwright/test';

test.describe('Таблиця даних', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/tables');
  });

  test('перша таблиця містить чотири рядки даних', async ({ page }) => {
    const rows = page.locator('#table1 tbody').getByRole('row');
    await expect(rows).toHaveCount(4);
  });

  test('рядок Conway містить правильні email і суму', async ({ page }) => {
    const row = page
      .locator('#table1 tbody')
      .getByRole('row')
      .filter({
        has: page.getByRole('cell', { name: 'Conway', exact: true }),
      });
    await expect(row).toHaveCount(1);
    const cells = row.getByRole('cell');
    await expect(cells.nth(2)).toHaveText('tconway@earthlink.net');
    await expect(cells.nth(3)).toHaveText('$50.00');
  });

  test('заголовок Last Name перемикає напрям сортування', async ({ page }) => {
    const table = page.locator('#table1');
    const names = table.locator('tbody td:first-child');
    await expect(names).toHaveCount(4);
    const ascending = (await names.allTextContents()).toSorted((a, b) =>
      a.localeCompare(b),
    );
    const header = table.getByRole('columnheader', { name: 'Last Name' });

    await header.click();
    await expect(names).toHaveText(ascending);

    await header.click();
    await expect(names).toHaveText(ascending.toReversed());
  });

  test('сума чотирьох платежів становить $251.00', async ({ page }) => {
    const amounts = page.locator('#table1 tbody td:nth-child(4)');
    await expect(amounts).toHaveCount(4);
    const values = await amounts.allTextContents();
    const totalCents = values
      .map((value) => Math.round(Number(value.trim().replace(/^\$/, '')) * 100))
      .reduce((sum, cents) => sum + cents, 0);

    expect(totalCents).toBe(25_100);
  });
});
