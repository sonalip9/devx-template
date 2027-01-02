// @ts-check
// Strict, type-aware base. Every rule is an error: there is no warn tier.
// A consumer adds its own entries after this array to override any rule, and sets
// `languageOptions.parserOptions.tsconfigRootDir` to its own directory.
import js from '@eslint/js';
import eslintComments from '@eslint-community/eslint-plugin-eslint-comments/configs';
import vitest from '@vitest/eslint-plugin';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import checkFile from 'eslint-plugin-check-file';
import importPlugin from 'eslint-plugin-import-x';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import { escalateWarnings } from './escalate_warnings.mjs';

const TEST_FILES = ['**/*.{test,spec}.{ts,tsx}', '**/__tests__/**'];

// Name shapes, as globs, because a rule value takes one pattern.
const SNAKE = '+([a-z])*([a-z0-9])*(_+([a-z0-9]))';
const CAMEL = '+([a-z])*([a-z0-9])*([A-Z]*([a-z0-9]))';
const PASCAL = '+([A-Z]*([a-z0-9]))';
// A hook file is named after its hook: `useUsers`.
const HOOK = 'use+([A-Z]*([a-z0-9]))';

export default defineConfig(
  { ignores: ['**/dist/**', '**/build/**', '**/coverage/**'] },
  js.configs.recommended,
  eslintComments.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    languageOptions: { parserOptions: { projectService: true } },
    plugins: { import: importPlugin, 'check-file': checkFile },
    settings: {
      // Which files the import rules parse. Without these, `no-cycle` skips TypeScript.
      ...importPlugin.flatConfigs.typescript.settings,
      'import-x/resolver-next': [createTypeScriptImportResolver({ alwaysTryTypes: true })],
    },
    rules: {
      '@eslint-community/eslint-comments/require-description': [
        'error',
        { ignore: ['eslint-enable'] },
      ],
      '@eslint-community/eslint-comments/no-unlimited-disable': 'error',
      '@typescript-eslint/no-unsafe-type-assertion': 'error',
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      '@typescript-eslint/switch-exhaustiveness-check': [
        'error',
        { considerDefaultExhaustiveForUnions: true },
      ],
      '@typescript-eslint/naming-convention': [
        'error',
        // No two capitals in a row: `HttpClient`, not `HTTPClient`.
        {
          selector: 'typeLike',
          format: ['PascalCase'],
          custom: { regex: '[A-Z]{2}', match: false },
        },
        { selector: 'variable', modifiers: ['destructured'], format: null },
        { selector: 'parameter', modifiers: ['destructured'], format: null },
        { selector: 'variable', format: ['camelCase', 'PascalCase', 'UPPER_CASE'] },
        {
          selector: 'function',
          format: ['camelCase', 'PascalCase'],
          custom: { regex: '[A-Z]{2}', match: false },
        },
        { selector: 'parameter', format: ['camelCase'], leadingUnderscore: 'allow' },
      ],
      eqeqeq: ['error', 'always'],
      'no-param-reassign': 'error',
      'prefer-template': 'error',
      'object-shorthand': 'error',
      'no-console': 'error',
      'no-warning-comments': [
        'error',
        { terms: ['todo', 'fixme', 'xxx', 'hack'], location: 'anywhere' },
      ],
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          alphabetize: { order: 'asc' },
          'newlines-between': 'always',
        },
      ],
      'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
      'import/no-duplicates': 'error',
      'import/no-self-import': 'error',
      'import/no-cycle': 'error',
      'import/no-extraneous-dependencies': 'error',
      'import/no-default-export': 'error',
      'check-file/filename-naming-convention': [
        'error',
        {
          '**/*.ts': `@(${SNAKE}|${HOOK})`,
          // A component file is named after its component: `UserCard`.
          '**/*.tsx': `@(${SNAKE}|${HOOK}|${PASCAL})`,
        },
        { ignoreMiddleExtensions: true },
      ],
      'check-file/folder-naming-convention': [
        'error',
        // A component may have its own PascalCase folder.
        { '**/': `@(${CAMEL}|${PASCAL})` },
        { ignoreWords: ['__tests__', '__snapshots__', '__generated__'] },
      ],
      'max-lines-per-function': ['error', { max: 200, skipBlankLines: true, skipComments: true }],
      'max-lines': ['error', { max: 500, skipBlankLines: true, skipComments: true }],
      'max-params': ['error', 5],
    },
  },
  {
    files: TEST_FILES,
    plugins: vitest.configs.recommended.plugins,
    rules: {
      ...escalateWarnings(vitest.configs.recommended.rules),
      'vitest/consistent-test-it': ['error', { fn: 'it' }],
      'no-restricted-properties': [
        'error',
        { object: 'Math', property: 'random', message: 'Use a fixed value in a test.' },
      ],
      // Tests inspect untyped values and build partial fixtures on purpose.
      '@typescript-eslint/unbound-method': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-unsafe-type-assertion': 'off',
      'max-lines-per-function': 'off',
      'max-lines': 'off',
    },
  },
  {
    // Plain JavaScript (config files and Node scripts) has no type information.
    files: ['**/*.{js,mjs,cjs}'],
    extends: [tseslint.configs.disableTypeChecked],
    languageOptions: { globals: globals.node },
    rules: { '@typescript-eslint/explicit-function-return-type': 'off' },
  },
  {
    files: ['**/*.cjs'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    // Tools require a default export from their config files.
    files: ['**/*.config.{js,mjs,cjs,ts,mts}', '**/prettier.mjs', '**/commitlint.mjs'],
    rules: { 'import/no-default-export': 'off' },
  },
  // Last, so it switches off every formatting rule Prettier owns, then `curly` comes back.
  prettier,
  { rules: { curly: ['error', 'all'] } },
);
