import { spawnSync } from 'node:child_process';
import console from 'node:console';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';

const outputDir = resolve('results', 'wait');
mkdirSync(outputDir, { recursive: true });

const summary = resolve(outputDir, 'summary.json');
rmSync(summary, { force: true });

const outcomes = [];
for (const mode of ['pause-1000', 'expect', 'pause-5000']) {
  const report = resolve(outputDir, mode + '.json');
  rmSync(report, { force: true });
  const run = spawnSync(
    process.execPath,
    [
      'node_modules/@playwright/test/cli.js',
      'test',
      '--config=experiments/wait.config.ts',
      '--project=chromium',
      '--workers=1',
      '--repeat-each=10',
      '--reporter=json',
    ],
    {
      env: {
        ...process.env,
        LAB6_WAIT_MODE: mode,
        PLAYWRIGHT_JSON_OUTPUT_FILE: report,
      },
      encoding: 'utf8',
    },
  );

  if (run.error || (run.status !== 0 && run.status !== 1)) {
    throw (
      run.error ?? new Error(run.stderr || 'Не вдалося запустити Playwright')
    );
  }

  const { stats, errors } = JSON.parse(readFileSync(report, 'utf8'));
  if (errors.length || stats.expected + stats.unexpected !== 10) {
    throw new Error('Експеримент не отримав 10 завершених прогонів: ' + mode);
  }

  outcomes.push({
    mode,
    passed: stats.expected,
    failed: stats.unexpected,
    durationMs: Math.round(stats.duration),
  });
}

writeFileSync(summary, JSON.stringify(outcomes, null, 2) + '\n');
console.table(outcomes);
