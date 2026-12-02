import { describe, it, expect } from 'vitest';
import { mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createDb, migrate } from '@/db/client';

describe('createDb', () => {
  it('creates a missing nested data directory', async () => {
    const dir = path.join(mkdtempSync(path.join(tmpdir(), 'ta-')), 'nested', 'pglite');
    await migrate(createDb(dir));
    expect(existsSync(dir)).toBe(true);
  });
});
