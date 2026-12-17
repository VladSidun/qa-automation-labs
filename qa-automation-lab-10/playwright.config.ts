import { defineConfig, devices } from '@playwright/test';
import { AUTH_STATE } from './tests/data/session';

const shop = process.env.SWAG_LABS_BASE_URL ?? 'https://www.saucedemo.com';
const local = 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: 4,
  retries: 0,
  timeout: 45_000,
  globalTimeout: 300_000,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    ...devices['Desktop Chrome'],
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: { command: 'npm start', url: local },
  projects: [
    {
      name: 'setup',
      testMatch: '**/auth.setup.ts',
      use: { baseURL: shop, testIdAttribute: 'data-test' },
    },
    {
      name: 'swag',
      testMatch: '**/swag/*.spec.ts',
      dependencies: ['setup'],
      use: {
        baseURL: shop,
        storageState: AUTH_STATE.standard,
        testIdAttribute: 'data-test',
      },
    },
    {
      name: 'checkout',
      testMatch: ['**/api/*.spec.ts', '**/quote/*.spec.ts'],
      use: { baseURL: local },
    },
  ],
});
