import { expect, test as base } from '@playwright/test';
import { createCustomerFactory, seedFromTestTitle } from '../data/factories';
import { AUTH_STATE } from '../data/session';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { InventoryPage } from '../pages/inventory.page';
import { LoginPage } from '../pages/login.page';

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  problemInventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  customerSeed: number;
  makeCustomer: ReturnType<typeof createCustomerFactory>;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    const inventory = new InventoryPage(page);
    await inventory.open();
    await use(inventory);
  },
  problemInventoryPage: async ({ browser, baseURL }, use) => {
    const context = await browser.newContext({
      baseURL,
      storageState: AUTH_STATE.problem,
    });
    try {
      const inventory = new InventoryPage(await context.newPage());
      await inventory.open();
      await use(inventory);
    } finally {
      await context.close();
    }
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  customerSeed: [
    async ({ browserName }, use, testInfo) => {
      await use(seedFromTestTitle([browserName, ...testInfo.titlePath]));
    },
    { auto: true },
  ],
  makeCustomer: async ({ customerSeed }, use) => {
    await use(createCustomerFactory(customerSeed));
  },
});

export { expect };
