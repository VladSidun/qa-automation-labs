import names from '../data/tricky-last-names.json' with { type: 'json' };
import { BIKE_LIGHT } from '../data/products';
import { expect, test } from '../fixtures';

for (const { value, reason } of names) {
  test(
    `прізвище: ${reason}`,
    { tag: '@last-name' },
    async ({ inventoryPage, cartPage, checkoutPage, makeCustomer }) => {
      await inventoryPage.product(BIKE_LIGHT).addToCart();
      await inventoryPage.header.openCart();
      await cartPage.checkout();
      await checkoutPage.fillCustomer(makeCustomer({ lastName: value }));
      await checkoutPage.continueToOverview();

      if (value === '') {
        await expect(checkoutPage.error).toHaveText(
          'Error: Last Name is required',
        );
        await expect(checkoutPage.page).toHaveURL(/checkout-step-one\.html$/);
      } else {
        await expect(checkoutPage.page).toHaveURL(/checkout-step-two\.html$/);
        await expect(checkoutPage.names).toHaveText([BIKE_LIGHT]);
      }
    },
  );
}
