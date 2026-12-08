import { type Page } from '@playwright/test';
import { Header } from '../components/header.component';
import { type Customer } from '../data/factories';

export class CheckoutPage {
  get error() {
    return this.page.getByTestId('error');
  }

  get names() {
    return this.page
      .getByTestId('cart-list')
      .getByTestId('inventory-item-name');
  }

  get subtotal() {
    return this.page.getByTestId('subtotal-label');
  }

  get tax() {
    return this.page.getByTestId('tax-label');
  }

  get total() {
    return this.page.getByTestId('total-label');
  }

  get completeHeader() {
    return this.page.getByTestId('complete-header');
  }

  get header() {
    return new Header(this.page.getByTestId('primary-header'));
  }

  private get firstName() {
    return this.page.getByTestId('firstName');
  }

  private get lastName() {
    return this.page.getByTestId('lastName');
  }

  private get postalCode() {
    return this.page.getByTestId('postalCode');
  }

  private get continueButton() {
    return this.page.getByRole('button', { name: 'Continue', exact: true });
  }

  private get finishButton() {
    return this.page.getByRole('button', { name: 'Finish', exact: true });
  }

  constructor(readonly page: Page) {}

  async fillCustomer(customer: Customer) {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
  }

  async continueToOverview() {
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }
}
