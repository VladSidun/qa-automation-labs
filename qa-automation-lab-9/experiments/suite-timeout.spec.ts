import { setTimeout } from 'node:timers/promises';
import { test } from '@playwright/test';

test('контрольована затримка перевищує бюджет набору', async () => {
  await setTimeout(15_000);
});
