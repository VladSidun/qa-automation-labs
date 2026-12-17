import { describe, expect, it } from 'vitest';
import { calcDiscountRate } from '../src/discount';

describe('calcDiscountRate', () => {
  it.each([
    { tier: 'basic', subtotal: 2000, expected: 0 },
    { tier: 'silver', subtotal: 2000, expected: 0.05 },
    { tier: 'gold', subtotal: 2000, expected: 0.1 },
    { tier: 'basic', subtotal: 2000.01, expected: 0.05 },
    { tier: 'silver', subtotal: 2000.01, expected: 0.1 },
    { tier: 'gold', subtotal: 2000.01, expected: 0.15 },
  ] as const)(
    'повертає $expected для $tier за суми $subtotal без промокоду',
    ({ tier, subtotal, expected }) => {
      expect(calcDiscountRate(tier, subtotal)).toBeCloseTo(expected, 12);
    },
  );

  it('додає промознижку до знижки за рівнем', () => {
    expect(calcDiscountRate('silver', 1800, 0.04)).toBeCloseTo(0.09, 12);
  });

  it('сумує знижки за рівнем, сумою покупки й промокодом', () => {
    expect(calcDiscountRate('gold', 2000.01, 0.075)).toBeCloseTo(0.225, 12);
  });

  it('повертає 25%, коли знижка дорівнює ліміту', () => {
    expect(calcDiscountRate('basic', 2000, 0.25)).toBe(0.25);
  });

  it('обмежує сумарну знижку до 25%', () => {
    expect(calcDiscountRate('gold', 2000.01, 0.11)).toBe(0.25);
  });

  it('відхиляє від’ємну промознижку', () => {
    expect(() => calcDiscountRate('gold', 2000.01, -0.01)).toThrow(
      /^INVALID_PROMO$/,
    );
  });
});
