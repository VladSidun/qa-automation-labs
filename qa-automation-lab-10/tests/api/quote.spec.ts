import { expect, test } from '@playwright/test';

const order = {
  subtotalCents: 200000,
  region: 'UA',
  tier: 'gold',
  expedited: false,
};

test(
  'API повертає договірні поля й підсумок на порозі',
  { tag: '@smoke' },
  async ({ request }) => {
    const response = await request.post('/api/quotes', { data: order });
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(await response.json()).toMatchObject({
      currency: 'UAH',
      shippingCents: 0,
      discountCents: 30000,
      totalCents: 170000,
    });
  },
);

test('API додає прискорену доставку у ЄС', async ({ request }) => {
  const response = await request.post('/api/quotes', {
    data: { ...order, region: 'EU', expedited: true },
  });
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({
    shippingCents: 20000,
    totalCents: 190000,
  });
});

for (const [name, data] of [
  ['від’ємну суму', { ...order, subtotalCents: -1 }],
  ['невідомий регіон', { ...order, region: 'OTHER' }],
  ['небулеве прискорення', { ...order, expedited: 'false' }],
] as const) {
  test(`API відхиляє ${name}`, async ({ request }) => {
    const response = await request.post('/api/quotes', { data });
    expect(response.status()).toBe(400);
    expect(await response.json()).toEqual({ error: 'INVALID_QUOTE' });
  });
}
