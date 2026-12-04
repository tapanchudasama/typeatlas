import { describe, it, expect } from 'vitest';
import { parsePg, serializePg, CONTEXTS, MAX_PANES } from '@/playground/state';

const W = (min: number, max: number, d: number) => ({ tag: 'wght', name: 'Weight', min, max, default: d });
const catalogue = [
  { slug: 'fraunces', axes: [W(100, 900, 900), { tag: 'opsz', name: 'Optical size', min: 9, max: 144, default: 9 }] },
  { slug: 'bitter', axes: [W(100, 900, 400)] },
  { slug: 'outfit', axes: [W(100, 900, 400)] },
  { slug: 'inter-tight', axes: [W(100, 900, 400)] },
];

describe('parsePg', () => {
  it('starts with the first catalogue typeface, at Regular weight and the file defaults for other axes', () => {
    const s = parsePg('', catalogue);
    expect(s.panes).toEqual([{ font: 'fraunces', axes: { wght: 400, opsz: 9 } }]);
    expect(s.context).toBe('free');
    expect(s.size).toBeGreaterThan(0);
  });
  it('opens the typefaces named in the URL, up to three, ignoring unknown ones', () => {
    expect(parsePg('f=bitter,ghost,outfit', catalogue).panes.map(p => p.font)).toEqual(['bitter', 'outfit']);
    expect(parsePg('f=bitter,outfit,inter-tight,fraunces', catalogue).panes).toHaveLength(MAX_PANES);
    expect(parsePg('f=ghost', catalogue).panes.map(p => p.font)).toEqual(['fraunces']);
  });
  it('reads per-pane axes and clamps them to the font', () => {
    const s = parsePg('f=fraunces,bitter&a0.wght=5000&a0.opsz=72&a1.wght=300&a1.XXXX=1', catalogue);
    expect(s.panes[0].axes).toEqual({ wght: 900, opsz: 72 });
    expect(s.panes[1].axes).toEqual({ wght: 300 });
  });
  it('clamps size, leading and tracking, keeps text short and accepts only known contexts', () => {
    const s = parsePg(`size=9999&lh=-1&tr=900&t=${'x'.repeat(900)}&ctx=editorial`, catalogue);
    expect(s.size).toBe(400); expect(s.leading).toBe(0.7); expect(s.tracking).toBe(400);
    expect(s.text).toHaveLength(500);
    expect(s.context).toBe('editorial');
    expect(parsePg('ctx=nope', catalogue).context).toBe('free');
    expect(CONTEXTS).toEqual(['free', 'editorial', 'interface', 'branding']);
  });
});

describe('serializePg', () => {
  it('round-trips, writes only what differs from the defaults, and leaves local fonts out of the link', () => {
    const s = parsePg('f=fraunces,bitter&a1.wght=300&size=48&ctx=branding&t=Hello', catalogue);
    const withLocal = { ...s, panes: [...s.panes, { font: 'local:1', axes: {} }] };
    const q = serializePg(withLocal, catalogue);
    expect(q).toBe('f=fraunces%2Cbitter&a1.wght=300&size=48&ctx=branding&t=Hello');
    expect(parsePg(q, catalogue)).toEqual(s);
    expect(serializePg(parsePg('', catalogue), catalogue)).toBe('');
  });
});
