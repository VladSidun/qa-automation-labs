import { expect, test } from '../fixtures/internet';

test.describe('Таблиця даних', () => {
  test.beforeEach(async ({ tablesPage }) => {
    await tablesPage.open();
  });

  test('перша таблиця містить чотири рядки даних', async ({ tablesPage }) => {
    await expect(tablesPage.rows).toHaveCount(4);
  });

  test('рядок Conway містить правильні email і суму', async ({
    tablesPage,
  }) => {
    const customer = tablesPage.customer('Conway');
    await expect(customer.row).toHaveCount(1);
    await expect(customer.email).toHaveText('tconway@earthlink.net');
    await expect(customer.due).toHaveText('$50.00');
  });

  test('заголовок Last Name перемикає напрям сортування', async ({
    tablesPage,
  }) => {
    const names = tablesPage.names;
    await expect(names).toHaveCount(4);
    const ascending = (await names.allTextContents()).toSorted((a, b) =>
      a.localeCompare(b),
    );

    await tablesPage.sortByLastName();
    await expect(names).toHaveText(ascending);
    await tablesPage.sortByLastName();
    await expect(names).toHaveText(ascending.toReversed());
  });

  test('сума чотирьох платежів становить 251 USD', async ({ tablesPage }) => {
    await expect(tablesPage.dueAmounts).toHaveCount(4);
    const values = await tablesPage.dueAmounts.allTextContents();
    const totalCents = values
      .map((value) => Math.round(Number(value.trim().replace(/^\$/, '')) * 100))
      .reduce((sum, cents) => sum + cents, 0);
    expect(totalCents).toBe(25_100);
  });
});

test('велика таблиця містить 50 рядків даних', async ({ largeTablePage }) => {
  await largeTablePage.open();
  await expect(largeTablePage.rows).toHaveCount(50);
});

test('велика таблиця має 10.16 у рядку 10 і стовпці 16', async ({
  largeTablePage,
}) => {
  await largeTablePage.open();
  await expect(largeTablePage.column(16)).toHaveText('16');
  await expect(largeTablePage.cell(10, 16)).toHaveText('10.16');
});
