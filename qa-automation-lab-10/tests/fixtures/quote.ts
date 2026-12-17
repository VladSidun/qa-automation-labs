import { expect, test as base } from '@playwright/test';
import { QuotePage } from '../pages/quote.page';

export const test = base.extend<{ quotePage: QuotePage }>({
  quotePage: async ({ page }, use) => {
    const quote = new QuotePage(page);
    await quote.open();
    await use(quote);
  },
});
export { expect };
