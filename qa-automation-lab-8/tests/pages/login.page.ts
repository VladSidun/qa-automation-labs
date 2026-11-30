import { type Page } from '@playwright/test';
import { type User } from '../data/session';

export class LoginPage {
  get error() {
    return this.page.getByTestId('error');
  }

  private get username() {
    return this.page.getByTestId('username');
  }

  private get password() {
    return this.page.getByTestId('password');
  }

  private get submit() {
    return this.page.getByRole('button', { name: 'Login', exact: true });
  }

  constructor(readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async enterUsername(value: string) {
    await this.username.fill(value);
  }

  async usernameValue() {
    return this.username.inputValue();
  }

  async submitEmptyForm() {
    await this.submit.click();
  }

  async loginAs(user: User) {
    await this.enterUsername(user.username);
    await this.password.fill(user.password);
    await this.submit.click();
  }
}
