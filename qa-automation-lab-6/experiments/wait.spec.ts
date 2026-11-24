import { expect, test } from '@playwright/test';
import { INVENTORY_URL, USERS } from '../tests/data';
import { submitLogin } from '../tests/support/swag-labs';

test('вхід із затримкою під performance_glitch_user', async ({ page }) => {
  await page.goto('/');
  await submitLogin(page, USERS.slow);

  if (process.env.LAB6_WAIT_MODE === 'expect') {
    await expect(page).toHaveURL(INVENTORY_URL);
    return;
  }

  const pause = process.env.LAB6_WAIT_MODE === 'pause-1000' ? 1000 : 5000;
  // Навмисна фіксована пауза тільки для експерименту з методички.
  await page.waitForTimeout(pause);
  const title = await page.getByTestId('title').allTextContents();
  expect({ url: page.url(), title }).toEqual({
    url: expect.stringMatching(INVENTORY_URL),
    title: ['Products'],
  });
});
