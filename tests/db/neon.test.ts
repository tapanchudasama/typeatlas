import { describe, it, expect, vi, afterEach } from 'vitest';

const neonClient = Symbol('neon-client');
const neonDb = Symbol('neon-db');
const neon = vi.fn(() => neonClient);
const drizzleNeon = vi.fn(() => neonDb);
const PGlite = vi.fn();

vi.mock('@neondatabase/serverless', () => ({ neon }));
vi.mock('drizzle-orm/neon-http', () => ({ drizzle: drizzleNeon }));
vi.mock('@electric-sql/pglite', () => ({ PGlite }));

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
    expect(PGlite).not.toHaveBeenCalled();
    expect(seed).not.toHaveBeenCalled();
  });
  it('refuses a connection string that is not TLS', async () => {
    process.env.DATABASE_URL = 'postgresql://reader:pw@example.neon.tech/db?sslmode=disable';
    const { getDb } = await import('@/db/client');
    await expect(getDb()).rejects.toThrow(/sslmode/);
  });
});
