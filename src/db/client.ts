import { PGlite } from '@electric-sql/pglite';
import { drizzle } from 'drizzle-orm/pglite';
import { sql } from 'drizzle-orm';
import { mkdirSync } from 'node:fs';
import * as schema from './schema';

// In-memory by default: hosts like serverless can't write to the app folder. Set PGLITE_DIR to persist.
export function createDb(dataDir = process.env.PGLITE_DIR ?? 'memory://') {
  if (!dataDir.includes('://')) mkdirSync(dataDir, { recursive: true });
  return drizzle(new PGlite(dataDir), { schema });
}
export type Db = ReturnType<typeof createDb>;

export async function migrate(db: Db) {
  await db.execute(sql`CREATE TABLE IF NOT EXISTS typefaces (
    slug text PRIMARY KEY,
    plate_number integer NOT NULL UNIQUE,
    name text NOT NULL,
    content jsonb NOT NULL,
    measured jsonb NOT NULL,
    updated_at timestamp NOT NULL DEFAULT now()
  )`);
}

let shared: Promise<Db> | undefined;
export function getDb(): Promise<Db> {
  shared ??= (async () => {
    const db = createDb();
    await migrate(db);
    const { seed } = await import('./seed'); // lazy: seed.ts imports this module
    await seed(db);                          // content lives in the repo; build the DB from it on first request
    return db;
  })();
  return shared;
}
