import { describe, it, expect } from 'vitest';
import { parseFilters, applyFilters, buildFacets, hrefFor, type Card } from '@/home/index';

const card = (slug: string, o: Partial<Card> = {}): Card => ({
  slug, name: slug, licence: 'SIL Open Font License 1.1', plateNumber: 1, fontUrl: `/f/${slug}.ttf`, wght: null,
  tags: { class: null, aStorey: null, gStorey: null, terminals: null, apertures: null, contrast: null },
  isMonospace: false, axes: [], designers: [], foundry: null, roles: [], collections: [], pairsWith: [], ...o,
});
const tags = (t: Partial<Card['tags']>) => ({ class: null, aStorey: null, gStorey: null, terminals: null, apertures: null, contrast: null, ...t });
const CARDS: Card[] = [
  card('mono', { isMonospace: true, tags: tags({ class: 'monospace', aStorey: 'double-storey', gStorey: 'single-storey' }), axes: ['wght'] }),
  card('sans', { tags: tags({ class: 'neo-grotesque', aStorey: 'double-storey', gStorey: 'single-storey' }), axes: ['wght'] }),
  card('serif', { tags: tags({ class: 'old-style', aStorey: 'double-storey', gStorey: 'double-storey' }), axes: ['wght', 'opsz'] }),
  card('untagged'),
];

describe('parseFilters', () => {
  it('reads known values', () => {
    expect(parseFilters({ class: 'monospace', a: 'double-storey', g: 'single-storey', mono: '1', variable: '1' }))
      .toEqual({ class: 'monospace', a: 'double-storey', g: 'single-storey', mono: true, variable: true });
  });
  it('ignores values outside the vocabulary and arrays', () => {
    expect(parseFilters({ class: 'spiky', a: ['double-storey', 'x'], mono: 'yes' })).toEqual({});
  });
});

describe('applyFilters', () => {
  it('returns everything with no filters', () => expect(applyFilters(CARDS, {}).map(c => c.slug)).toEqual(['mono', 'sans', 'serif', 'untagged']));
  it('ANDs filters and never matches an untagged typeface on a tag', () => {
    expect(applyFilters(CARDS, { a: 'double-storey', g: 'single-storey' }).map(c => c.slug)).toEqual(['mono', 'sans']);
  });
  it('filters on measured facts', () => {
    expect(applyFilters(CARDS, { mono: true }).map(c => c.slug)).toEqual(['mono']);
    expect(applyFilters(CARDS, { variable: true }).map(c => c.slug)).toEqual(['mono', 'sans', 'serif']);
  });
});

describe('buildFacets', () => {
  const opt = (f: ReturnType<typeof buildFacets>, key: string, value: string) => f.find(x => x.key === key)!.options.find(o => o.value === value)!;
  it('counts each option against the other active filters', () => {
    const f = buildFacets(CARDS, { g: 'single-storey' });
    expect(opt(f, 'a', 'double-storey').count).toBe(2);       // mono, sans
    expect(opt(f, 'g', 'double-storey').count).toBe(1);       // g counts ignore the g filter itself: serif
    expect(opt(f, 'class', 'old-style').count).toBe(0);
  });
  it('marks the active option and links to toggle it off', () => {
    const f = buildFacets(CARDS, { class: 'monospace' });
    const o = opt(f, 'class', 'monospace');
    expect(o.active).toBe(true);
    expect(o.href).toBe('/');
    expect(opt(f, 'class', 'old-style').href).toBe('/?class=old-style');
  });
  it('only lists vocabulary values that at least one typeface has', () => {
    const values = buildFacets(CARDS, {}).find(x => x.key === 'class')!.options.map(o => o.value);
    expect(values).toEqual(['neo-grotesque', 'old-style', 'monospace']); // vocabulary order, not alphabetical
  });
});

describe('hrefFor', () => {
  it('serialises filters in a stable order', () => {
    expect(hrefFor({ variable: true, class: 'monospace', a: 'double-storey' })).toBe('/?class=monospace&a=double-storey&variable=1');
  });
});

describe('search, people and use', () => {
  const people: Card[] = [
    card('a', { name: 'Fraunces', designers: ['Phaedra Charles', 'Flavia Zimbardi'], foundry: 'Undercase Type', roles: ['display', 'heading'], collections: ['display'] }),
    card('b', { name: 'Bitter', designers: ['Sol Matas'], foundry: 'Huerta Tipográfica', roles: ['text'] }),
    card('c', { name: 'Outfit', designers: [], foundry: null, roles: ['display'], collections: ['display'] }),
  ];
  it('reads search, designer, foundry, use and collection from the URL, trimming and limiting search', () => {
    expect(parseFilters({ q: '  frau ', designer: 'Sol Matas', foundry: 'Undercase Type', role: 'text', collection: 'display' }))
      .toEqual({ q: 'frau', designer: 'Sol Matas', foundry: 'Undercase Type', role: 'text', collection: 'display' });
    expect(parseFilters({ q: 'x'.repeat(200) }).q).toHaveLength(60);
    expect(parseFilters({ role: 'mascot', collection: 'Not A Slug!' })).toEqual({});
  });
  it('searches name, designer and foundry, case-insensitively', () => {
    expect(applyFilters(people, { q: 'FRAUN' }).map(c => c.slug)).toEqual(['a']);
    expect(applyFilters(people, { q: 'matas' }).map(c => c.slug)).toEqual(['b']);
    expect(applyFilters(people, { q: 'undercase' }).map(c => c.slug)).toEqual(['a']);
    expect(applyFilters(people, { q: 'zzz' })).toEqual([]);
  });
  it('filters by designer, foundry, use and collection', () => {
    expect(applyFilters(people, { designer: 'Flavia Zimbardi' }).map(c => c.slug)).toEqual(['a']);
    expect(applyFilters(people, { foundry: 'Huerta Tipográfica' }).map(c => c.slug)).toEqual(['b']);
    expect(applyFilters(people, { role: 'display' }).map(c => c.slug)).toEqual(['a', 'c']);
    expect(applyFilters(people, { collection: 'display' }).map(c => c.slug)).toEqual(['a', 'c']);
  });
  it('offers designer, foundry and use facets built from the catalogue, with counts', () => {
    const f = buildFacets(people, {});
    const opts = (k: string) => f.find(x => x.key === k)!.options.map(o => [o.label, o.count]);
    expect(opts('designer')).toEqual([['Flavia Zimbardi', 1], ['Phaedra Charles', 1], ['Sol Matas', 1]]);
    expect(opts('foundry')).toEqual([['Huerta Tipográfica', 1], ['Undercase Type', 1]]);
    expect(opts('role')).toEqual([['display', 2], ['heading', 1], ['text', 1]]);
  });
  it('keeps search and collection in every facet link', () => {
    const f = buildFacets(people, { q: 'a', collection: 'display' });
    expect(f.find(x => x.key === 'role')!.options[0].href).toBe('/?q=a&role=display&collection=display');
    expect(hrefFor({ q: 'two words' })).toBe('/?q=two+words');
  });
});
