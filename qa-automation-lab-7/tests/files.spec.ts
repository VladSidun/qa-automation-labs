import { stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';

test('форма вивантажує навчальний текстовий файл', async ({ page }) => {
  await page.goto('/upload');
  const fixture = fileURLToPath(
    new URL('./files/upload-sample.txt', import.meta.url),
  );
  await page.locator('#file-upload').setInputFiles(fixture);
  await page.getByRole('button', { name: 'Upload', exact: true }).click();

  await expect(
    page.getByRole('heading', { name: 'File Uploaded!' }),
  ).toBeVisible();
  await expect(page.locator('#uploaded-files')).toHaveText('upload-sample.txt');
});

test('браузер завантажує файл 1Mb.dat та зберігає його в артефактах', async ({
  page,
}, testInfo) => {
  await page.goto('/download');
  const filename = '1Mb.dat';
  const link = page.getByRole('link', { name: filename, exact: true });
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    link.click(),
  ]);

  expect(download.suggestedFilename()).toBe(filename);
  const target = testInfo.outputPath(filename);
  await download.saveAs(target);
  expect((await stat(target)).size).toBeGreaterThan(0);
});
