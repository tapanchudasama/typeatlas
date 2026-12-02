import { describe, it, expect } from 'vitest';
import { mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';

describe('createDb (dev/test database)', () => {
  it('creates a missing nested data directory', async () => {
    const dir = path.join(mkdtempSync(path.join(tmpdir(), 'ta-')), 'nested', 'pglite');
    await migrate(createDb(dir));
    expect(existsSync(dir)).toBe(true);
  }, 30_000); // PGlite start-up can exceed the 5s default when the whole suite runs in parallel
});
