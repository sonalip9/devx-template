import { describe, expect, it } from 'vitest';

import { sum } from './sum.js';

describe('sum', () => {
  it('adds the values', () => {
    expect(sum([1, 2])).toBe(3);
  });
});
