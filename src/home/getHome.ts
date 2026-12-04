import { asc } from 'drizzle-orm';
import type { Db } from '@/db/client';
import { collections as collectionsTable, typefaces } from '@/db/schema';
import { publicUrl } from '@/plate/getPlate';
import { applyFilters, buildFacets, parseFilters, type Card, type Facet, type Filters } from './index';

export type CollectionView = { slug: string; title: string; description: string; members: { slug: string; name: string }[] };
export type HomeView = { all: Card[]; cards: Card[]; facets: Facet[]; filters: Filters; collections: CollectionView[] };

export async function getHome(db: Db, sp: Record<string, string | string[] | undefined> = {}): Promise<HomeView> {
  const rows = await db.select().from(typefaces).orderBy(asc(typefaces.plateNumber));
  const cols = (await db.select().from(collectionsTable).orderBy(asc(collectionsTable.position))).map(r => r.content);
  const nameOf = new Map(rows.map(r => [r.slug, r.name]));
  // A pairing is listed in the lead face's file; show it on both faces.
  const partners = new Map<string, Set<string>>();
  for (const r of rows) for (const p of r.content.pairings) {
    if (!nameOf.has(p.with)) continue;
    partners.set(r.slug, (partners.get(r.slug) ?? new Set()).add(p.with));
    partners.set(p.with, (partners.get(p.with) ?? new Set()).add(r.slug));
  }
  const all: Card[] = rows.map(r => {
    const wght = r.measured.axes.find(a => a.tag === 'wght');
    return {
      slug: r.slug, name: r.name, licence: r.content.licence.name, plateNumber: r.plateNumber, fontUrl: publicUrl(r.content.fontFile),
      wght: wght ? [wght.min, wght.max] : null, tags: r.content.tags,
      isMonospace: r.measured.isMonospace, axes: r.measured.axes.map(a => a.tag),
      designers: r.content.designers.map(d => d.name), foundry: r.content.foundry?.name ?? null,
      roles: r.content.roles.map(x => x.role),
      collections: cols.filter(c => c.members.includes(r.slug)).map(c => c.slug),
      pairsWith: [...(partners.get(r.slug) ?? [])].map(s => ({ slug: s, name: nameOf.get(s)! })).sort((a, b) => a.name.localeCompare(b.name)),
    };
  });
  const filters = parseFilters(sp);
  const collections = cols.map(c => ({ slug: c.slug, title: c.title, description: c.description, members: c.members.map(m => ({ slug: m, name: nameOf.get(m) ?? m })) }));
  // An unknown collection in the URL is ignored rather than showing an empty, unexplained list.
  if (filters.collection && !collections.some(c => c.slug === filters.collection)) delete filters.collection;
  return { all, cards: applyFilters(all, filters), facets: buildFacets(all, filters), filters, collections };
}
