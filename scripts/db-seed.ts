// Creates the table and loads content/ into Neon. Reads DATABASE_URL_ADMIN (the admin string), never the read-only DATABASE_URL the app uses.
import { createNeonDb, migrate } from '../src/db/client';
import { seed } from '../src/db/seed';

async function main() {
  const url = process.env.DATABASE_URL_ADMIN;
  if (!url) throw new Error('DATABASE_URL_ADMIN is not set. Put the admin connection string in .env.local (never DATABASE_URL, which is the read-only one the app uses).');
  const db = createNeonDb(url);
  await migrate(db);
  console.log(`seeded ${await seed(db)} typeface(s)`);
}

main().catch(e => { console.error(e instanceof Error ? e.message : 'seed failed'); process.exit(1); });
