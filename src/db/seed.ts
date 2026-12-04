import { existsSync } from 'node:fs';
import path from 'node:path';
import { loadTypefaces } from '@/content/load';
import { measureFont } from '@/fonts/measure';
import type { Db } from './client';
import { loadFieldnotes } from '@/content/fieldnote';
import { readImageSize } from '@/media/dimensions';
import { loadCollections } from '@/content/collection';
import { collections, fieldnotes, typefaces } from './schema';

export async function seed(db: Db, opts: { contentDir?: string; publicDir?: string; fieldnotesDir?: string; collectionsFile?: string } = {}) {
  const publicDir = opts.publicDir ?? 'public';
  const all = loadTypefaces(opts.contentDir);
  for (const c of all) {
    const licence = path.join(publicDir, c.licence.file);
    if (!existsSync(licence)) throw new Error(`${c.slug}: licence file not found at ${licence}`);
    const measured = measureFont(path.join(publicDir, c.fontFile));
    if (c.anatomy) {
      const glyph = measured.glyphs.find(g => g.char === c.anatomy!.glyph);
      if (!glyph) throw new Error(`${c.slug}: anatomy glyph "${c.anatomy.glyph}" is not in the font`);
      for (const n of c.anatomy.notes) {
        // A callout point must lie on (or very near) the glyph: inside its advance box and between descender and ascender, +10%.
        if (n.at && (n.at.x < -0.1 * glyph.advance || n.at.x > 1.1 * glyph.advance || n.at.y < 1.1 * measured.descender || n.at.y > 1.1 * measured.ascender)) {
          throw new Error(`${c.slug}: anatomy callout "${n.term}" at (${n.at.x}, ${n.at.y}) is outside the glyph "${c.anatomy.glyph}"`);
        }
      }
    }
    const roles = c.roles.map(r => r.role);
    if (measured.isMonospace && roles.some(r => r !== 'code')) throw new Error(`${c.slug}: a monospaced typeface may only be approved for code`);
    if (!measured.isMonospace && roles.includes('code')) throw new Error(`${c.slug}: only a monospaced typeface may be approved for code`);
    const row = { slug: c.slug, plateNumber: c.plateNumber, name: c.name, content: c, measured, updatedAt: new Date() };
    await db.insert(typefaces).values(row).onConflictDoUpdate({ target: typefaces.slug, set: row });
  }
  const rolesBySlug = new Map(all.map(c => [c.slug, c.roles.map(r => r.role)]));
  for (const c of all) {
    for (const p of c.pairings) {
      const partner = rolesBySlug.get(p.with);
      if (!partner) throw new Error(`${c.slug}: pairing partner "${p.with}" does not exist`);
      if (p.with === c.slug) throw new Error(`${c.slug}: a typeface cannot be paired with itself`);
      const lead = rolesBySlug.get(c.slug)!;
      if (p.kind === 'text' && !lead.some(r => r === 'heading' || r === 'display')) throw new Error(`${c.slug}: leads a text pairing but has no heading or display role`);
      if (p.kind === 'text' && !partner.includes('text')) throw new Error(`${c.slug}: partner "${p.with}" has no text role`);
      if (p.kind === 'code' && !lead.includes('text')) throw new Error(`${c.slug}: leads a code pairing but has no text role`);
      if (p.kind === 'code' && !partner.includes('code')) throw new Error(`${c.slug}: partner "${p.with}" has no code role`);
    }
  }
  const notes = loadFieldnotes(opts.fieldnotesDir);
  const slugs = new Set(notes.map(n => n.slug));
  const numbers = new Set<number>();
  for (const issue of new Set(notes.map(n => n.issue))) {
    if (notes.filter(n => n.issue === issue && n.featured).length > 1) throw new Error(`issue ${issue}: only one fieldnote may be featured`);
  }
  for (const n of notes) {
    if (numbers.has(n.number)) throw new Error(`${n.slug}: fieldnote number ${n.number} is already used`);
    numbers.add(n.number);
    for (const img of n.images) {
      const file = path.join(publicDir, img.file);
      if (!existsSync(file)) throw new Error(`${n.slug}: image file not found at ${file}`);
      const real = readImageSize(file);
      if (real.width !== img.width || real.height !== img.height) {
        throw new Error(`${n.slug}: ${img.file} is ${real.width}x${real.height}, but the content says ${img.width}x${img.height}`);
      }
    }
    const t = n.typography?.typeface;
    if (t && !rolesBySlug.has(t)) throw new Error(`${n.slug}: typeface "${t}" is not in the catalogue`);
    for (const r of n.related) if (!slugs.has(r)) throw new Error(`${n.slug}: related fieldnote "${r}" does not exist`);
    const row = { slug: n.slug, number: n.number, category: n.category, added: n.added, content: n };
    await db.insert(fieldnotes).values(row).onConflictDoUpdate({ target: fieldnotes.slug, set: row });
  }
  // Collections are replaced as a whole, so one removed from the file disappears.
  const cols = loadCollections(opts.collectionsFile);
  for (const c of cols) for (const m of c.members) if (!rolesBySlug.has(m)) throw new Error(`collection ${c.slug}: member "${m}" is not in the catalogue`);
  await db.delete(collections);
  for (const [position, c] of cols.entries()) await db.insert(collections).values({ slug: c.slug, position, content: c });
  return all.length;
}
