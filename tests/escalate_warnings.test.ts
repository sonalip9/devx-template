import { describe, expect, it } from 'vitest';

import { escalateWarnings } from '../src/escalate_warnings.mjs';

describe('escalateWarnings', () => {
  it('raises every warn to error and keeps the rest', () => {
    expect(
      escalateWarnings({ a: 'warn', b: 1, c: ['warn', { x: 1 }], d: 'off', e: 'error' }),
    ).toEqual({ a: 'error', b: 'error', c: ['error', { x: 1 }], d: 'off', e: 'error' });
  });
});
