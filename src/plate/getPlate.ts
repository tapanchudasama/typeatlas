import { eq, ne } from 'drizzle-orm';
import type { Db } from '@/db/client';
import { typefaces } from '@/db/schema';
import { VOCAB, type TypefaceContentT } from '@/content/schema';
import type { MeasuredFacts } from '@/fonts/measure';

export type TagKey = keyof typeof VOCAB;
export type PlateView = {
  slug: string; name: string; plateNumber: number; fieldColour: 'terracotta' | 'olive' | null;
  fontUrl: string; licence: { name: string; url: string };
  credits: Pick<TypefaceContentT, 'designers' | 'foundry' | 'released'>;
  story: TypefaceContentT['story']; tags: Record<TagKey, string | null>; measured: MeasuredFacts;
  specimenWords: TypefaceContentT['specimenWords']; getIt: TypefaceContentT['getIt'];
  usage: TypefaceContentT['usage'];
  roles: TypefaceContentT['roles'];
  pairings: { slug: string; name: string; reason: string }[];
  similar: { slug: string; name: string; shared: string[] }[];
};

export const publicUrl = (file: string) => '/' + file.split('/').map(encodeURIComponent).join('/');

function sharedTags(a: TypefaceContentT['tags'], b: TypefaceContentT['tags']) {
  return (Object.keys(VOCAB) as TagKey[]).filter(k => a[k] !== null && a[k] === b[k]);
}

export async function getPlate(db: Db, slug: string): Promise<PlateView | null> {
  const [row] = await db.select().from(typefaces).where(eq(typefaces.slug, slug));
  if (!row) return null;
  const others = await db.select().from(typefaces).where(ne(typefaces.slug, slug));
  const c = row.content;

  const similar = others.flatMap(o => {
    const shared = sharedTags(c.tags, o.content.tags);
    const sameMono = o.measured.isMonospace === row.measured.isMonospace;
    const hit = shared.includes('class') || (sameMono && shared.length >= 1);
    return hit ? [{ slug: o.slug, name: o.name, shared }] : [];
  });
  const names = new Map(others.map(o => [o.slug, o.name]));

  return {
    slug: row.slug, name: row.name, plateNumber: row.plateNumber, fieldColour: c.fieldColour,
    fontUrl: publicUrl(c.fontFile),
    licence: { name: c.licence.name, url: publicUrl(c.licence.file) },
    credits: { designers: c.designers, foundry: c.foundry, released: c.released },
    story: c.story, tags: c.tags, measured: row.measured,
    specimenWords: c.specimenWords, getIt: c.getIt, usage: c.usage,
    roles: c.roles,
    pairings: c.pairings.filter(p => names.has(p.slug)).map(p => ({ ...p, name: names.get(p.slug)! })),
    similar,
  };
}
