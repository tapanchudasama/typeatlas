import { describe, it, expect } from 'vitest';
import { measureFont } from '@/fonts/measure';

const FRAUNCES = 'public/fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf';
const MONO = 'public/fonts/jetbrains-mono/JetBrainsMono[wght].ttf';

describe('measureFont', () => {
  const f = measureFont(FRAUNCES);
  it('reads the four Fraunces axes with their ranges', () => {
    const byTag = Object.fromEntries(f.axes.map(a => [a.tag, a]));
    expect(Object.keys(byTag).sort()).toEqual(['SOFT', 'WONK', 'opsz', 'wght']);
    expect([byTag.wght.min, byTag.wght.max]).toEqual([100, 900]);
    expect([byTag.opsz.min, byTag.opsz.max]).toEqual([9, 144]);
  });
  it('reads OpenType feature tags', () => {
    expect(f.features.length).toBeGreaterThan(0);
    f.features.forEach(t => expect(t).toMatch(/^[a-zA-Z0-9 ]{4}$/));
  });
  it('reads metrics and a plausible x-height ratio', () => {
    expect(f.unitsPerEm).toBeGreaterThan(0);
    expect(f.xHeightRatio).toBeGreaterThan(0.4);
    expect(f.xHeightRatio).toBeLessThan(0.9);
  });
  it('reports full basic Latin and per-glyph data', () => {
    expect(f.latin.basic).toBe(true);
    const g = f.glyphs.find(x => x.char === 'g')!;
    expect(g.codePoint).toBe(0x67);
    expect(g.advance).toBeGreaterThan(0);
  });
  it('is not monospace, and JetBrains Mono is', () => {
    expect(f.isMonospace).toBe(false);
    expect(measureFont(MONO).isMonospace).toBe(true);
  });
});
