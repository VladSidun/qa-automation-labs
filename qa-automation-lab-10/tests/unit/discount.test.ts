import { describe, expect, it } from 'vitest';
import { calcDiscountRate } from '../../src/discount';

describe('calcDiscountRate', () => {
  it.each([
    { subtotal: 1999, expected: 0 },
    { subtotal: 2000, expected: 0.05 },
    { subtotal: 2001, expected: 0.05 },
  ])(
    'returns $expected for basic at subtotal $subtotal',
    ({ subtotal, expected }) => {
      expect(calcDiscountRate('basic', subtotal)).toBe(expected);
    },
  );

  it.each([
    { tier: 'silver', expected: 0.05 },
    { tier: 'gold', expected: 0.1 },
  ] as const)(
    'returns the $tier base rate below 2000',
    ({ tier, expected }) => {
      expect(calcDiscountRate(tier, 1999)).toBe(expected);
    },
  );

  it('returns the combined rate when it is below the cap', () => {
    expect(calcDiscountRate('gold', 2001, 0.09)).toBeCloseTo(0.24, 12);
  });

  it.each([
    { promo: 0.1, uncapped: 0.25 },
    { promo: 0.15, uncapped: 0.3 },
  ])('returns 0.25 when the combined rate is $uncapped', ({ promo }) => {
    expect(calcDiscountRate('gold', 2001, promo)).toBe(0.25);
  });

  it('throws INVALID_PROMO for a negative promo', () => {
    expect(() => calcDiscountRate('basic', 1999, -0.01)).toThrow(
      /^INVALID_PROMO$/,
    );
  });
});
