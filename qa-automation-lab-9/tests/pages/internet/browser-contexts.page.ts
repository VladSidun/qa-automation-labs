import { type Page } from '@playwright/test';

export class WindowsPage {
  constructor(readonly page: Page) {}

  get heading() {
    return this.page.getByRole('heading', { name: 'Opening a new window' });
  }

  async open() {
    await this.page.goto('/windows');
  }

  async openChild() {
    const [child] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.page.getByRole('link', { name: 'Click Here', exact: true }).click(),
    ]);
    return new ChildWindow(child);
  }
}

export class ChildWindow {
  constructor(readonly page: Page) {}

  get heading() {
    return this.page.getByRole('heading', { name: 'New Window' });
  }

  async close() {
    await this.page.close();
  }
}

export class EditorPage {
  constructor(private readonly page: Page) {}

  get editor() {
    return this.page.frameLocator('#mce_0_ifr').locator('#tinymce');
  }

  async open() {
    await this.page.goto('/iframe');
  }

  async enterText(text: string) {
    await this.editor.fill(text);
  }
}
