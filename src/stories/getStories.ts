import { eq, inArray } from 'drizzle-orm';
import type { Db } from '@/db/client';
import { stories, typefaces } from '@/db/schema';
import type { StoryT } from '@/content/story';
import { publicUrl } from '@/plate/getPlate';

export type StorySummary = Omit<StoryT, 'body'>;
export type FeaturedFace = { slug: string; name: string; fontUrl: string; wght: { min: number; max: number } | null };
export type StoryView = StoryT & { featured: FeaturedFace[] };

const summary = (s: StoryT): StorySummary => ({
  slug: s.slug, title: s.title, standfirst: s.standfirst, byline: s.byline, published: s.published,
  series: s.series, typefaces: s.typefaces, minutes: s.minutes,
});

export async function listStories(db: Db): Promise<StorySummary[]> {
  const rows = await db.select().from(stories);
  return rows.map(r => summary(r.content)).sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
}

export async function storiesFeaturing(db: Db, typeface: string): Promise<StorySummary[]> {
  return (await listStories(db)).filter(s => s.typefaces.includes(typeface));
}

export async function getStory(db: Db, slug: string): Promise<StoryView | null> {
  const [row] = await db.select().from(stories).where(eq(stories.slug, slug));
  if (!row) return null;
  const s = row.content;
  const faces = s.typefaces.length ? await db.select().from(typefaces).where(inArray(typefaces.slug, s.typefaces)) : [];
  const featured = s.typefaces.flatMap(t => {
    const f = faces.find(x => x.slug === t);
    if (!f) return [];
    const w = f.measured.axes.find(a => a.tag === 'wght');
    return [{ slug: f.slug, name: f.name, fontUrl: publicUrl(f.content.fontFile), wght: w ? { min: w.min, max: w.max } : null }];
  });
  return { ...s, featured };
}
