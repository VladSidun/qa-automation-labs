import { expect, test as base } from '@playwright/test';
import {
  EditorPage,
  WindowsPage,
} from '../pages/internet/browser-contexts.page';
import { DialogsPage } from '../pages/internet/dialogs.page';
import { DynamicPage } from '../pages/internet/dynamic.page';
import { DownloadPage, UploadPage } from '../pages/internet/files.page';
import {
  CheckboxesPage,
  DropdownPage,
  SliderPage,
} from '../pages/internet/forms.page';
import { LargeTablePage, TablesPage } from '../pages/internet/tables.page';

type InternetPages = {
  dropdownPage: DropdownPage;
  checkboxesPage: CheckboxesPage;
  sliderPage: SliderPage;
  tablesPage: TablesPage;
  largeTablePage: LargeTablePage;
  dialogsPage: DialogsPage;
  uploadPage: UploadPage;
  downloadPage: DownloadPage;
  windowsPage: WindowsPage;
  editorPage: EditorPage;
  dynamicPage: DynamicPage;
};

export const test = base.extend<InternetPages>({
  dropdownPage: async ({ page }, use) => {
    await use(new DropdownPage(page));
  },
  checkboxesPage: async ({ page }, use) => {
    await use(new CheckboxesPage(page));
  },
  sliderPage: async ({ page }, use) => {
    await use(new SliderPage(page));
  },
  tablesPage: async ({ page }, use) => {
    await use(new TablesPage(page));
  },
  largeTablePage: async ({ page }, use) => {
    await use(new LargeTablePage(page));
  },
  dialogsPage: async ({ page }, use) => {
    await use(new DialogsPage(page));
  },
  uploadPage: async ({ page }, use) => {
    await use(new UploadPage(page));
  },
  downloadPage: async ({ page }, use) => {
    await use(new DownloadPage(page));
  },
  windowsPage: async ({ page }, use) => {
    await use(new WindowsPage(page));
  },
  editorPage: async ({ page }, use) => {
    await use(new EditorPage(page));
  },
  dynamicPage: async ({ page }, use) => {
    await use(new DynamicPage(page));
  },
});

export { expect };
