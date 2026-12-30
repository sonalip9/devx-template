import lint from '@commitlint/lint';
import load from '@commitlint/load';
import { describe, expect, it } from 'vitest';

import config from '../commitlint.mjs';

async function isValid(message: string): Promise<boolean> {
  const { rules, parserPreset } = await load(config);
  const parserOpts = parserPreset?.parserOpts as object | undefined;
  const result = await lint(message, rules, parserOpts ? { parserOpts } : {});
  return result.valid;
}

describe('commit message rules', () => {
  it.each(['fix: handle empty input', 'feat!: drop node 20'])('accepts "%s"', async (message) => {
    await expect(isValid(message)).resolves.toBe(true);
  });

  it.each(['fixed stuff', 'fix: Handle Empty Input', `fix: x\n\n${'a'.repeat(101)}`])(
    'rejects "%s"',
    async (message) => {
      await expect(isValid(message)).resolves.toBe(false);
    },
  );
});
