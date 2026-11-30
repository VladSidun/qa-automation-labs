import { expect, test } from '@playwright/test';

test('посилання створює нову вкладку та зберігає вихідну', async ({
  page,
  context,
}) => {
  await page.goto('/windows');
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Click Here', exact: true }).click(),
  ]);

  try {
    await expect(newPage).toHaveURL(/\/windows\/new$/);
    await expect(
      newPage.getByRole('heading', { name: 'New Window' }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/windows$/);
    await expect(
      page.getByRole('heading', { name: 'Opening a new window' }),
    ).toBeVisible();
  } finally {
    await newPage.close();
  }
});

test('редактор TinyMCE приймає введення усередині iframe', async ({ page }) => {
  await page.goto('/iframe');
  const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
  const text = 'Текст, уведений автотестом';

  await expect(editor).toBeEditable();
  await editor.fill(text);
  await expect(editor).toHaveText(text);
});
