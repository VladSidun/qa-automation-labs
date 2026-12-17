import { resolve } from 'node:path';

export const AUTH_STATE = {
  standard: resolve('.auth/standard.json'),
  problem: resolve('.auth/problem.json'),
};

export const EMPTY_STORAGE_STATE = { cookies: [], origins: [] };

export const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
} as const;

export type User = (typeof USERS)[keyof typeof USERS];
export const INVENTORY_URL = /\/inventory\.html$/;
