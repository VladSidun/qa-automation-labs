import { expect, type Page } from '@playwright/test';
import { INVENTORY_URL, type User } from '../data';

export async function submitLogin(page: Page, user: User) {
  await page.getByTestId('username').fill(user.username);
  await page.getByTestId('password').fill(user.password);
  await page.getByRole('button', { name: 'Login', exact: true }).click();
}

export async function openInventory(page: Page, user: User) {
  await page.goto('/');
  await submitLogin(page, user);
  await expect(page).toHaveURL(INVENTORY_URL);
  await expect(page.getByTestId('title')).toHaveText('Products');
}

export function productCard(page: Page, name: string) {
  return page.getByTestId('inventory-item').filter({
    has: page.getByRole('button', {
      name: 'View details for ' + name,
      exact: true,
    }),
  });
}
