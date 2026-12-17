import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: ['**/seed.spec.ts', '**/agent-exercises/*.spec.ts'],
  timeout: 15_000,
  expect: { timeout: 2000 },
  workers: 1,
  outputDir: 'output/agents/test-results',
  reporter: [['list']],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
