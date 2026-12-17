import { describe, expect, it } from 'vitest';
import { shippingCents } from '../../src/shipping';

describe('shippingCents', () => {
  describe('доставка в UA', () => {
    it('за замовчуванням коштує 8000 коп. при сумі 199999 коп.', () => {
      expect(shippingCents(199_999, 'UA')).toBe(8_000);
    });

    it.each([200_000, 200_001])(
      'безплатна за стандартної доставки при сумі %i коп.',
      (subtotalCents) => {
        expect(shippingCents(subtotalCents, 'UA', false)).toBe(0);
      },
    );

    it.each([
      { subtotalCents: 100_000, expectedCents: 13_000 },
      { subtotalCents: 200_000, expectedCents: 5_000 },
    ])(
      'коштує $expectedCents коп. за прискореної доставки при сумі $subtotalCents коп.',
      ({ subtotalCents, expectedCents }) => {
        expect(shippingCents(subtotalCents, 'UA', true)).toBe(expectedCents);
      },
    );
  });

  describe('доставка в EU', () => {
    it.each([100_000, 200_001])(
      'коштує 15000 коп. за стандартної доставки при сумі %i коп.',
      (subtotalCents) => {
        expect(shippingCents(subtotalCents, 'EU', false)).toBe(15_000);
      },
    );

    it('коштує 20000 коп. за прискореної доставки при сумі 200000 коп.', () => {
      expect(shippingCents(200_000, 'EU', true)).toBe(20_000);
    });
  });
});
