# AGENTS

`@sonalip9/devx`: strict lint, format, commit and hook config for TypeScript (pnpm) projects.
Config is at the root and in `src/` and `tsconfig/`; `examples/consumer` is what a project adds.

## Rules

- An agent never merges a pull request or applies infrastructure. A human does both.
- No production credentials in an agent environment.
- Commits and pull request titles follow Conventional Commits.
- When output is wrong, fix the instructions, checks or permissions before blaming the model.
- Rules ship as a versioned package and a project overrides them locally. There is no warn tier.
- TypeScript stays below 6.1 until typescript-eslint supports a newer one.
- A new or stricter rule needs a bad fixture and is a breaking change (a minor bump before 1.0).

## Definition of Done

| Check           | Command                                            |
| --------------- | -------------------------------------------------- |
| Types and lint  | `pnpm lint && pnpm format:check && pnpm typecheck` |
| Tests           | `pnpm test`                                        |
| Secret scan     | GitHub secret scanning                             |
| Dependency scan | none                                               |

- New or changed behaviour has new or updated tests, and a bug fix has a test that fails without it.
- Docs that name something the change touched are updated in the same pull request.
- A decision that future changes must follow is written down in this file.

## Tickets

- Cost cap per ticket: none.
- CI runs on draft pull requests: yes.
- Steps only a human does: merging, npm secrets and releases.

## Recovery

- Redeploy the last good version: pin consumers to the previous package version.
- A revert or redeploy cannot undo: a published npm version. Publish a fixed version instead.
