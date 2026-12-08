import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { AUTH_STATE, INVENTORY_URL, USERS } from './data/session';
import { expect, test as setup } from './fixtures';

for (const account of ['standard', 'problem'] as const) {
  setup(
    'зберігає сесію ' + USERS[account].username,
    async ({ loginPage, page }) => {
      await loginPage.open();
      await loginPage.loginAs(USERS[account]);
      await expect(page).toHaveURL(INVENTORY_URL);
      const path = AUTH_STATE[account];
      await mkdir(dirname(path), { recursive: true });
      await page.context().storageState({ path });
    },
  );
}
