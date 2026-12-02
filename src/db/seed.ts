import { existsSync } from 'node:fs';
import path from 'node:path';
import { loadTypefaces } from '@/content/load';
import { measureFont } from '@/fonts/measure';
import type { Db } from './client';
import { loadLetters } from '@/content/letter';
import { letters, typefaces } from './schema';

export async function seed(db: Db, opts: { contentDir?: string; publicDir?: string; lettersDir?: string } = {}) {
  const publicDir = opts.publicDir ?? 'public';
  const all = loadTypefaces(opts.contentDir);
  const measuredBySlug = new Map<string, ReturnType<typeof measureFont>>();
  for (const c of all) {
    const licence = path.join(publicDir, c.licence.file);
    if (!existsSync(licence)) throw new Error(`${c.slug}: licence file not found at ${licence}`);
    const measured = measureFont(path.join(publicDir, c.fontFile));
    const row = { slug: c.slug, plateNumber: c.plateNumber, name: c.name, content: c, measured, updatedAt: new Date() };
    await db.insert(typefaces).values(row).onConflictDoUpdate({ target: typefaces.slug, set: row });
    measuredBySlug.set(c.slug, measured);
  }
  for (const l of loadLetters(opts.lettersDir)) {
    const m = measuredBySlug.get(l.typeface);
    if (!m) throw new Error(`${l.slug}: unknown typeface "${l.typeface}"`);
    if (!m.glyphs.some(g => g.char === l.glyph)) throw new Error(`${l.slug}: glyph "${l.glyph}" is not in ${l.typeface}`);
    const row = { slug: l.slug, week: l.week, typeface: l.typeface, content: l };
    await db.insert(letters).values(row).onConflictDoUpdate({ target: letters.slug, set: row });
  }
  return all.length;
}
