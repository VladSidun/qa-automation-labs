import { type Page } from '@playwright/test';

export class QuotePage {
  constructor(readonly page: Page) {}

  get total() {
    return this.page.getByTestId('total');
  }
  get shipping() {
    return this.page.getByTestId('shipping');
  }
  get generatedAt() {
    return this.page.getByTestId('generated-at');
  }
  get error() {
    return this.page.getByRole('alert');
  }

  async open() {
    await this.page.goto('/');
  }

  async calculate(
    subtotal: string,
    region: 'UA' | 'EU' = 'UA',
    expedited = false,
  ) {
    await this.page.getByLabel('Сума товарів, грн').fill(subtotal);
    await this.page.getByLabel('Регіон').selectOption(region);
    await this.page.getByLabel('Прискорена доставка').setChecked(expedited);
    await this.page.getByRole('button', { name: 'Розрахувати' }).click();
  }
}
