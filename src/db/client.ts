import { PGlite } from '@electric-sql/pglite';
import { neon } from '@neondatabase/serverless';
import { drizzle as drizzlePglite } from 'drizzle-orm/pglite';
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-http';
import { sql } from 'drizzle-orm';
import type { PgDatabase, PgQueryResultHKT } from 'drizzle-orm/pg-core';
import { mkdirSync } from 'node:fs';
import * as schema from './schema';

export type Db = PgDatabase<PgQueryResultHKT, typeof schema>;

// In-memory by default: hosts like serverless can't write to the app folder. Set PGLITE_DIR to persist.
export function createDb(dataDir = process.env.PGLITE_DIR ?? 'memory://'): Db {
  if (!dataDir.includes('://')) mkdirSync(dataDir, { recursive: true });
  return drizzlePglite(new PGlite(dataDir), { schema });
}

/** Neon over HTTP. The connection string is a secret: it is never logged or put in an error message. */
export function createNeonDb(url: string): Db {
  if (new URL(url).searchParams.get('sslmode') === 'disable') {
    throw new Error('DATABASE_URL must use TLS (remove sslmode=disable)');
  }
  return drizzleNeon(neon(url), { schema });
}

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
/**
 * With DATABASE_URL (Neon): connect and only read. The deployed app should use a read-only role;
 * the table is created and filled by `pnpm db:seed` with an admin URL.
 * Without it: build an in-memory database from the repo content on first request.
 */
export function getDb(): Promise<Db> {
  shared ??= (async () => {
    if (process.env.DATABASE_URL) return createNeonDb(process.env.DATABASE_URL);
    const db = createDb();
    await migrate(db);
    const { seed } = await import('./seed'); // lazy: seed.ts imports this module
    await seed(db);
    return db;
  })();
  return shared;
}
