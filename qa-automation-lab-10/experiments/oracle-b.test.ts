import { describe, expect, it } from 'vitest';
import { calcDiscountRate, type Tier } from '../src/discount';

describe('calcDiscountRate', () => {
  it.each<{ tier: Tier; expected: number }>([
    { tier: 'basic', expected: 0 },
    { tier: 'silver', expected: 0.05 },
    { tier: 'gold', expected: 0.1 },
  ])('applies the $tier tier rate with no promo', ({ tier, expected }) => {
    expect(calcDiscountRate(tier, 1000)).toBeCloseTo(expected, 10);
  });

  it.each([
    { subtotal: 1999.99, expected: 0 },
    { subtotal: 2000, expected: 0.05 },
    { subtotal: 2000.01, expected: 0.05 },
  ])(
    'returns $expected for a basic subtotal of $subtotal',
    ({ subtotal, expected }) => {
      expect(calcDiscountRate('basic', subtotal)).toBeCloseTo(expected, 10);
    },
  );

  it('adds the promo to the tier rate and subtotal bonus', () => {
    expect(calcDiscountRate('gold', 2500, 0.03)).toBeCloseTo(0.18, 10);
  });

  it('caps the total discount at 25 percent', () => {
    expect(calcDiscountRate('gold', 2500, 0.2)).toBe(0.25);
  });

  it('throws INVALID_PROMO for a negative promo', () => {
    expect(() => calcDiscountRate('basic', 1000, -0.01)).toThrow(
      /^INVALID_PROMO$/,
    );
  });
});
