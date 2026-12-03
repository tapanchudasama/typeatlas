import { eq } from 'drizzle-orm';
import type { Db } from '@/db/client';
import { fieldnotes } from '@/db/schema';
import { CATEGORIES, type CategoryKey, type FieldnoteContentT } from '@/content/fieldnote';
import { getPlate, publicUrl } from '@/plate/getPlate';

export const PAGE_SIZE = 12;

export type FnImage = Omit<FieldnoteContentT['images'][number], 'file'> & { url: string };
export type FnSummary = {
  slug: string; number: number; title: string; category: CategoryKey; categoryName: string; where: string | null;
  featured: boolean; image: FnImage; lead: string;
};
export type FnView = FnSummary & {
  application: string | null; year: FieldnoteContentT['year']; designer: FieldnoteContentT['designer'];
  images: FnImage[]; observation: FieldnoteContentT['observation']; typography: FieldnoteContentT['typography'];
  catalogue: { slug: string; name: string; fontUrl: string; wght: { min: number; max: number } | null } | null;
  similar: { slug: string; name: string; shared: string[] }[];
  related: FnSummary[];
};

const image = ({ file, ...rest }: FieldnoteContentT['images'][number]): FnImage => ({ ...rest, url: publicUrl(file) });
const placeOf = (l: FieldnoteContentT['location']) => (l ? (l.city ?? l.place ?? l.country) : null);
const fullPlace = (l: FieldnoteContentT['location']) => (l ? ([l.place, l.city, l.country].filter(Boolean).join(', ') || null) : null);

function summary(c: FieldnoteContentT): FnSummary {
  return {
    slug: c.slug, number: c.number, title: c.title, category: c.category, categoryName: CATEGORIES[c.category], where: placeOf(c.location),
    featured: c.featured, image: image(c.images[0]), lead: c.observation[0].text,
  };
}

async function all(db: Db): Promise<FieldnoteContentT[]> {
  return (await db.select().from(fieldnotes)).map(r => r.content).sort((a, b) => b.number - a.number);
}

export async function listFieldnotes(db: Db, opts: { category?: string | null; page?: number }) {
  const everything = await all(db);
  const category = opts.category && opts.category in CATEGORIES ? (opts.category as CategoryKey) : null;
  const counts = (Object.keys(CATEGORIES) as CategoryKey[]).map(key => ({ key, name: CATEGORIES[key], count: everything.filter(f => f.category === key).length }));
  const pool = category ? everything.filter(f => f.category === category) : everything;

  // The featured entry leads the unfiltered first page and is left out of the archive below it.
  const lead = category ? undefined : (everything.find(f => f.featured) ?? everything[0]);
  const rest = lead ? pool.filter(f => f.slug !== lead.slug) : pool;
  const pages = Math.max(1, Math.ceil(rest.length / PAGE_SIZE));
  const page = opts.page && opts.page >= 1 && opts.page <= pages ? Math.floor(opts.page) : 1;

  return {
    featured: lead && page === 1 ? summary(lead) : null,
    items: rest.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(summary),
    counts, total: pool.length, page, pages, category,
  };
}

export async function getFieldnote(db: Db, slug: string): Promise<FnView | null> {
  const [row] = await db.select().from(fieldnotes).where(eq(fieldnotes.slug, slug));
  if (!row) return null;
  const c = row.content;
  const everything = await all(db);

  const typefaceSlug = c.typography?.typeface ?? null;
  const plate = typefaceSlug ? await getPlate(db, typefaceSlug) : null;
  const catalogue = plate ? { slug: plate.slug, name: plate.name, fontUrl: plate.fontUrl, wght: plate.measured.axes.find(a => a.tag === 'wght') ?? null } : null;

  const listed = c.related.map(s => everything.find(f => f.slug === s)).filter((f): f is FieldnoteContentT => !!f);
  const related = (listed.length ? listed : everything.filter(f => f.slug !== c.slug && f.category === c.category).slice(0, 3)).map(summary);

  return {
    ...summary(c), where: fullPlace(c.location), application: c.application, year: c.year, designer: c.designer,
    images: c.images.map(image), observation: c.observation, typography: c.typography,
    catalogue: catalogue && { slug: catalogue.slug, name: catalogue.name, fontUrl: catalogue.fontUrl, wght: catalogue.wght && { min: catalogue.wght.min, max: catalogue.wght.max } },
    similar: plate ? plate.similar.slice(0, 3).map(({ slug: s, name, shared }) => ({ slug: s, name, shared })) : [],
    related,
  };
}

/** The fieldnotes that verifiably show a catalogue typeface: its Usage. */
export async function fieldnotesUsing(db: Db, typeface: string): Promise<FnSummary[]> {
  return (await all(db)).filter(f => f.typography?.typeface === typeface).map(summary);
}
