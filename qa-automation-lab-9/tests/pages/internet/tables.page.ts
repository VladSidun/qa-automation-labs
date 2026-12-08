import { type Page } from '@playwright/test';

export class TablesPage {
  constructor(private readonly page: Page) {}

  private get table() {
    return this.page.locator('#table1');
  }

  get rows() {
    return this.table.locator('tbody').getByRole('row');
  }

  get names() {
    return this.table.locator('tbody td:first-child');
  }

  get dueAmounts() {
    return this.table.locator('tbody td:nth-child(4)');
  }

  async open() {
    await this.page.goto('/tables');
  }

  customer(lastName: string) {
    const exactName = this.page.getByRole('cell', {
      name: lastName,
      exact: true,
    });
    const row = this.rows.filter({ has: exactName });
    const cells = row.getByRole('cell');
    return { row, email: cells.nth(2), due: cells.nth(3) };
  }

  async sortByLastName() {
    await this.table.getByRole('columnheader', { name: 'Last Name' }).click();
  }
}

export class LargeTablePage {
  constructor(private readonly page: Page) {}

  private get table() {
    return this.page.locator('#large-table');
  }

  get rows() {
    return this.table.locator('tbody').getByRole('row');
  }

  async open() {
    await this.page.goto('/large');
  }

  column(number: number) {
    return this.table.getByRole('columnheader').nth(number - 1);
  }

  cell(row: number, column: number) {
    return this.rows
      .nth(row - 1)
      .getByRole('cell')
      .nth(column - 1);
  }
}
