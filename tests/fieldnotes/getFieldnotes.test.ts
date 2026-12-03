import { describe, it, expect } from 'vitest';
import { getFieldnote, listFieldnotes, fieldnotesUsing, PAGE_SIZE } from '@/fieldnotes/getFieldnotes';
import { note, project, png } from '../fixtures/fieldnote';

const imgs = (slug: string) => ({ [`fieldnotes/${slug}/1.png`]: png(400, 300) });
const make = (slug: string, n: number, over: Record<string, unknown> = {}) =>
  note({ slug, number: n, title: `Sign ${n}`, images: [{ ...note().images[0], file: `fieldnotes/${slug}/1.png` }], ...over });
async function db(notes: Record<string, unknown>[]) {
  const images = Object.assign({}, ...notes.map(n => imgs(n.slug as string)));
  const p = await project(notes, images); await p.go(); return p.db;
}

describe('listFieldnotes', () => {
  it('returns the featured entry apart from the archive, newest first, with counts for all six categories', async () => {
    const d = await db([make('a', 1), make('b', 2, { featured: true }), make('c', 3, { category: 'posters-graphic-art' })]);
    const r = await listFieldnotes(d, {});
    expect(r.featured?.slug).toBe('b');
    expect(r.items.map(i => i.slug)).toEqual(['c', 'a']);
    expect(r.counts.map(c => [c.key, c.count])).toEqual([
      ['signage-wayfinding', 2], ['editorial-publishing', 0], ['branding-packaging', 0], ['food-hospitality-retail', 0], ['digital-interfaces', 0], ['posters-graphic-art', 1],
    ]);
    expect(r.counts[0].name).toBe('Signage & Wayfinding');
    expect(r.total).toBe(3);
  });
  it('uses the newest entry as featured when none is marked', async () => {
    const r = await listFieldnotes(await db([make('a', 1), make('b', 2)]), {});
    expect(r.featured?.slug).toBe('b');
    expect(r.items.map(i => i.slug)).toEqual(['a']);
  });
  it('filters by category and then has no featured block', async () => {
    const d = await db([make('a', 1, { featured: true }), make('c', 2, { category: 'posters-graphic-art' })]);
    const r = await listFieldnotes(d, { category: 'posters-graphic-art' });
    expect(r.featured).toBeNull();
    expect(r.items.map(i => i.slug)).toEqual(['c']);
    expect(r.category).toBe('posters-graphic-art');
  });
  it('ignores an unknown category, and reports an empty one as empty', async () => {
    const d = await db([make('a', 1)]);
    expect((await listFieldnotes(d, { category: 'memes' })).category).toBeNull();
    const empty = await listFieldnotes(d, { category: 'digital-interfaces' });
    expect(empty.items).toEqual([]); expect(empty.category).toBe('digital-interfaces'); expect(empty.total).toBe(0);
  });
  it('pages the archive and shows the featured entry on the first page only', async () => {
    const notes = Array.from({ length: PAGE_SIZE + 3 }, (_, i) => make(`n${i + 1}`, i + 1));
    const d = await db(notes);
    const p1 = await listFieldnotes(d, {}); const p2 = await listFieldnotes(d, { page: 2 });
    expect(p1.featured?.slug).toBe(`n${PAGE_SIZE + 3}`);
    expect(p1.items).toHaveLength(PAGE_SIZE);
    expect(p2.featured).toBeNull();
    expect(p2.items).toHaveLength(2);
    expect(p1.pages).toBe(2);
    expect([p1.items, p2.items].flat().length + 1).toBe(PAGE_SIZE + 3);
  });
  it('clamps a nonsense page', async () => {
    const d = await db([make('a', 1)]);
    expect((await listFieldnotes(d, { page: -4 })).page).toBe(1);
    expect((await listFieldnotes(d, { page: 99 })).page).toBe(1);
  });
  it('gives each summary a public image url, its credit and a short place', async () => {
    const d = await db([make('a', 1, { location: { place: 'Platform 1', city: 'London', country: 'UK' } })]);
    const f = (await listFieldnotes(d, {})).featured!;
    expect(f.image.url).toBe('/fieldnotes/a/1.png');
    expect(f.image.credit.photographer).toBe('Jane Doe');
    expect(f.where).toBe('London');
    expect(f.categoryName).toBe('Signage & Wayfinding');
  });
  it('is empty and quiet when there are no fieldnotes', async () => {
    const r = await listFieldnotes(await db([]), {});
    expect(r).toMatchObject({ featured: null, items: [], total: 0, pages: 1 });
  });
});

describe('getFieldnote', () => {
  it('returns null for an unknown slug', async () => {
    expect(await getFieldnote(await db([make('a', 1)]), 'nope')).toBeNull();
  });
  it('returns a full place line, and only the metadata we know', async () => {
    const d = await db([make('a', 1, { location: { place: 'Victoria station', city: 'London' }, application: 'Platform sign' })]);
    const v = (await getFieldnote(d, 'a'))!;
    expect(v.where).toBe('Victoria station, London');
    expect(v.application).toBe('Platform sign');
    expect(v.year).toBeNull();
    expect(v.typography).toBeNull();
    expect(v.catalogue).toBeNull();
  });
  it('links a verified catalogue typeface and lists similar typefaces', async () => {
    const d = await db([make('a', 1, { typography: { name: 'Fraunces', typeface: 'fraunces', verification: 'https://example.org/v' } })]);
    const v = (await getFieldnote(d, 'a'))!;
    expect(v.catalogue).toMatchObject({ slug: 'fraunces', name: 'Fraunces' });
    expect(v.catalogue!.fontUrl).toMatch(/^\/fonts\/fraunces\//);
    expect(Array.isArray(v.similar)).toBe(true);
  });
  it('names an identified typeface that is not in the catalogue without a link', async () => {
    const d = await db([make('a', 1, { typography: { name: 'Johnston', verification: 'https://example.org/v' } })]);
    const v = (await getFieldnote(d, 'a'))!;
    expect(v.typography?.name).toBe('Johnston');
    expect(v.catalogue).toBeNull();
    expect(v.similar).toEqual([]);
  });
  it('uses listed related entries, else others in the same category, never itself', async () => {
    const d = await db([make('a', 1, { related: ['c'] }), make('b', 2), make('c', 3, { category: 'posters-graphic-art' }), make('d', 4)]);
    expect((await getFieldnote(d, 'a'))!.related.map(r => r.slug)).toEqual(['c']);
    expect((await getFieldnote(d, 'b'))!.related.map(r => r.slug)).toEqual(['d', 'a']);
  });
});

describe('fieldnotesUsing', () => {
  it('lists the fieldnotes whose verified typeface is the one asked for', async () => {
    const t = (slug: string) => ({ typography: { name: slug, typeface: slug, verification: 'https://example.org/v' } });
    const d = await db([make('a', 1, t('fraunces')), make('b', 2, t('bitter')), make('c', 3)]);
    expect((await fieldnotesUsing(d, 'fraunces')).map(s => s.slug)).toEqual(['a']);
    expect(await fieldnotesUsing(d, 'outfit')).toEqual([]);
  });
});
