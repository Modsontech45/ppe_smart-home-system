import { User } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Jean Dupont',
    email: 'admin@maison.fr',
    role: 'admin',
    apiKey: 'sk_live_8Kj2mNpL-4xWq-9RtY-3ZvB-7HcDfGhJkLmN',
    apiKeyCreatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Marie Martin',
    email: 'user@maison.fr',
    role: 'user',
    apiKey: 'sk_live_2AbCdEfG-1HiJ-5KlM-8NoP-4QrStUvWxYz',
    apiKeyCreatedAt: new Date('2024-02-20'),
  },
];

export const mockCredentials = [
  { email: 'admin@maison.fr', password: 'admin123' },
  { email: 'user@maison.fr', password: 'user123' },
];
