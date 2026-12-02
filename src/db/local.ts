// Dev and test only: an in-process Postgres (PGlite). A dev dependency, never loaded in production.
import { PGlite } from '@electric-sql/pglite';
import { drizzle } from 'drizzle-orm/pglite';
import { mkdirSync } from 'node:fs';
import * as schema from './schema';
import type { Db } from './client';

// In-memory by default. Set PGLITE_DIR to persist between runs.
export function createDb(dataDir = process.env.PGLITE_DIR ?? 'memory://'): Db {
  if (!dataDir.includes('://')) mkdirSync(dataDir, { recursive: true });
  return drizzle(new PGlite(dataDir), { schema });
}
