import { expect, test } from '@playwright/test';

test('випадний список обирає Option 2', async ({ page }) => {
  await page.goto('/dropdown');
  const dropdown = page.getByRole('combobox');
  await dropdown.selectOption({ value: '2' });
  await expect(dropdown).toHaveValue('2');
  await expect(dropdown.locator('option:checked')).toHaveText('Option 2');
});

test('перший прапорець позначено, другий очищено', async ({ page }) => {
  await page.goto('/checkboxes');
  const boxes = page.getByRole('checkbox');
  await expect(boxes).toHaveCount(2);
  const first = boxes.nth(0);
  const second = boxes.nth(1);

  await first.check();
  await second.uncheck();

  await expect(first).toBeChecked();
  await expect(second).not.toBeChecked();
});

test('повзунок зміщується до 1.5 за три кроки', async ({ page }) => {
  await page.goto('/horizontal_slider');
  const slider = page.getByRole('slider');
  await slider.press('Home');
  await expect(slider).toHaveValue('0');

  for (let step = 0; step < 3; step++) {
    await slider.press('ArrowRight');
  }

  await expect(slider).toHaveValue('1.5');
  await expect(page.locator('#range')).toHaveText('1.5');
});
