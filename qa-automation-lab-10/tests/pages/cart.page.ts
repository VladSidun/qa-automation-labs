import { type Page } from '@playwright/test';

export class CartPage {
  get title() {
    return this.page.getByTestId('title');
  }

  private get list() {
    return this.page.getByTestId('cart-list');
  }

  get names() {
    return this.list.getByTestId('inventory-item-name');
  }

  constructor(private readonly page: Page) {}

  private item(name: string) {
    return this.list.getByTestId('inventory-item').filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  quantity(name: string) {
    return this.item(name).getByTestId('item-quantity');
  }

  price(name: string) {
    return this.item(name).getByTestId('inventory-item-price');
  }

  async remove(name: string) {
    await this.item(name)
      .getByRole('button', { name: 'Remove', exact: true })
      .click();
  }

  async continueShopping() {
    await this.page
      .getByRole('button', { name: 'Continue Shopping', exact: true })
      .click();
  }

  async checkout() {
    await this.page
      .getByRole('button', { name: 'Checkout', exact: true })
      .click();
  }
}
