import { expect, test, type Dialog, type Page } from '@playwright/test';

async function handleDialog(
  page: Page,
  buttonName: string,
  respond: (dialog: Dialog) => Promise<void>,
) {
  const handled = page.waitForEvent('dialog').then(async (dialog) => {
    const details = { type: dialog.type(), message: dialog.message() };
    await respond(dialog);
    return details;
  });
  const button = page.getByRole('button', { name: buttonName, exact: true });
  const [details] = await Promise.all([handled, button.click()]);
  return details;
}

test.describe('Браузерні діалоги', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/javascript_alerts');
  });

  test('alert приймається та показує підтвердження', async ({ page }) => {
    const dialog = await handleDialog(page, 'Click for JS Alert', (box) =>
      box.accept(),
    );
    expect(dialog).toEqual({ type: 'alert', message: 'I am a JS Alert' });
    await expect(page.locator('#result')).toHaveText(
      'You successfully clicked an alert',
    );
  });

  test('confirm скасовується та показує Cancel', async ({ page }) => {
    const dialog = await handleDialog(page, 'Click for JS Confirm', (box) =>
      box.dismiss(),
    );
    expect(dialog).toEqual({ type: 'confirm', message: 'I am a JS Confirm' });
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
  });

  test('prompt приймає та відображає введений текст', async ({ page }) => {
    const value = 'Тестове значення';
    const dialog = await handleDialog(page, 'Click for JS Prompt', (box) =>
      box.accept(value),
    );
    expect(dialog).toEqual({ type: 'prompt', message: 'I am a JS prompt' });
    await expect(page.locator('#result')).toHaveText('You entered: ' + value);
  });
});
