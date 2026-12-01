import * as fontkit from 'fontkit';

export type Axis = { tag: string; name: string; min: number; max: number; default: number };
export type GlyphFact = { char: string; codePoint: number; name: string; advance: number };
export type MeasuredFacts = {
  familyName: string; unitsPerEm: number; ascender: number; descender: number;
  capHeight: number; xHeight: number; xHeightRatio: number;
  axes: Axis[]; features: string[]; glyphCount: number; isMonospace: boolean;
  latin: { basic: boolean; extended: boolean }; glyphs: GlyphFact[];
};

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const BASIC = range(0x21, 0x7e);                                  // printable ASCII
const EXTENDED = [...range(0xc0, 0xff), ...range(0x100, 0x17f)]   // Latin-1 letters + Latin Extended-A
  .filter(cp => cp !== 0xd7 && cp !== 0xf7);                      // skip × and ÷

export function measureFont(filePath: string): MeasuredFacts {
  const opened = fontkit.openSync(filePath);
  if ('fonts' in opened) throw new Error(`${filePath}: font collections are not supported`);
  const font = opened as fontkit.Font;

  const axes = Object.entries(font.variationAxes ?? {}).flatMap(([tag, a]) =>
    a ? [{ tag, name: a.name, min: a.min, max: a.max, default: a.default }] : []);
  const glyphs: GlyphFact[] = [...BASIC, ...EXTENDED]
    .filter(cp => font.hasGlyphForCodePoint(cp))
    .map(cp => {
      const g = font.glyphForCodePoint(cp);
      return { char: String.fromCodePoint(cp), codePoint: cp, name: g.name, advance: g.advanceWidth };
    });
  const basicAdvances = new Set(glyphs.filter(g => BASIC.includes(g.codePoint)).map(g => g.advance));

  return {
    familyName: font.familyName,
    unitsPerEm: font.unitsPerEm,
    ascender: font.ascent,
    descender: font.descent,
    capHeight: font.capHeight,
    xHeight: font.xHeight,
    xHeightRatio: Math.round((font.xHeight / font.capHeight) * 1000) / 1000,
    axes,
    features: [...font.availableFeatures].sort(),
    glyphCount: font.numGlyphs,
    isMonospace: basicAdvances.size === 1,
    latin: {
      basic: BASIC.every(cp => font.hasGlyphForCodePoint(cp)),
      extended: EXTENDED.every(cp => font.hasGlyphForCodePoint(cp)),
    },
    glyphs,
  };
}
