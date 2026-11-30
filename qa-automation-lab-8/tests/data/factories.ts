import { en, Faker } from '@faker-js/faker';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export function seedFromTestTitle(titlePath: string[]): number {
  let seed = 0;
  for (const character of titlePath.join(' > ')) {
    seed = (Math.imul(seed, 31) + character.charCodeAt(0)) >>> 0;
  }
  return seed;
}

export function createCustomerFactory(seed: number) {
  const faker = new Faker({ locale: [en] });
  faker.seed(seed);

  return (overrides: Partial<Customer> = {}): Customer => ({
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode('#####'),
    ...overrides,
  });
}
