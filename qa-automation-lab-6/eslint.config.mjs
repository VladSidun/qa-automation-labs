import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['playwright-report/', 'test-results/', 'results/', 'output/'] },
  js.configs.recommended,
  tseslint.configs.recommended,
);
