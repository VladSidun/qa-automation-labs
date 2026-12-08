import { type Page } from '@playwright/test';

export class DropdownPage {
  constructor(private readonly page: Page) {}

  get dropdown() {
    return this.page.getByRole('combobox');
  }

  get selectedOption() {
    return this.dropdown.locator('option:checked');
  }

  async open() {
    await this.page.goto('/dropdown');
  }

  async choose(value: string) {
    await this.dropdown.selectOption({ value });
  }
}

export class CheckboxesPage {
  constructor(private readonly page: Page) {}

  get boxes() {
    return this.page.getByRole('checkbox');
  }

  get first() {
    return this.boxes.nth(0);
  }

  get second() {
    return this.boxes.nth(1);
  }

  async open() {
    await this.page.goto('/checkboxes');
  }

  async checkFirstAndUncheckSecond() {
    await this.first.check();
    await this.second.uncheck();
  }
}

export class SliderPage {
  constructor(private readonly page: Page) {}

  get slider() {
    return this.page.getByRole('slider');
  }

  get shownValue() {
    return this.page.locator('#range');
  }

  async open() {
    await this.page.goto('/horizontal_slider');
  }

  async resetToMinimum() {
    await this.slider.press('Home');
  }

  async moveRight(steps: number) {
    for (let step = 0; step < steps; step++) {
      await this.slider.press('ArrowRight');
    }
  }
}
