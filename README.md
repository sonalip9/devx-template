# @sonalip9/devx

Strict lint, format, commit and hook config for TypeScript (pnpm) projects. Upgrade by version,
override any rule.

## Set up a project

1. Copy these files from [`examples/consumer`](examples/consumer): `eslint.config.mjs`,
   `tsconfig.json`, `prettier.config.mjs`, `commitlint.config.mjs`, `lefthook.yml`,
   `vitest.config.ts`, `.editorconfig`, `.gitignore`, `.prettierignore` and `pnpm-workspace.yaml`.
2. In `package.json`, set `"type": "module"` and copy `scripts` and `packageManager` from the
   example.
3. Install the package and its peers. This also sets up the git hooks:

   ```sh
   pnpm add -D @sonalip9/devx eslint@^10 typescript@~6.0 prettier@^3 lefthook @commitlint/cli vitest @types/node
   ```

4. Add CI in `.github/workflows/ci.yml`:

   ```yaml
   on: [pull_request]
   permissions:
     contents: read
   jobs:
     ci:
       uses: sonalip9/github-actions/.github/workflows/ci-node.yml@v1
   ```

Naming: files are snake_case, a hook file takes its hook's name (`useUsers.ts`), a component
`.tsx` file is PascalCase, and folders are camelCase or PascalCase. React and React Native lint
rules are not included yet.

## Override a rule

| Config       | How                                              |
| ------------ | ------------------------------------------------ |
| ESLint       | Add an entry after `devx` in `eslint.config.mjs` |
| TypeScript   | Set `compilerOptions` in your `tsconfig.json`    |
| Prettier     | `export default { ...devx, printWidth: 80 }`     |
| Commit rules | Add `rules` next to `extends`                    |
| Git hooks    | Add or change commands in your `lefthook.yml`    |

A new or stricter rule ships as a breaking release (a minor bump before 1.0).
