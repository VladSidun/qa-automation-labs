export type Region = 'UA' | 'EU';

export function shippingCents(
  subtotalCents: number,
  region: Region,
  expedited = false,
): number {
  const standard = region === 'EU' ? 15000 : subtotalCents >= 200000 ? 0 : 8000;
  return standard + (expedited ? 5000 : 0);
}
