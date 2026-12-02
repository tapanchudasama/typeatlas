import { existsSync } from 'node:fs';
import path from 'node:path';
import { loadTypefaces } from '@/content/load';
import { measureFont } from '@/fonts/measure';
import { createDb, migrate, type Db } from './client';
import { typefaces } from './schema';

export async function seed(db: Db, opts: { contentDir?: string; publicDir?: string } = {}) {
  const publicDir = opts.publicDir ?? 'public';
  const all = loadTypefaces(opts.contentDir);
  for (const c of all) {
    const licence = path.join(publicDir, c.licence.file);
    if (!existsSync(licence)) throw new Error(`${c.slug}: licence file not found at ${licence}`);
    const measured = measureFont(path.join(publicDir, c.fontFile));
    const row = { slug: c.slug, plateNumber: c.plateNumber, name: c.name, content: c, measured, updatedAt: new Date() };
    await db.insert(typefaces).values(row).onConflictDoUpdate({ target: typefaces.slug, set: row });
  }
  return all.length;
}

if (process.argv[1]?.endsWith('seed.ts')) {
  (async () => {
    const db = createDb();
    await migrate(db);
    console.log(`seeded ${await seed(db)} typeface(s)`);
    await db.$client.close(); // an open PGlite handle keeps Node alive
  })();
}
