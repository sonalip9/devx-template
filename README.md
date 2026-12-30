# @sonalip9/devx

Strict lint, format, commit and hook config for TypeScript (pnpm) projects. Upgrade by version,
override any rule.

## Set up a project

1. Install the package and its peers:

   ```sh
   pnpm add -D @sonalip9/devx eslint@^10 typescript@~6.0 prettier@^3 lefthook @commitlint/cli
   ```

2. Copy the files in [`examples/consumer`](examples/consumer): `eslint.config.mjs`, `tsconfig.json`,
   `prettier.config.mjs`, `commitlint.config.mjs`, `lefthook.yml`, `.editorconfig` and
   `pnpm-workspace.yaml`. Copy the `scripts` from its `package.json`.
3. Run `pnpm install` to set up the git hooks.
4. Add CI in `.github/workflows/ci.yml`:

   ```yaml
   on: [pull_request]
   permissions:
     contents: read
   jobs:
     ci:
       uses: sonalip9/github-actions/.github/workflows/ci-node.yml@v1
   ```

## Override a rule

| Config       | How                                              |
| ------------ | ------------------------------------------------ |
| ESLint       | Add an entry after `devx` in `eslint.config.mjs` |
| TypeScript   | Set `compilerOptions` in your `tsconfig.json`    |
| Prettier     | `export default { ...devx, printWidth: 80 }`     |
| Commit rules | Add `rules` next to `extends`                    |
| Git hooks    | Add or change commands in your `lefthook.yml`    |

A new or stricter rule ships as a breaking release (a minor bump before 1.0).
