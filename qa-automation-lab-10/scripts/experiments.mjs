import { spawnSync } from 'node:child_process';
import console from 'node:console';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import process from 'node:process';

const mode = process.argv[2];
if (mode !== 'oracle' && mode !== 'mutations') {
  throw new Error('Use oracle or mutations');
}

const output = resolve('output', mode);
mkdirSync(output, { recursive: true });
const workspace = mkdtempSync(join(output, 'run-'));
const vitest = resolve('node_modules/vitest/vitest.mjs');
const discount = readFileSync('src/discount.ts', 'utf8');
const shipping = readFileSync('src/shipping.ts', 'utf8');

function replace(source, original, mutant) {
  if (source.split(original).length !== 2) {
    throw new Error(
      `Source does not contain exactly one match for ${original}`,
    );
  }
  return source.replace(original, mutant);
}

function run(label, testFile, sourceFile, source) {
  const directory = join(workspace, label);
  const test = join(directory, testFile);
  const file = join(directory, sourceFile);
  mkdirSync(dirname(test), { recursive: true });
  mkdirSync(dirname(file), { recursive: true });
  copyFileSync(testFile, test);
  writeFileSync(file, source);
  const report = join(directory, 'result.json');
  const result = spawnSync(
    process.execPath,
    [
      vitest,
      'run',
      '--root',
      directory,
      '--reporter=json',
      '--outputFile',
      report,
    ],
    { encoding: 'utf8' },
  );
  if (result.error) throw result.error;
  writeFileSync(join(directory, 'terminal.log'), result.stdout + result.stderr);
  const details = JSON.parse(readFileSync(report, 'utf8'));
  const total = details.numTotalTests;
  const failed = details.numFailedTests;
  if (!total || ![0, 1].includes(result.status)) {
    throw new Error(`No usable test results for ${label}`);
  }
  const failedTitles = details.testResults.flatMap((suite) =>
    suite.assertionResults
      .filter((assertion) => assertion.status === 'failed')
      .map((assertion) => assertion.fullName),
  );
  if (
    failedTitles.length !== failed ||
    Boolean(failed) !== Boolean(result.status)
  ) {
    throw new Error(`Failure without test assertions for ${label}`);
  }
  return { label, total, failed, failedTitles };
}

let results;
if (mode === 'oracle') {
  const buggy = replace(discount, 'subtotal >= 2000', 'subtotal > 2000');
  results = ['a', 'b', 'c'].map((name) =>
    run(name, `experiments/oracle-${name}.test.ts`, 'src/discount.ts', buggy),
  );
} else {
  const discountTest = 'tests/unit/discount.test.ts';
  const shippingTest = 'tests/unit/shipping.test.ts';
  const cases = [
    [
      'discount',
      discountTest,
      'src/discount.ts',
      discount,
      [
        ['threshold', 'subtotal >= 2000', 'subtotal > 2000'],
        ['cap', 'Math.min(rate + promo, 0.25)', 'Math.min(rate + promo, 0.3)'],
        ['gold', 'gold: 0.1', 'gold: 0.01'],
        [
          'negative-promo',
          "  if (promo < 0) throw new Error('INVALID_PROMO');\n",
          '',
        ],
        [
          'promo-ignored',
          'Math.min(rate + promo, 0.25)',
          'Math.min(rate, 0.25)',
        ],
      ],
    ],
    [
      'shipping',
      shippingTest,
      'src/shipping.ts',
      shipping,
      [
        ['threshold', 'subtotalCents >= 200000', 'subtotalCents > 200000'],
        ['eu-base', "region === 'EU' ? 15000", "region === 'EU' ? 16000"],
        ['expedited', 'expedited ? 5000 : 0', 'false ? 5000 : 0'],
      ],
    ],
  ];
  results = cases.flatMap(([name, tests, file, source, mutations]) => {
    const baseline = run(`${name}-baseline`, tests, file, source);
    if (baseline.failed) throw new Error(`Baseline failed for ${name}`);
    return [
      baseline,
      ...mutations.map(([id, original, mutant]) =>
        run(`${name}-${id}`, tests, file, replace(source, original, mutant)),
      ),
    ];
  });
}
console.table(
  results.map(({ label, total, failed }) => ({ label, total, failed })),
);
const summary = { mode, workspace, results };
writeFileSync(join(output, 'summary.json'), JSON.stringify(summary, null, 2));
if (
  mode === 'mutations' &&
  results.some(({ label, failed }) => !label.endsWith('-baseline') && !failed)
) {
  process.exitCode = 1;
}
