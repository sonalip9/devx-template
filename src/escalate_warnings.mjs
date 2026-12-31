// @ts-check
/**
 * Some presets ship rules at `warn`. This config has no warn tier.
 *
 * @param {Readonly<import('eslint').Linter.RulesRecord>} rules
 * @returns {import('eslint').Linter.RulesRecord}
 */
export function escalateWarnings(rules) {
  return Object.fromEntries(
    Object.entries(rules).map(([name, entry]) => {
      if (entry === 'warn' || entry === 1) {
        return [name, 'error'];
      }
      if (Array.isArray(entry) && (entry[0] === 'warn' || entry[0] === 1)) {
        return [name, ['error', ...entry.slice(1)]];
      }
      return [name, entry];
    }),
  );
}
