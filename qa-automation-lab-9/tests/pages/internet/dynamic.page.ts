import { type Page } from '@playwright/test';

export class DynamicPage {
  constructor(private readonly page: Page) {}

  get result() {
    return this.page.locator('#finish');
  }

  get loading() {
    return this.page.locator('#loading');
  }

  async open() {
    await this.page.goto('/dynamic_loading/2');
  }

  async start() {
    await this.page.getByRole('button', { name: 'Start', exact: true }).click();
  }
}
