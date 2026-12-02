import { asc, desc } from 'drizzle-orm';
import type { Db } from '@/db/client';
import { letters, typefaces } from '@/db/schema';
import { publicUrl } from '@/plate/getPlate';
import type { LetterContentT } from '@/content/letter';
import { applyFilters, buildFacets, parseFilters, type Card, type Facet, type Filters } from './index';

export type LetterView = {
  title: string; week: string; glyph: string; notes: LetterContentT['notes'];
  typeface: { slug: string; name: string; fontUrl: string; fieldColour: 'terracotta' | 'olive' | null; wght: [number, number] | null; defaults: string; classTag: string | null; axesSummary: string; licence: string };
  metrics: { unitsPerEm: number; ascender: number; descender: number; capHeight: number; xHeight: number; advance: number };
};
export type HomeView = { all: Card[]; cards: Card[]; facets: Facet[]; filters: Filters; letter: LetterView | null };

export async function getHome(db: Db, sp: Record<string, string | string[] | undefined> = {}): Promise<HomeView> {
  const rows = await db.select().from(typefaces).orderBy(asc(typefaces.plateNumber));
  const all: Card[] = rows.map(r => {
    const wght = r.measured.axes.find(a => a.tag === 'wght');
    return {
      slug: r.slug, name: r.name, licence: r.content.licence.name, plateNumber: r.plateNumber, fontUrl: publicUrl(r.content.fontFile),
      wght: wght ? [wght.min, wght.max] : null, tags: r.content.tags,
      isMonospace: r.measured.isMonospace, axes: r.measured.axes.map(a => a.tag),
    };
  });
  const filters = parseFilters(sp);

  const [latest] = await db.select().from(letters).orderBy(desc(letters.week)).limit(1);
  const host = latest && rows.find(r => r.slug === latest.typeface);
  const glyph = host?.measured.glyphs.find(g => g.char === latest.content.glyph);
  const letter: LetterView | null = latest && host && glyph ? {
    title: latest.content.title, week: latest.week, glyph: latest.content.glyph, notes: latest.content.notes,
    typeface: {
      slug: host.slug, name: host.name, fontUrl: publicUrl(host.content.fontFile), fieldColour: host.content.fieldColour,
      wght: (() => { const w = host.measured.axes.find(a => a.tag === 'wght'); return w ? [w.min, w.max] : null; })(),
      defaults: host.measured.axes.map(a => `'${a.tag}' ${a.default}`).join(', ') || 'normal',
      classTag: host.content.tags.class, licence: host.content.licence.name,
      axesSummary: host.measured.axes.map(a => `${a.tag} ${a.min}–${a.max}`).join(' · ') || 'static',
    },
    metrics: { unitsPerEm: host.measured.unitsPerEm, ascender: host.measured.ascender, descender: host.measured.descender, capHeight: host.measured.capHeight, xHeight: host.measured.xHeight, advance: glyph.advance },
  } : null;

  return { all, cards: applyFilters(all, filters), facets: buildFacets(all, filters), filters, letter };
}
