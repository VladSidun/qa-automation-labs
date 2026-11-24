import { expect, test } from '@playwright/test';
import { USERS } from '../tests/data';
import { openInventory } from '../tests/support/swag-labs';

test('діагностика: навмисно очікуємо сім товарів замість шести', async ({
  page,
}) => {
  await openInventory(page, USERS.standard);
  await expect(page.getByTestId('inventory-item')).toHaveCount(7);
});
