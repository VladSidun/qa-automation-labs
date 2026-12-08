import { type Page } from '@playwright/test';
import { Header } from '../components/header.component';
import { ProductCard } from '../components/product-card.component';

export class InventoryPage {
  get header() {
    return new Header(this.page.getByTestId('primary-header'));
  }

  get title() {
    return this.page.getByTestId('title');
  }

  get cards() {
    return this.page.getByTestId('inventory-item');
  }

  get prices() {
    return this.cards.getByTestId('inventory-item-price');
  }

  private get sort() {
    return this.page.getByTestId('product-sort-container');
  }

  constructor(readonly page: Page) {}

  async open() {
    await this.page.goto('/inventory.html');
  }

  product(name: string) {
    const details = this.page.getByRole('button', {
      name: 'View details for ' + name,
      exact: true,
    });
    return new ProductCard(this.cards.filter({ has: details }), name);
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sort.selectOption(option);
  }
}
