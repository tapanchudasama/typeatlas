import { describe, it, expect } from 'vitest';
import { spawnSync } from 'node:child_process';

describe('pnpm db:seed', () => {
  it('refuses to run without DATABASE_URL_ADMIN, even if .env.local has one', () => {
    // An explicitly empty variable wins over --env-file, so this can never reach a real database.
    const r = spawnSync('pnpm', ['-s', 'db:seed'], { env: { ...process.env, DATABASE_URL_ADMIN: '' }, encoding: 'utf8', timeout: 30_000 });
    expect(r.status).not.toBe(0);
    expect(r.stderr).toMatch(/DATABASE_URL_ADMIN/);
  }, 40_000);
});
