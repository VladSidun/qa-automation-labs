import { expect, test } from '../fixtures/internet';

test('посилання створює нову вкладку та зберігає вихідну', async ({
  windowsPage,
}) => {
  await windowsPage.open();
  const child = await windowsPage.openChild();
  try {
    await expect(child.page).toHaveURL(/\/windows\/new$/);
    await expect(child.heading).toBeVisible();
    await expect(windowsPage.page).toHaveURL(/\/windows$/);
    await expect(windowsPage.heading).toBeVisible();
  } finally {
    await child.close();
  }
});

test('редактор TinyMCE приймає введення усередині iframe', async ({
  editorPage,
}) => {
  await editorPage.open();
  const text = 'Текст, уведений автотестом';

  await expect(editorPage.editor).toBeEditable();
  await editorPage.enterText(text);
  await expect(editorPage.editor).toHaveText(text);
});

test('Hello World з’являється після динамічного завантаження', async ({
  dynamicPage,
}) => {
  await dynamicPage.open();
  await expect(dynamicPage.result).toHaveCount(0);
  await dynamicPage.start();
  await expect(dynamicPage.result).toBeVisible({ timeout: 15_000 });
  await expect(dynamicPage.result).toHaveText('Hello World!');
  await expect(dynamicPage.loading).toBeHidden();
});
