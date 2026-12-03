import { neon } from '@neondatabase/serverless';
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-http';
import { sql } from 'drizzle-orm';
import type { PgDatabase, PgQueryResultHKT } from 'drizzle-orm/pg-core';
import * as schema from './schema';

export type Db = PgDatabase<PgQueryResultHKT, typeof schema>;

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
  await db.execute(sql`CREATE TABLE IF NOT EXISTS letters (
    slug text PRIMARY KEY,
    week text NOT NULL,
    typeface text NOT NULL,
    content jsonb NOT NULL
  )`);
  await db.execute(sql`CREATE TABLE IF NOT EXISTS fieldnotes (
    slug text PRIMARY KEY,
    number integer NOT NULL UNIQUE,
    category text NOT NULL,
    added text NOT NULL,
    content jsonb NOT NULL
  )`);
  // Keep the read-only app role able to read new tables (no-op where the role does not exist).
  await db.execute(sql`DO $$ BEGIN
    IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'app_reader') THEN
      GRANT USAGE ON SCHEMA public TO app_reader;
      GRANT SELECT ON typefaces, letters, fieldnotes TO app_reader;
    END IF;
  END $$`);
}

let shared: Promise<Db> | undefined;
/**
 * Production: DATABASE_URL (Neon) is required. The app only reads; use a read-only role, and fill the
 * table with `pnpm db:seed` using an admin URL.
 * Development/test without DATABASE_URL: an in-memory database built from the repo content (src/db/local.ts).
 */
export function getDb(): Promise<Db> {
  shared ??= (async () => {
    if (process.env.DATABASE_URL) return createNeonDb(process.env.DATABASE_URL);
    if (process.env.NODE_ENV === 'production') throw new Error('DATABASE_URL is required in production');
    const { createDb } = await import('./local'); // dev dependency: loaded only here
    const db = createDb();
    await migrate(db);
    const { seed } = await import('./seed'); // lazy: seed.ts imports this module
    await seed(db);
    return db;
  })();
  return shared;
}
