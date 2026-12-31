// @ts-check
import { defineConfig } from 'eslint/config';

import base from './src/eslint.mjs';

export default defineConfig(
  base,
  { languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } },
  // The package's public entry point is a config, so it default-exports.
  { files: ['src/eslint.mjs'], rules: { 'import/no-default-export': 'off' } },
  // Broken fixtures are linted only by tests; the example has its own config.
  { ignores: ['fixtures/bad/**', 'examples/**'] },
);
