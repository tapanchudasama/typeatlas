import { describe, it, expect } from 'vitest';
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

describe('pnpm seed', () => {
  it('seeds and exits on its own', () => {
    const dir = path.join(mkdtempSync(path.join(tmpdir(), 'ta-')), 'pglite');
    const run = () => spawnSync('pnpm', ['-s', 'seed'], { env: { ...process.env, PGLITE_DIR: dir }, timeout: 30_000, encoding: 'utf8' });
    run();                                    // first seed creates the directory
    const r = run();                          // re-seeding an existing directory must also exit
    expect(r.error).toBeUndefined();          // a timeout surfaces as ETIMEDOUT here
    expect(r.status).toBe(0);
    expect(r.stdout).toContain('seeded 1 typeface(s)');
  }, 70_000);
});
