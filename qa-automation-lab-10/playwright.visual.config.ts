import { defineConfig, devices } from '@playwright/test';
import { AUTH_STATE } from './tests/data/session';

const local = 'http://127.0.0.1:4173';
const shop = process.env.SWAG_LABS_BASE_URL ?? 'https://www.saucedemo.com';

export default defineConfig({
  testDir: './tests',
  snapshotPathTemplate: '{testDir}/__snapshots__/{arg}{ext}',
  outputDir: './test-results/visual',
  workers: 1,
  retries: 0,
  timeout: 45_000,
  updateSnapshots: 'none',
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report/visual' }],
  ],
  use: {
    ...devices['Desktop Chrome'],
    viewport: { width: 1280, height: 720 },
    trace: 'retain-on-failure',
  },
  webServer: { command: 'npm start', url: local },
  projects: [
    {
      name: 'setup',
      testMatch: '**/auth.setup.ts',
      use: { baseURL: shop, testIdAttribute: 'data-test' },
    },
    {
      name: 'swag-visual',
      testMatch: '**/visual/inventory.spec.ts',
      dependencies: ['setup'],
      use: {
        baseURL: shop,
        testIdAttribute: 'data-test',
        storageState:
          process.env.LAB10_VISUAL_ACCOUNT === 'problem'
            ? AUTH_STATE.problem
            : AUTH_STATE.standard,
      },
    },
    {
      name: 'quote-visual',
      testMatch: '**/visual/quote.spec.ts',
      use: { baseURL: local },
    },
  ],
});
