import console from 'node:console';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const username =
  /getByTestId\(\s*['"]username['"]|getByPlaceholder\(\s*['"]Username['"]|getByRole\(\s*['"]textbox['"]\s*,\s*\{\s*name:\s*['"]Username['"]|locator\(\s*['"]#user-name['"]|locator\(\s*'xpath=\/\/input\[@id="user-name"\]'/g;
const productCard =
  /getByTestId\(\s*['"]inventory-item['"]|locator\(\s*['"]\.inventory_item['"]/g;

function inspect(directory) {
  const files = readdirSync(directory, { recursive: true })
    .filter((entry) => entry.endsWith('.ts'))
    .map((entry) => readFileSync(resolve(directory, entry), 'utf8'));
  const sources = files.join('\n');
  return {
    tutorialUsername: [...sources.matchAll(/getByPlaceholder\('Username'\)/g)]
      .length,
    tutorialCard: [...sources.matchAll(/locator\('\.inventory_item'\)/g)]
      .length,
    username: [...sources.matchAll(username)].length,
    productCard: [...sources.matchAll(productCard)].length,
  };
}

console.log(
  JSON.stringify(
    {
      before: inspect(resolve('../qa-automation-lab-6/tests')),
      after: inspect(resolve('tests')),
    },
    null,
    2,
  ),
);
