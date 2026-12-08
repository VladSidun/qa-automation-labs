import { expect, test } from '../fixtures/internet';

test('випадний список обирає Option 2', async ({ dropdownPage }) => {
  await dropdownPage.open();
  await dropdownPage.choose('2');
  await expect(dropdownPage.dropdown).toHaveValue('2');
  await expect(dropdownPage.selectedOption).toHaveText('Option 2');
});

test('перший прапорець позначено, другий очищено', async ({
  checkboxesPage,
}) => {
  await checkboxesPage.open();
  await expect(checkboxesPage.boxes).toHaveCount(2);
  await checkboxesPage.checkFirstAndUncheckSecond();
  await expect(checkboxesPage.first).toBeChecked();
  await expect(checkboxesPage.second).not.toBeChecked();
});

test('повзунок зміщується до 1.5 за три кроки', async ({ sliderPage }) => {
  await sliderPage.open();
  await sliderPage.resetToMinimum();
  await expect(sliderPage.slider).toHaveValue('0');
  await sliderPage.moveRight(3);
  await expect(sliderPage.slider).toHaveValue('1.5');
  await expect(sliderPage.shownValue).toHaveText('1.5');
});
