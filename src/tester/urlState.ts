import type { CSSProperties } from 'react';
import type { Axis } from '@/fonts/measure';

export type TesterState = { size: number; leading: number; tracking: number; axes: Record<string, number>; features: string[]; text: string };
export const LIMITS = { size: [8, 400], leading: [0.7, 2.5], tracking: [-200, 400] } as const;
export const DEFAULT_TEXT = 'Sphinx of black quartz, judge my vow';
const DEFAULTS = { size: 96, leading: 1.1, tracking: 0 };
const MAX_TEXT = 500;

// Shaping features the browser always applies; toggling them does nothing visible.
const REQUIRED_FEATURES = ['rvrn', 'ccmp', 'locl', 'mark', 'mkmk', 'rlig', 'abvm', 'blwm', 'curs', 'dist', 'init', 'medi', 'fina', 'isol', 'ljmo', 'vjmo', 'tjmo', 'rclt', 'vert', 'vrt2'];
// On by default in browsers: their pill starts pressed and toggling emits 'x' 0.
export const DEFAULT_ON = ['kern', 'liga', 'calt', 'clig']; // calt = code ligatures in fonts like JetBrains Mono
/** Features worth offering as toggles. `TesterState.features` holds those toggled away from the browser default. */
export const userFeatures = (features: string[]) => features.filter(f => !REQUIRED_FEATURES.includes(f));

const GROUPS: { label: string; match: (f: string) => boolean }[] = [
  { label: 'Ligatures', match: f => ['liga', 'dlig', 'hlig', 'calt', 'clig'].includes(f) },
  { label: 'Numerals', match: f => ['lnum', 'onum', 'pnum', 'tnum', 'zero'].includes(f) },
  { label: 'Capitals', match: f => ['smcp', 'c2sc', 'case'].includes(f) },
  { label: 'Fractions & positions', match: f => ['frac', 'numr', 'dnom', 'sups', 'subs', 'sinf', 'ordn'].includes(f) },
  { label: 'Alternates', match: f => f === 'salt' || /^(ss|cv)\d\d$/.test(f) },
];
/** Feature tags sorted under readable headings, in a fixed order; anything unrecognised goes to "Other". Empty groups are dropped. */
export function featureGroups(features: string[]): { label: string; features: string[] }[] {
  const sorted = [...features].sort();
  const taken = new Set<string>();
  const groups = GROUPS.map(g => {
    const mine = sorted.filter(f => g.match(f));
    mine.forEach(f => taken.add(f));
    return { label: g.label, features: mine };
  });
  groups.push({ label: 'Other', features: sorted.filter(f => !taken.has(f)) });
  return groups.filter(g => g.features.length > 0);
}

export const clamp = (v: number, [lo, hi]: readonly [number, number]) => Math.min(hi, Math.max(lo, v));
const num = (raw: string | null) => (raw === null || raw.trim() === '' ? NaN : Number(raw));

export function defaultState(axes: Axis[]): TesterState {
  return { ...DEFAULTS, axes: Object.fromEntries(axes.map(a => [a.tag, a.default])), features: [], text: DEFAULT_TEXT };
}

export function parseState(search: string, axes: Axis[], features: string[]): TesterState {
  const q = new URLSearchParams(search);
  const d = defaultState(axes);
  const pick = (key: string, fallback: number, lim: readonly [number, number]) => {
    const v = num(q.get(key)); return Number.isFinite(v) ? clamp(v, lim) : fallback;
  };
  return {
    size: pick('size', d.size, LIMITS.size),
    leading: pick('lh', d.leading, LIMITS.leading),
    tracking: pick('tr', d.tracking, LIMITS.tracking),
    axes: Object.fromEntries(axes.map(a => [a.tag, pick(`ax.${a.tag}`, a.default, [a.min, a.max])])),
    features: (q.get('ft') ?? '').split(',').filter(f => features.includes(f)),
    text: q.has('t') ? (q.get('t') ?? '').slice(0, MAX_TEXT) : d.text,
  };
}

export function serialiseState(s: TesterState, axes: Axis[]): string {
  const d = defaultState(axes);
  const q = new URLSearchParams();
  if (s.size !== d.size) q.set('size', String(s.size));
  if (s.leading !== d.leading) q.set('lh', String(s.leading));
  if (s.tracking !== d.tracking) q.set('tr', String(s.tracking));
  for (const a of axes) if (s.axes[a.tag] !== a.default) q.set(`ax.${a.tag}`, String(s.axes[a.tag]));
  if (s.features.length) q.set('ft', s.features.join(','));
  if (s.text !== d.text) q.set('t', s.text);
  return q.toString();
}

export function styleFor(s: TesterState): CSSProperties {
  const vs = Object.entries(s.axes).map(([t, v]) => `'${t}' ${v}`).join(', ');
  const fs = s.features.map(f => `'${f}' ${DEFAULT_ON.includes(f) ? 0 : 1}`).join(', ');
  return {
    fontSize: `${s.size}px`, lineHeight: s.leading, letterSpacing: `${s.tracking / 1000}em`,
    fontVariationSettings: vs || 'normal', fontFeatureSettings: fs || 'normal',
  };
}

// Test text chosen so each group's features have something to act on. Ligatures need pairs like "ffi"; small
// capitals need lowercase; case-sensitive forms need capitals beside brackets; ordinals need "1a"/"No".
const PROOF: Record<string, string> = {
  Ligatures: 'office affluent fjord — fi fl ffi ffl   ->  =>  !=  ==  <=  >=  www',
  Numerals: '0123456789   1,234.56   $1,000   2026-12-02   O0 l1I',
  Capitals: 'Quick brown fox — (HALF-TIME) [A-Z] @ # &',
  'Fractions & positions': '1/2  3/4  5/8   H2O  x2 + y3   1st 2nd 3rd   No. 1a 2o',
  Alternates: 'Rag & bone, quirky jumbo — agyRGQ & @ ? Il1 O0 ß',
};
/** One line of proof text for each feature group the font has. "Other" features have none. */
export function proofLines(features: string[]): { label: string; text: string }[] {
  return featureGroups(features).filter(g => g.label in PROOF).map(g => ({ label: g.label, text: PROOF[g.label] }));
}
