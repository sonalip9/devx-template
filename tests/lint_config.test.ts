import { fileURLToPath } from 'node:url';

import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

const BAD_FIXTURES: readonly (readonly [file: string, rules: readonly string[]])[] = [
  ['floating_promise.ts', ['@typescript-eslint/no-floating-promises']],
  ['explicit_any.ts', ['@typescript-eslint/no-explicit-any']],
  ['unsafe_assertion.ts', ['@typescript-eslint/no-unsafe-type-assertion']],
  ['missing_return_type.ts', ['@typescript-eslint/explicit-function-return-type']],
  ['open_switch.ts', ['@typescript-eslint/switch-exhaustiveness-check']],
  ['acronym_name.ts', ['@typescript-eslint/naming-convention']],
  ['loose_equality.ts', ['eqeqeq']],
  ['console_log.ts', ['no-console']],
  ['missing_curly.ts', ['curly']],
  ['todo_comment.ts', ['no-warning-comments']],
  ['too_many_params.ts', ['max-params']],
  ['default_export.ts', ['import/no-default-export']],
  ['import_order.ts', ['import/order']],
  ['cycle_a.ts', ['import/no-cycle']],
  ['disable_without_reason.ts', ['@eslint-community/eslint-comments/require-description']],
  ['BadName.ts', ['check-file/filename-naming-convention']],
  ['badName.ts', ['check-file/filename-naming-convention']],
  ['badCard.tsx', ['check-file/filename-naming-convention']],
  ['bad_folder-name/value.ts', ['check-file/folder-naming-convention']],
  ['test_alias.test.ts', ['vitest/consistent-test-it']],
];

const GOOD_FIXTURES = [
  'fixtures/good/sum.ts',
  'fixtures/good/sum.test.ts',
  'fixtures/good/tool_config.cjs',
  'fixtures/good/UserCard/UserCard.tsx',
  'fixtures/good/UserCard/UserCard.test.tsx',
  'fixtures/good/UserCard/useUsers.ts',
];

async function lint(file: string, rulesOff: readonly string[] = []): Promise<string[]> {
  const eslint = new ESLint({
    cwd: ROOT,
    ignore: false,
    overrideConfig: { rules: Object.fromEntries(rulesOff.map((rule) => [rule, 'off'])) },
  });
  const results = await eslint.lintFiles([file]);
  const ids = results.flatMap((result) =>
    result.messages.map((message) => message.ruleId ?? message.message),
  );
  return [...new Set(ids)].sort();
}

describe('strict ESLint config', () => {
  it.each(BAD_FIXTURES)('reports exactly the expected rules in %s', async (file, rules) => {
    await expect(lint(`fixtures/bad/${file}`)).resolves.toEqual(rules);
  });

  it.each(GOOD_FIXTURES)('reports nothing in %s', async (file) => {
    await expect(lint(file)).resolves.toEqual([]);
  });

  it('lets a later consumer entry switch a rule off', async () => {
    await expect(lint('fixtures/bad/console_log.ts', ['no-console'])).resolves.toEqual([]);
  });
});
