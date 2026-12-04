import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { readAxes } from '@/playground/fvar';
import { measureFont } from '@/fonts/measure';

const buf = (p: string) => { const b = readFileSync(p); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };

describe('readAxes (browser-side, for local font files)', () => {
  it('reads the variable axes of a TrueType font, matching what the server measures', () => {
    const file = 'public/fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf';
    const axes = readAxes(buf(file))!;
    const server = measureFont(file).axes;
    expect(axes.map(a => a.tag).sort()).toEqual(server.map(a => a.tag).sort());
    for (const a of server) expect(axes.find(x => x.tag === a.tag)).toMatchObject({ min: a.min, max: a.max, default: a.default });
  });
  it('returns no axes for a font without fvar', () => {
    // a minimal sfnt with one non-fvar table
    const b = new ArrayBuffer(28); const v = new DataView(b);
    v.setUint32(0, 0x00010000); v.setUint16(4, 1);
    v.setUint32(12, 0x68656164); // 'head'
    expect(readAxes(b)).toEqual([]);
  });
  it('says it cannot read WOFF and WOFF2 (compressed) or non-font files', () => {
    const tagged = (t: string) => { const b = new ArrayBuffer(16); new Uint8Array(b).set([...t].map(c => c.charCodeAt(0))); return b; };
    expect(readAxes(tagged('wOFF'))).toBeNull();
    expect(readAxes(tagged('wOF2'))).toBeNull();
    expect(readAxes(tagged('GIF8'))).toBeNull();
  });
});
