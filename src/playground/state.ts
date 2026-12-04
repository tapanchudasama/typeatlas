import type { Axis } from '@/fonts/measure';
import { clamp, DEFAULT_TEXT, LIMITS } from '@/tester/urlState';

export const CONTEXTS = ['free', 'editorial', 'interface', 'branding'] as const;
export type Context = (typeof CONTEXTS)[number];
export const MAX_PANES = 3;
const MAX_TEXT = 500;
const DEFAULTS = { size: 72, leading: 1.15, tracking: 0 };

/** A pane shows one font. `font` is a catalogue slug, or `local:<n>` for a file the visitor opened (never in the URL). */
export type Pane = { font: string; axes: Record<string, number> };
export type PgState = { panes: Pane[]; text: string; size: number; leading: number; tracking: number; context: Context };
type Entry = { slug: string; axes: Axis[] };

/** The CSS font family a pane uses for a catalogue slug or a `local:<n>` file. Shared by server and client. */
export const familyOf = (font: string) => (font.startsWith('local:') ? `pg-${font.replace(':', '-')}` : `pg-${font}`);
// Start every font at Regular where it can be, so faces compare like for like (a file's own default can be Thin or Black).
export const startValue = (a: Axis) => (a.tag === 'wght' && a.min <= 400 && a.max >= 400 ? 400 : a.default);
export const defaultAxes = (axes: Axis[]) => Object.fromEntries(axes.map(a => [a.tag, startValue(a)]));
const num = (raw: string | null) => (raw === null || raw.trim() === '' ? NaN : Number(raw));

export function parsePg(search: string, catalogue: Entry[]): PgState {
  const q = new URLSearchParams(search);
  const bySlug = new Map(catalogue.map(c => [c.slug, c]));
  const wanted = (q.get('f') ?? '').split(',').filter(s => bySlug.has(s)).slice(0, MAX_PANES);
  const slugs = wanted.length ? wanted : catalogue.slice(0, 1).map(c => c.slug);
  const panes = slugs.map((slug, i) => {
    const axes = bySlug.get(slug)!.axes;
    return { font: slug, axes: Object.fromEntries(axes.map(a => {
      const v = num(q.get(`a${i}.${a.tag}`));
      return [a.tag, Number.isFinite(v) ? clamp(v, [a.min, a.max]) : startValue(a)];
    })) };
  });
  const pick = (key: string, fallback: number, lim: readonly [number, number]) => { const v = num(q.get(key)); return Number.isFinite(v) ? clamp(v, lim) : fallback; };
  const ctx = q.get('ctx');
  return {
    panes,
    text: q.has('t') ? (q.get('t') ?? '').slice(0, MAX_TEXT) : DEFAULT_TEXT,
    size: pick('size', DEFAULTS.size, LIMITS.size),
    leading: pick('lh', DEFAULTS.leading, LIMITS.leading),
    tracking: pick('tr', DEFAULTS.tracking, LIMITS.tracking),
    context: (CONTEXTS as readonly string[]).includes(ctx ?? '') ? (ctx as Context) : 'free',
  };
}

/** The shareable query string. Local fonts can't be shared, so they and everything after them are left out. */
export function serializePg(s: PgState, catalogue: Entry[]): string {
  const bySlug = new Map(catalogue.map(c => [c.slug, c]));
  const shared = s.panes.filter(p => bySlug.has(p.font));
  const q = new URLSearchParams();
  const onlyDefault = shared.length === 1 && shared[0].font === catalogue[0]?.slug;
  if (shared.length && !onlyDefault) q.set('f', shared.map(p => p.font).join(','));
  shared.forEach((p, i) => {
    for (const a of bySlug.get(p.font)!.axes) if (p.axes[a.tag] !== startValue(a)) q.set(`a${i}.${a.tag}`, String(p.axes[a.tag]));
  });
  if (s.size !== DEFAULTS.size) q.set('size', String(s.size));
  if (s.leading !== DEFAULTS.leading) q.set('lh', String(s.leading));
  if (s.tracking !== DEFAULTS.tracking) q.set('tr', String(s.tracking));
  if (s.context !== 'free') q.set('ctx', s.context);
  if (s.text !== DEFAULT_TEXT) q.set('t', s.text);
  return q.toString();
}
