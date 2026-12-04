import { ROLES, VOCAB } from '@/content/schema';

export type Tags = { class: string | null; aStorey: string | null; gStorey: string | null; terminals: string | null; apertures: string | null; contrast: string | null };
export type Card = {
  slug: string; name: string; licence: string; plateNumber: number; fontUrl: string;
  wght: [number, number] | null;      // weight range of the font, for the specimen row
  tags: Tags; isMonospace: boolean; axes: string[];   // axis tags, e.g. ['wght', 'opsz']
  designers: string[]; foundry: string | null;        // sourced credits only
  roles: string[];                                    // approved uses (display, heading, text, ui, code)
  collections: string[];                              // slugs of the collections it is in
  pairsWith: { slug: string; name: string }[];        // published pairings, either side
};
export type Filters = {
  q?: string; class?: string; a?: string; g?: string; mono?: boolean; variable?: boolean;
  designer?: string; foundry?: string; role?: string; collection?: string;
};

const one = (v: string | string[] | undefined) => (typeof v === 'string' ? v : undefined);
const inVocab = (list: readonly string[], v: string | undefined) => (v && list.includes(v) ? v : undefined);
const name = (v: string | undefined) => (v && v.length <= 80 ? v : undefined);

/** URL search params -> filters. Anything outside the controlled vocabulary or malformed is dropped. */
export function parseFilters(sp: Record<string, string | string[] | undefined>): Filters {
  const f: Filters = {};
  const q = one(sp.q)?.trim().slice(0, 60); if (q) f.q = q;
  const c = inVocab(VOCAB.class, one(sp.class)); if (c) f.class = c;
  const a = inVocab(VOCAB.aStorey, one(sp.a)); if (a) f.a = a;
  const g = inVocab(VOCAB.gStorey, one(sp.g)); if (g) f.g = g;
  if (one(sp.mono) === '1') f.mono = true;
  if (one(sp.variable) === '1') f.variable = true;
  const d = name(one(sp.designer)); if (d) f.designer = d;
  const fo = name(one(sp.foundry)); if (fo) f.foundry = fo;
  const r = inVocab(ROLES, one(sp.role)); if (r) f.role = r;
  const col = one(sp.collection); if (col && /^[a-z0-9-]{1,60}$/.test(col)) f.collection = col;
  return f;
}

export function hrefFor(f: Filters): string {
  const q = new URLSearchParams();
  if (f.q) q.set('q', f.q);
  if (f.class) q.set('class', f.class);
  if (f.a) q.set('a', f.a);
  if (f.g) q.set('g', f.g);
  if (f.mono) q.set('mono', '1');
  if (f.variable) q.set('variable', '1');
  if (f.designer) q.set('designer', f.designer);
  if (f.foundry) q.set('foundry', f.foundry);
  if (f.role) q.set('role', f.role);
  if (f.collection) q.set('collection', f.collection);
  const s = q.toString();
  return s ? `/?${s}` : '/';
}

const searchable = (c: Card) => [c.name, ...c.designers, c.foundry ?? ''].join(' ').toLowerCase();
const matches = (c: Card, f: Filters) =>
  (!f.q || searchable(c).includes(f.q.toLowerCase())) &&
  (!f.class || c.tags.class === f.class) &&
  (!f.a || c.tags.aStorey === f.a) &&
  (!f.g || c.tags.gStorey === f.g) &&
  (!f.mono || c.isMonospace) &&
  (!f.variable || c.axes.length > 0) &&
  (!f.designer || c.designers.includes(f.designer)) &&
  (!f.foundry || c.foundry === f.foundry) &&
  (!f.role || c.roles.includes(f.role)) &&
  (!f.collection || c.collections.includes(f.collection));

export const applyFilters = (cards: Card[], f: Filters) => cards.filter(c => matches(c, f));

type FacetKey = 'class' | 'a' | 'g' | 'mono' | 'variable' | 'designer' | 'foundry' | 'role';
export type FacetOption = { value: string; label: string; count: number; active: boolean; href: string };
export type Facet = { key: FacetKey; label: string; options: FacetOption[] };

const without = (f: Filters, key: keyof Filters): Filters => { const rest = { ...f }; delete rest[key]; return rest; };

/** Facets with counts. Each option's count is taken against every OTHER active filter, so you see what a click would give. */
export function buildFacets(cards: Card[], f: Filters): Facet[] {
  const valueFacet = (key: Exclude<FacetKey, 'mono' | 'variable'>, label: string, values: string[], has: (c: Card, v: string) => boolean): Facet => {
    const base = applyFilters(cards, without(f, key));
    return {
      key, label,
      options: values.map(v => {
        const active = f[key] === v;
        return { value: v, label: v, count: base.filter(c => has(c, v)).length, active, href: hrefFor(active ? without(f, key) : { ...f, [key]: v }) };
      }),
    };
  };
  const tagFacet = (key: 'class' | 'a' | 'g', label: string, list: readonly string[], read: (c: Card) => string | null) =>
    valueFacet(key, label, list.filter(v => cards.some(c => read(c) === v)), (c, v) => read(c) === v);
  const flag = (key: 'mono' | 'variable', label: string, test: (c: Card) => boolean): Facet => {
    const active = !!f[key];
    return { key, label, options: [{ value: '1', label: 'yes', count: applyFilters(cards, without(f, key)).filter(test).length, active, href: hrefFor(active ? without(f, key) : { ...f, [key]: true }) }] };
  };
  const sorted = (xs: (string | null)[]) => [...new Set(xs.filter((x): x is string => !!x))].sort((a, b) => a.localeCompare(b));
  return [
    tagFacet('class', 'Class', VOCAB.class, c => c.tags.class),
    valueFacet('role', 'Use', ROLES.filter(r => cards.some(c => c.roles.includes(r))), (c, v) => c.roles.includes(v)),
    tagFacet('a', 'a — storey', VOCAB.aStorey, c => c.tags.aStorey),
    tagFacet('g', 'g — storey', VOCAB.gStorey, c => c.tags.gStorey),
    flag('mono', 'Monospace', c => c.isMonospace),
    flag('variable', 'Variable', c => c.axes.length > 0),
    valueFacet('designer', 'Designer', sorted(cards.flatMap(c => c.designers)), (c, v) => c.designers.includes(v)),
    valueFacet('foundry', 'Foundry', sorted(cards.map(c => c.foundry)), (c, v) => c.foundry === v),
  ];
}
