import { describe, it, expect } from 'vitest';
import { getFieldnote, listFieldnotes, fieldnotesUsing } from '@/fieldnotes/getFieldnotes';
import { getPlate } from '@/plate/getPlate';
import { note, project, png } from '../fixtures/fieldnote';

const make = (slug: string, n: number, over: Record<string, unknown> = {}) =>
  note({ slug, number: n, title: `Sign ${n}`, images: [{ ...note().images[0], file: `fieldnotes/${slug}/1.png` }], ...over });
async function db(notes: Record<string, unknown>[]) {
  const p = await project(notes, Object.fromEntries(notes.map(n => [`fieldnotes/${n.slug}/1.png`, png(400, 300)])));
  await p.go(); return p.db;
}

describe('listFieldnotes', () => {
  it('is one continuous archive: the featured entry first, then the rest newest first', async () => {
    const r = await listFieldnotes(await db([make('a', 1), make('b', 2, { featured: true }), make('c', 3)]));
    expect(r.featured?.slug).toBe('b');
    expect(r.items.map(i => i.slug)).toEqual(['c', 'a']);
  });
  it('leads with the newest when none is featured', async () => {
    const r = await listFieldnotes(await db([make('a', 1), make('b', 2)]));
    expect(r.featured?.slug).toBe('b');
    expect(r.items.map(i => i.slug)).toEqual(['a']);
  });
  it('is empty when there are no fieldnotes', async () => {
    expect(await listFieldnotes(await db([]))).toEqual({ featured: null, items: [] });
  });
  it('gives each summary a public image url, its credit and a short place', async () => {
    const r = await listFieldnotes(await db([make('a', 1, { location: { place: 'Platform 1', city: 'London', country: 'England' } })]));
    expect(r.featured!.image.url).toBe('/fieldnotes/a/1.png');
    expect(r.featured!.image.credit.photographer).toBe('Jane Doe');
    expect(r.featured!.where).toBe('London, England');
    expect(r.featured!.categoryName).toBe('Signage & Wayfinding');
  });
});

describe('getFieldnote', () => {
  it('returns null for an unknown slug', async () => {
    expect(await getFieldnote(await db([make('a', 1)]), 'nope')).toBeNull();
  });
  it('returns a full place line and only the metadata we know', async () => {
    const v = (await getFieldnote(await db([make('a', 1, { location: { place: 'Victoria station', city: 'London' }, application: 'Platform sign' })]), 'a'))!;
    expect(v.where).toBe('Victoria station, London');
    expect(v.year).toBeNull();
    expect(v.typography).toBeNull();
    expect(v.catalogue).toBeNull();
  });
  it('relates others in the same category first, then the newest others, never itself', async () => {
    const d = await db([make('a', 1), make('b', 2, { category: 'posters-graphic-art' }), make('c', 3), make('d', 4, { category: 'posters-graphic-art' })]);
    expect((await getFieldnote(d, 'a'))!.related.map(r => r.slug)).toEqual(['c', 'd', 'b']);
  });
  it('links a verified catalogue typeface, and names one outside the catalogue without a link', async () => {
    const t = (name: string, typeface: string | null) => ({ typography: { name, typeface, verification: 'https://example.org/v' } });
    const d = await db([make('a', 1, t('Fraunces', 'fraunces')), make('b', 2, t('Johnston', null))]);
    expect((await getFieldnote(d, 'a'))!.catalogue).toMatchObject({ slug: 'fraunces', name: 'Fraunces' });
    expect((await getFieldnote(d, 'b'))!.catalogue).toBeNull();
  });
});

describe('Usage', () => {
  it('lists the fieldnotes that verifiably use the typeface, on its page too', async () => {
    const t = { typography: { name: 'Fraunces', typeface: 'fraunces', verification: 'https://example.org/v' } };
    const d = await db([make('a', 1, t), make('b', 2, t), make('c', 3)]);
    expect((await fieldnotesUsing(d, 'fraunces')).map(s => s.slug)).toEqual(['b', 'a']);
    expect((await getPlate(d, 'fraunces'))!.usage.map(u => u.slug)).toEqual(['b', 'a']);
  });
});
