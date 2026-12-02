// Creates the table and loads content/ into Neon. Needs an ADMIN connection string (not the read-only one the app uses).
import { createNeonDb, migrate } from '../src/db/client';
import { seed } from '../src/db/seed';

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set. Export the admin connection string first, e.g. DATABASE_URL=... pnpm db:seed');
  const db = createNeonDb(url);
  await migrate(db);
  console.log(`seeded ${await seed(db)} typeface(s)`);
}

main().catch(e => { console.error(e instanceof Error ? e.message : 'seed failed'); process.exit(1); });
