import { type Dialog, type Page } from '@playwright/test';

export class DialogsPage {
  constructor(private readonly page: Page) {}

  get result() {
    return this.page.locator('#result');
  }

  async open() {
    await this.page.goto('/javascript_alerts');
  }

  async acceptAlert() {
    return this.handle('Click for JS Alert', (dialog) => dialog.accept());
  }

  async cancelConfirmation() {
    return this.handle('Click for JS Confirm', (dialog) => dialog.dismiss());
  }

  async answerPrompt(value: string) {
    return this.handle('Click for JS Prompt', (dialog) => dialog.accept(value));
  }

  private async handle(
    name: string,
    respond: (dialog: Dialog) => Promise<void>,
  ) {
    const handled = this.page.waitForEvent('dialog').then(async (dialog) => {
      const details = { type: dialog.type(), message: dialog.message() };
      await respond(dialog);
      return details;
    });
    const button = this.page.getByRole('button', { name, exact: true });
    const [details] = await Promise.all([handled, button.click()]);
    return details;
  }
}
