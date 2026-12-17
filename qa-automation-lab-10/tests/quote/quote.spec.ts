import { expect, test } from '../fixtures/quote';

test(
  'форма показує суму з безплатною доставкою на порозі',
  { tag: '@smoke' },
  async ({ quotePage }) => {
    await quotePage.calculate('2000');
    await expect(quotePage.shipping).toHaveText('0.00 грн');
    await expect(quotePage.total).toHaveText('1900.00 грн');
  },
);

test('зміна регіону та доставки оновлює підсумок', async ({ quotePage }) => {
  await quotePage.calculate('2000', 'EU', true);
  await expect(quotePage.shipping).toHaveText('200.00 грн');
  await expect(quotePage.total).toHaveText('2100.00 грн');
});

test('помилка порожньої суми очищає попередній результат', async ({
  quotePage,
}) => {
  await quotePage.calculate('2000');
  await expect(quotePage.total).toHaveText('1900.00 грн');
  await quotePage.calculate('');
  await expect(quotePage.error).toHaveText('Перевірте суму товарів.');
  await expect(quotePage.total).toHaveText('—');
});
