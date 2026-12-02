import { VOCAB } from '@/content/schema';

export type Tags = { class: string | null; aStorey: string | null; gStorey: string | null; terminals: string | null; apertures: string | null; contrast: string | null };
export type Card = {
  slug: string; name: string; licence: string; plateNumber: number; fontUrl: string;
  wght: [number, number] | null;      // weight range of the font, for the specimen row
  tags: Tags; isMonospace: boolean; axes: string[];   // axis tags, e.g. ['wght', 'opsz']
};
export type Filters = { class?: string; a?: string; g?: string; mono?: boolean; variable?: boolean };

const one = (v: string | string[] | undefined) => (typeof v === 'string' ? v : undefined);
const inVocab = (list: readonly string[], v: string | undefined) => (v && list.includes(v) ? v : undefined);

/** URL search params -> filters. Anything outside the controlled vocabulary is dropped. */
export function parseFilters(sp: Record<string, string | string[] | undefined>): Filters {
  const f: Filters = {};
  const c = inVocab(VOCAB.class, one(sp.class)); if (c) f.class = c;
  const a = inVocab(VOCAB.aStorey, one(sp.a)); if (a) f.a = a;
  const g = inVocab(VOCAB.gStorey, one(sp.g)); if (g) f.g = g;
  if (one(sp.mono) === '1') f.mono = true;
  if (one(sp.variable) === '1') f.variable = true;
  return f;
}

export function hrefFor(f: Filters): string {
  const q = new URLSearchParams();
  if (f.class) q.set('class', f.class);
  if (f.a) q.set('a', f.a);
  if (f.g) q.set('g', f.g);
  if (f.mono) q.set('mono', '1');
  if (f.variable) q.set('variable', '1');
  const s = q.toString();
  return s ? `/?${s}` : '/';
}

const matches = (c: Card, f: Filters) =>
  (!f.class || c.tags.class === f.class) &&
  (!f.a || c.tags.aStorey === f.a) &&
  (!f.g || c.tags.gStorey === f.g) &&
  (!f.mono || c.isMonospace) &&
  (!f.variable || c.axes.length > 0);

export const applyFilters = (cards: Card[], f: Filters) => cards.filter(c => matches(c, f));

export type FacetOption = { value: string; label: string; count: number; active: boolean; href: string };
export type Facet = { key: 'class' | 'a' | 'g' | 'mono' | 'variable'; label: string; options: FacetOption[] };

const without = (f: Filters, key: keyof Filters): Filters => { const rest = { ...f }; delete rest[key]; return rest; };

/** Facets with counts. Each option's count is taken against every OTHER active filter, so you see what a click would give. */
export function buildFacets(cards: Card[], f: Filters): Facet[] {
  const tagFacet = (key: 'class' | 'a' | 'g', label: string, list: readonly string[], read: (c: Card) => string | null): Facet => {
    const base = applyFilters(cards, without(f, key));
    const present = list.filter(v => cards.some(c => read(c) === v));
    return {
      key, label,
      options: present.map(v => {
        const active = f[key] === v;
        return { value: v, label: v, count: base.filter(c => read(c) === v).length, active, href: hrefFor(active ? without(f, key) : { ...f, [key]: v }) };
      }),
    };
  };
  const flag = (key: 'mono' | 'variable', label: string, test: (c: Card) => boolean): Facet => {
    const active = !!f[key];
    return { key, label, options: [{ value: '1', label: 'yes', count: applyFilters(cards, without(f, key)).filter(test).length, active, href: hrefFor(active ? without(f, key) : { ...f, [key]: true }) }] };
  };
  return [
    tagFacet('class', 'Class', VOCAB.class, c => c.tags.class),
    tagFacet('a', 'a — storey', VOCAB.aStorey, c => c.tags.aStorey),
    tagFacet('g', 'g — storey', VOCAB.gStorey, c => c.tags.gStorey),
    flag('mono', 'Monospace', c => c.isMonospace),
    flag('variable', 'Variable', c => c.axes.length > 0),
  ];
}
