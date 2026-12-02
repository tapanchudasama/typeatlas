import { describe, it, expect, vi, afterEach } from 'vitest';

const neonClient = Symbol('neon-client');
const neonDb = Symbol('neon-db');
const neon = vi.fn(() => neonClient);
const drizzleNeon = vi.fn(() => neonDb);

vi.mock('@neondatabase/serverless', () => ({ neon }));
vi.mock('drizzle-orm/neon-http', () => ({ drizzle: drizzleNeon }));
// With DATABASE_URL, PGlite (a dev-only dependency) must not even be loaded.
vi.mock('@electric-sql/pglite', () => { throw new Error('PGlite must not be loaded when DATABASE_URL is set'); });

afterEach(() => { vi.resetModules(); vi.clearAllMocks(); delete process.env.DATABASE_URL; });

describe('getDb with DATABASE_URL', () => {
  it('connects to Neon and neither starts PGlite nor seeds', async () => {
    process.env.DATABASE_URL = 'postgresql://reader:pw@example.neon.tech/db?sslmode=require';
    const seed = vi.fn();
    vi.doMock('@/db/seed', () => ({ seed }));
    const { getDb } = await import('@/db/client');
    expect(await getDb()).toBe(neonDb);
    expect(neon).toHaveBeenCalledWith('postgresql://reader:pw@example.neon.tech/db?sslmode=require');
    expect(drizzleNeon).toHaveBeenCalledWith(neonClient, expect.objectContaining({ schema: expect.anything() }));
    expect(seed).not.toHaveBeenCalled();
  });
  it('refuses a connection string that is not TLS', async () => {
    process.env.DATABASE_URL = 'postgresql://reader:pw@example.neon.tech/db?sslmode=disable';
    const { getDb } = await import('@/db/client');
    await expect(getDb()).rejects.toThrow(/sslmode/);
  });
  it('in production, refuses to start without DATABASE_URL instead of falling back', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    delete process.env.DATABASE_URL;
    const { getDb } = await import('@/db/client');
    await expect(getDb()).rejects.toThrow(/DATABASE_URL is required in production/);
    vi.unstubAllEnvs();
  });
});
