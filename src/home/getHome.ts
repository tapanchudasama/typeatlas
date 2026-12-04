import { asc } from 'drizzle-orm';
import type { Db } from '@/db/client';
import { typefaces } from '@/db/schema';
import { publicUrl } from '@/plate/getPlate';
import { applyFilters, buildFacets, parseFilters, type Card, type Facet, type Filters } from './index';

export type HomeView = { all: Card[]; cards: Card[]; facets: Facet[]; filters: Filters };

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
  return { all, cards: applyFilters(all, filters), facets: buildFacets(all, filters), filters };
}
