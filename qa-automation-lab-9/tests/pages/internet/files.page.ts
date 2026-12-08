import { type Page } from '@playwright/test';

export class UploadPage {
  constructor(private readonly page: Page) {}

  get successHeading() {
    return this.page.getByRole('heading', { name: 'File Uploaded!' });
  }

  get uploadedFilename() {
    return this.page.locator('#uploaded-files');
  }

  async open() {
    await this.page.goto('/upload');
  }

  async upload(path: string) {
    await this.page.locator('#file-upload').setInputFiles(path);
    await this.page
      .getByRole('button', { name: 'Upload', exact: true })
      .click();
  }
}

export class DownloadPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/download');
  }

  async download(filename: string) {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.page.getByRole('link', { name: filename, exact: true }).click(),
    ]);
    return download;
  }
}
