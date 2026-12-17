import { expect, test } from '../fixtures/quote';

test(
  'котирування з маскованим часом',
  { tag: '@visual' },
  async ({ quotePage }) => {
    await quotePage.calculate('2000', 'EU', true);
    await expect(quotePage.total).toHaveText('2100.00 грн');
    await expect(quotePage.generatedAt).toHaveText(/^\d{4}-\d{2}-\d{2}T/);
    await expect(quotePage.page).toHaveScreenshot('quote.png', {
      fullPage: true,
      animations: 'disabled',
      mask: [quotePage.generatedAt],
      maxDiffPixelRatio: 0.01,
    });
  },
);
