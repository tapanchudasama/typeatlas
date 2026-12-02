import { describe, it, expect } from 'vitest';
import { defaultState, parseState, serialiseState, DEFAULT_TEXT } from '@/tester/urlState';

const AXES = [
  { tag: 'wght', name: 'Weight', min: 100, max: 900, default: 400 },
  { tag: 'opsz', name: 'Optical size', min: 9, max: 144, default: 144 },
];
const FEATS = ['liga', 'onum'];

describe('parseState', () => {
  it('uses axis defaults when the URL is empty', () => {
    expect(parseState('', AXES, FEATS)).toEqual(defaultState(AXES));
    expect(defaultState(AXES).text).toBe(DEFAULT_TEXT);
  });
  it('reads valid values', () => {
    const s = parseState('size=64&lh=1.3&tr=-20&ax.wght=700&ft=onum&t=Hello', AXES, FEATS);
    expect(s).toMatchObject({ size: 64, leading: 1.3, tracking: -20, axes: { wght: 700, opsz: 144 }, features: ['onum'], text: 'Hello' });
  });
  it('clamps out-of-range values to the font and limits', () => {
    const s = parseState('size=-5&tr=9999&ax.wght=5000', AXES, FEATS);
    expect(s.size).toBe(8); expect(s.tracking).toBe(400); expect(s.axes.wght).toBe(900);
  });
  it('ignores garbage, unknown axes and unknown features', () => {
    const s = parseState('size=abc&ax.wght=abc&ax.XXXX=3&ft=liga,zzzz', AXES, FEATS);
    expect(s.size).toBe(defaultState(AXES).size);
    expect(s.axes).toEqual({ wght: 400, opsz: 144 });
    expect(s.features).toEqual(['liga']);
  });
  it('caps text length at 500', () => {
    expect(parseState('t=' + 'a'.repeat(900), AXES, FEATS).text).toHaveLength(500);
  });
});

describe('serialiseState', () => {
  it('omits defaults', () => {
    expect(serialiseState(defaultState(AXES), AXES)).toBe('');
  });
  it('round-trips', () => {
    const s = { ...defaultState(AXES), size: 50, axes: { wght: 650, opsz: 144 }, features: ['liga'], text: 'Hi there' };
    expect(parseState(serialiseState(s, AXES), AXES, FEATS)).toEqual(s);
  });
});

import { featureGroups } from '@/tester/urlState';

describe('featureGroups', () => {
  const FONT = ['aalt', 'c2sc', 'case', 'cv01', 'cv02', 'dlig', 'dnom', 'frac', 'kern', 'liga', 'numr', 'onum', 'pnum', 'size', 'smcp', 'ss01', 'sups', 'titl', 'zero'];
  it('sorts features under readable headings, in a fixed order', () => {
    expect(featureGroups(FONT).map(g => g.label)).toEqual(['Ligatures', 'Numerals', 'Capitals', 'Fractions & positions', 'Alternates', 'Other']);
  });
  it('puts each feature in exactly one group', () => {
    const g = Object.fromEntries(featureGroups(FONT).map(x => [x.label, x.features]));
    expect(g.Ligatures).toEqual(['dlig', 'liga']);
    expect(g.Numerals).toEqual(['onum', 'pnum', 'zero']);
    expect(g.Capitals).toEqual(['c2sc', 'case', 'smcp']);
    expect(g['Fractions & positions']).toEqual(['dnom', 'frac', 'numr', 'sups']);
    expect(g.Alternates).toEqual(['cv01', 'cv02', 'ss01']);
    expect(g.Other).toEqual(['aalt', 'kern', 'size', 'titl']);
    expect(featureGroups(FONT).flatMap(x => x.features).sort()).toEqual([...FONT].sort());
  });
  it('omits empty groups', () => {
    expect(featureGroups(['kern']).map(g => g.label)).toEqual(['Other']);
    expect(featureGroups([])).toEqual([]);
  });
});

import { proofLines } from '@/tester/urlState';

describe('proofLines', () => {
  it('gives a line of test text for each feature group the font has, in group order', () => {
    const lines = proofLines(['liga', 'onum', 'smcp', 'frac', 'ss01']);
    expect(lines.map(l => l.label)).toEqual(['Ligatures', 'Numerals', 'Capitals', 'Fractions & positions', 'Alternates']);
  });
  it('uses text that can actually show the feature', () => {
    const t = Object.fromEntries(proofLines(['liga', 'onum', 'smcp', 'frac', 'sups', 'ordn', 'ss01', 'case']).map(l => [l.label, l.text]));
    expect(t.Ligatures).toMatch(/ffi/);                 // letter pairs that ligate
    expect(t.Numerals).toMatch(/0123456789/);           // every digit
    expect(t.Capitals).toMatch(/[a-z]/);                // lowercase for small caps...
    expect(t.Capitals).toMatch(/\([A-Z-]+\)/);          // ...and capitals beside brackets for case-sensitive forms
    expect(t['Fractions & positions']).toMatch(/1\/2/); // fractions
    expect(t['Fractions & positions']).toMatch(/\d(st|nd|a|o)/); // ordinals
    expect(t.Alternates).toMatch(/[gaRQ]/);
  });
  it('has no line for "Other" features and none when the font has no groups', () => {
    expect(proofLines(['kern', 'size'])).toEqual([]);
    expect(proofLines([])).toEqual([]);
  });
});
