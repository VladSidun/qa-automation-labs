import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import console from 'node:console';
import process from 'node:process';

const output = process.env.LAB10_ARTIFACT_DIR ?? 'output/docker';
const args = ['run', '--rm', '--init', '--ipc=host'];
for (const [target, source] of Object.entries({
  'playwright-report': resolve(output, 'playwright-report'),
  'test-results': resolve(output, 'test-results'),
  'blob-report': resolve(output, 'blob-report'),
  'tests/__snapshots__': resolve('tests/__snapshots__'),
})) {
  mkdirSync(source, { recursive: true });
  args.push('--mount', `type=bind,source=${source},target=/app/${target}`);
}
args.push(
  '--env',
  'LAB10_VISUAL_ACCOUNT',
  '--env',
  'LAB9_FAIL_INVENTORY',
  'shop-tests-lab10',
  'npm',
  'test',
  '--',
  ...process.argv.slice(2),
);
const result = spawnSync('docker', args, { stdio: 'inherit' });
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
