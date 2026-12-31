// @ts-check
import devx from '@sonalip9/devx/eslint';
import { defineConfig } from 'eslint/config';

export default defineConfig(
  devx,
  { languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } },
  // Add overrides below. Later entries win.
);
