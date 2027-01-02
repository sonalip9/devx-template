import { describe, expect, it } from 'vitest';

import { UserCard } from './UserCard.js';

describe('UserCard', () => {
  it('names the user', () => {
    expect(UserCard('Ada')).toBe('card for Ada');
  });
});
