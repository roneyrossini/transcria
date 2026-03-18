export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  credits: number; // -1 = unlimited
}

// Test user: roney_rossini@outlook.com / Rrr1421@
export const USERS: User[] = [
  {
    id: '1',
    email: 'roney_rossini@outlook.com',
    passwordHash: '$2a$10$CmCgHr2arSg1b5ODbQWZX.HUDWF.aG.01GCwu8kWZNd1BH9hBIcby',
    name: 'Roney Rossini',
    credits: -1,
  },
];

export function findUserByEmail(email: string): User | undefined {
  return USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
}
