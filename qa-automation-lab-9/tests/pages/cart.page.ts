import { type Page } from '@playwright/test';

export class CartPage {
  get title() {
    return this.page.getByTestId('title');
  }

  get names() {
    return this.page
      .getByTestId('cart-list')
      .getByTestId('inventory-item-name');
  }

  private get checkoutButton() {
    return this.page.getByRole('button', {
      name: 'Checkout',
      exact: true,
    });
  }

  constructor(private readonly page: Page) {}

  async checkout() {
    await this.checkoutButton.click();
  }
}
