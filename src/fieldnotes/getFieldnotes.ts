import { eq } from 'drizzle-orm';
import type { Db } from '@/db/client';
import { fieldnotes } from '@/db/schema';
import type { FieldnoteContentT } from '@/content/fieldnote';
import { getPlate } from '@/plate/getPlate';
import { fullPlace, toImage, toSummary, type FnImage, type FnSummary } from './summary';

export type { FnImage, FnSummary };

export type FnView = FnSummary & {
  application: string | null; year: FieldnoteContentT['year']; designer: FieldnoteContentT['designer'];
  images: FnImage[]; observation: FieldnoteContentT['observation']; typography: FieldnoteContentT['typography'];
  catalogue: { slug: string; name: string; fontUrl: string; wght: { min: number; max: number } | null } | null;
  similar: { slug: string; name: string; shared: string[] }[];
  related: FnSummary[];
};

const newestFirst = (a: FieldnoteContentT, b: FieldnoteContentT) => b.number - a.number;
async function all(db: Db) {
  return (await db.select().from(fieldnotes)).map(r => r.content).sort(newestFirst);
}

/** The Fieldnotes page: one continuous archive, led by the featured entry (else the newest). */
export async function listFieldnotes(db: Db): Promise<{ featured: FnSummary | null; items: FnSummary[] }> {
  const entries = await all(db);
  const lead = entries.find(f => f.featured) ?? entries[0];
  return { featured: lead ? toSummary(lead) : null, items: entries.filter(f => f !== lead).map(toSummary) };
}

export async function getFieldnote(db: Db, slug: string): Promise<FnView | null> {
  const [row] = await db.select().from(fieldnotes).where(eq(fieldnotes.slug, slug));
  if (!row) return null;
  const c = row.content;
  const others = (await all(db)).filter(f => f.slug !== c.slug);

  const typefaceSlug = c.typography?.typeface ?? null;
  const plate = typefaceSlug ? await getPlate(db, typefaceSlug) : null;
  const w = plate?.measured.axes.find(a => a.tag === 'wght');

  const listed = c.related.map(s => others.find(f => f.slug === s)).filter((f): f is FieldnoteContentT => !!f);
  const sameCategory = others.filter(f => f.category === c.category);
  const rest = others.filter(f => f.category !== c.category);
  const related = (listed.length ? listed : [...sameCategory, ...rest]).slice(0, 3).map(toSummary);

  return {
    ...toSummary(c), where: fullPlace(c.location), application: c.application, year: c.year, designer: c.designer,
    images: c.images.map(toImage), observation: c.observation, typography: c.typography,
    catalogue: plate ? { slug: plate.slug, name: plate.name, fontUrl: plate.fontUrl, wght: w ? { min: w.min, max: w.max } : null } : null,
    similar: plate ? plate.similar.slice(0, 3).map(({ slug: s, name, shared }) => ({ slug: s, name, shared })) : [],
    related,
  };
}

/** Fieldnotes that verifiably show a catalogue typeface: its Usage. */
export async function fieldnotesUsing(db: Db, typeface: string): Promise<FnSummary[]> {
  return (await all(db)).filter(f => f.typography?.typeface === typeface).map(toSummary);
}
