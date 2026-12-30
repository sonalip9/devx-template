import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TIMEOUT_MS = 240_000;

describe('a project that installs the packed package', () => {
  const work = mkdtempSync(join(tmpdir(), 'devx-consumer-'));
  const project = join(work, 'project');

  function pnpm(args: readonly string[], cwd: string = project): void {
    execFileSync('pnpm', args, { cwd, stdio: 'pipe' });
  }

  beforeAll(() => {
    pnpm(['pack', '--pack-destination', work], ROOT);
    const tarball = readdirSync(work).find((name) => name.endsWith('.tgz'));
    cpSync(join(ROOT, 'examples/consumer'), project, { recursive: true });
    execFileSync('git', ['init', '--quiet'], { cwd: project });
    pnpm(['add', '--save-dev', join(work, tarball ?? 'missing.tgz')]);
  }, TIMEOUT_MS);

  afterAll(() => {
    rmSync(work, { recursive: true, force: true });
  });

  it.each(['lint', 'format:check', 'typecheck', 'test'])(
    'passes pnpm %s',
    (script) => {
      expect(() => {
        pnpm(['run', script]);
      }).not.toThrow();
    },
    TIMEOUT_MS,
  );

  it(
    'installs hooks that load the shared lefthook config',
    () => {
      const dump = execFileSync('pnpm', ['exec', 'lefthook', 'dump'], { cwd: project });
      expect(dump.toString()).toContain('commitlint --edit');
    },
    TIMEOUT_MS,
  );
});
