import { defineConfig } from '@playwright/test';
import baseline from '../playwright.config';

export default defineConfig(baseline, {
  testDir: '.',
  testMatch: 'wait.spec.ts',
  outputDir: '../results/wait-test-results',
  use: { trace: 'off', screenshot: 'off' },
});
