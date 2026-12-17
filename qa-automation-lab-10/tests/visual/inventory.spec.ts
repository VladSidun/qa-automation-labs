import { expect, test } from '../fixtures';

test(
  'каталог Swag Labs',
  { tag: '@visual' },
  async ({ inventoryPage, page }) => {
    await expect(inventoryPage.title).toHaveText('Products');
    // Capture only after images actually finish loading, including the shared broken-image placeholder.
    await expect
      .poll(() =>
        inventoryPage.cards
          .locator('img')
          .evaluateAll(
            (items) =>
              items.length > 0 &&
              items.every((item) => (item as HTMLImageElement).complete),
          ),
      )
      .toBe(true);
    await expect(page).toHaveScreenshot('inventory.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.01,
    });
  },
);
