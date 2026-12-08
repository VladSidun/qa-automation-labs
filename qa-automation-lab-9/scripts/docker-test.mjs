import console from 'node:console';
import process from 'node:process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const args = ['run', '--rm', '--init', '--ipc=host'];
for (const directory of [
  'playwright-report',
  'test-results',
  'blob-report',
  'allure-results',
]) {
  const target = resolve(directory);
  mkdirSync(target, { recursive: true });
  args.push('--mount', `type=bind,source=${target},target=/app/${directory}`);
}
args.push(
  '--env',
  'LAB9_FAIL_INVENTORY',
  'shop-tests-lab9',
  'npm',
  'test',
  '--',
);
args.push(...process.argv.slice(2));
const result = spawnSync('docker', args, { stdio: 'inherit' });
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
