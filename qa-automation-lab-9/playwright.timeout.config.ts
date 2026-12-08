import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './experiments',
  timeout: 30_000,
  globalTimeout: 3_000,
  workers: 1,
  retries: 0,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'output/timeout/html' }],
  ],
  outputDir: 'output/timeout/test-results',
});
