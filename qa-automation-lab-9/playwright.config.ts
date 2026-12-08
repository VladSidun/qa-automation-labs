import { defineConfig, devices } from '@playwright/test';
import { AUTH_STATE } from './tests/data/session';

const swagBaseURL =
  process.env.SWAG_LABS_BASE_URL ?? 'https://www.saucedemo.com';
const internetBaseURL =
  process.env.THE_INTERNET_BASE_URL ?? 'https://the-internet.herokuapp.com';

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  globalTimeout: 180_000,
  forbidOnly: Boolean(process.env.CI),
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: 2,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results', detail: false }],
  ],
  use: {
    ...devices['Desktop Chrome'],
    actionTimeout: 15_000,
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts$/,
      use: { baseURL: swagBaseURL },
    },
    {
      name: 'chromium',
      testMatch: '**/swag/*.spec.ts',
      dependencies: ['setup'],
      use: { baseURL: swagBaseURL, storageState: AUTH_STATE.standard },
    },
    {
      name: 'the-internet',
      testMatch: '**/internet/*.spec.ts',
      use: { baseURL: internetBaseURL },
    },
  ],
});
