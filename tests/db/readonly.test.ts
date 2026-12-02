import { describe, it, expect, vi, afterEach } from 'vitest';

// Hosted servers (e.g. serverless) cannot write to the app folder: mkdir fails.
vi.mock('node:fs', async importOriginal => {
  const real = await importOriginal<typeof import('node:fs')>();
  const readonly = () => { throw Object.assign(new Error("ENOENT: no such file or directory, mkdir '.data/pglite'"), { code: 'ENOENT' }); };
  return { ...real, default: { ...real, mkdirSync: readonly }, mkdirSync: readonly };
});

afterEach(() => { vi.resetModules(); delete process.env.PGLITE_DIR; });

describe('on a host with a read-only filesystem', () => {
  it('createDb() by default does not touch the disk', async () => {
    delete process.env.PGLITE_DIR;
    const { migrate } = await import('@/db/client');
    const { createDb } = await import('@/db/local');
    await expect(migrate(createDb())).resolves.toBeUndefined();
  });
  it('getDb() returns a database already holding the repo content', async () => {
    delete process.env.PGLITE_DIR;
    const { getDb } = await import('@/db/client');
    const { getPlate } = await import('@/plate/getPlate');
    const plate = await getPlate(await getDb(), 'fraunces');
    expect(plate?.name).toBe('Fraunces');
    expect(plate?.measured.axes).toHaveLength(4);
  });
});
