export const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
  slow: { username: 'performance_glitch_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
} as const;

export type User = (typeof USERS)[keyof typeof USERS];

export const BACKPACK = 'Sauce Labs Backpack';
export const BIKE_LIGHT = 'Sauce Labs Bike Light';
export const LOGIN_URL = /\/$/;
export const INVENTORY_URL = /\/inventory\.html$/;
