import { type Locator } from '@playwright/test';

export class ProductCard {
  readonly price: Locator;
  readonly image: Locator;
  readonly addButton: Locator;
  readonly removeButton: Locator;

  constructor(root: Locator, name: string) {
    this.price = root.getByTestId('inventory-item-price');
    this.image = root.getByRole('img', { name, exact: true });
    this.addButton = root.getByRole('button', {
      name: 'Add to cart',
      exact: true,
    });
    this.removeButton = root.getByRole('button', {
      name: 'Remove',
      exact: true,
    });
  }

  async addToCart() {
    await this.addButton.click();
  }

  async remove() {
    await this.removeButton.click();
  }
}
