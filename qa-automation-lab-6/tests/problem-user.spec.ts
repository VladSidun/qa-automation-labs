import { expect, test } from '@playwright/test';
import { BACKPACK, USERS } from './data';
import { openInventory, productCard } from './support/swag-labs';

const BOLT_T_SHIRT = 'Sauce Labs Bolt T-Shirt';

test.describe('Варіант 12 — відомі дефекти problem_user', () => {
  test('DEF-01: рюкзак має показувати фото товару', async ({
    browser,
    page,
  }) => {
    const reference = await browser.newContext();
    let expectedSrc: string | null;
    try {
      const standard = await reference.newPage();
      await openInventory(standard, USERS.standard);
      const image = productCard(standard, BACKPACK).getByRole('img', {
        name: BACKPACK,
        exact: true,
      });
      await expect(image).toBeVisible();
      await expect(image).toHaveAttribute('src', /sauce-backpack.+\.jpg$/);
      expectedSrc = await image.getAttribute('src');
    } finally {
      await reference.close();
    }
    if (expectedSrc === null) throw new Error('Еталонне фото не має src');

    await openInventory(page, USERS.problem);
    const image = productCard(page, BACKPACK).getByRole('img', {
      name: BACKPACK,
      exact: true,
    });
    await expect(image).toBeVisible();

    test.fail(true, 'DEF-01: problem_user бачить sl-404 замість фото рюкзака');
    await expect(image).toHaveAttribute('src', expectedSrc);
  });

  test('DEF-02: футболка Bolt має додаватися до кошика', async ({
    browser,
    page,
  }) => {
    const reference = await browser.newContext();
    try {
      const standard = await reference.newPage();
      await openInventory(standard, USERS.standard);
      const card = productCard(standard, BOLT_T_SHIRT);
      await card
        .getByRole('button', { name: 'Add to cart', exact: true })
        .click();
      await expect(standard.getByTestId('shopping-cart-badge')).toHaveText('1');
      await expect(
        card.getByRole('button', { name: 'Remove', exact: true }),
      ).toBeVisible();
    } finally {
      await reference.close();
    }

    await openInventory(page, USERS.problem);
    const badge = page.getByTestId('shopping-cart-badge');
    await expect(badge).toHaveCount(0);
    await productCard(page, BOLT_T_SHIRT)
      .getByRole('button', { name: 'Add to cart', exact: true })
      .click();

    test.fail(
      true,
      'DEF-02: натискання Add to cart для Bolt T-Shirt залишає кошик порожнім',
    );
    await expect(badge).toHaveText('1');
  });
});
