import { defineConfig } from '@playwright/test';
import baseline from '../playwright.config';

export default defineConfig(baseline, {
  testDir: '.',
  testMatch: 'diagnostics.spec.ts',
  outputDir: '../results/diagnostics',
  reporter: [['list']],
});
