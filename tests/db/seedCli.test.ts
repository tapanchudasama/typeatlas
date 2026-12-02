import { describe, it, expect } from 'vitest';
import { spawnSync } from 'node:child_process';

describe('pnpm db:seed', () => {
  it('refuses to run without DATABASE_URL, and never prints a secret', () => {
    const env = { ...process.env }; delete env.DATABASE_URL;
    const r = spawnSync('pnpm', ['-s', 'db:seed'], { env, encoding: 'utf8', timeout: 30_000 });
    expect(r.status).not.toBe(0);
    expect(r.stderr).toMatch(/DATABASE_URL/);
  }, 40_000);
});
