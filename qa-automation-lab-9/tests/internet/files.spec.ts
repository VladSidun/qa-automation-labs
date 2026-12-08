import { stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect, test } from '../fixtures/internet';

test('форма вивантажує навчальний текстовий файл', async ({ uploadPage }) => {
  await uploadPage.open();
  const path = fileURLToPath(
    new URL('../files/upload-sample.txt', import.meta.url),
  );
  await uploadPage.upload(path);

  await expect(uploadPage.successHeading).toBeVisible();
  await expect(uploadPage.uploadedFilename).toHaveText('upload-sample.txt');
});

test('браузер завантажує 1Mb.dat і зберігає в артефактах', async ({
  downloadPage,
}, testInfo) => {
  await downloadPage.open();
  const filename = '1Mb.dat';
  const download = await downloadPage.download(filename);
  expect(download.suggestedFilename()).toBe(filename);

  const target = testInfo.outputPath(filename);
  await download.saveAs(target);
  expect((await stat(target)).size).toBeGreaterThan(0);
});
