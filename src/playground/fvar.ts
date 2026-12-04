import type { Axis } from '@/fonts/measure';

const tag = (v: DataView, o: number) => String.fromCharCode(v.getUint8(o), v.getUint8(o + 1), v.getUint8(o + 2), v.getUint8(o + 3));
const fixed = (v: DataView, o: number) => Math.round((v.getInt32(o) / 65536) * 1000) / 1000;

/**
 * Variable axes of a TrueType/OpenType file, read from its `fvar` table in the browser. Returns [] for a
 * static font and null when the file can't be read this way (WOFF/WOFF2 are compressed, or not a font).
 */
export function readAxes(buffer: ArrayBuffer): Axis[] | null {
  if (buffer.byteLength < 12) return null;
  const v = new DataView(buffer);
  const sig = v.getUint32(0);
  if (sig !== 0x00010000 && tag(v, 0) !== 'OTTO' && tag(v, 0) !== 'true') return null;
  const tables = v.getUint16(4);
  for (let i = 0; i < tables; i++) {
    const rec = 12 + i * 16;
    if (rec + 16 > buffer.byteLength) return null;
    if (tag(v, rec) !== 'fvar') continue;
    const at = v.getUint32(rec + 8);
    const axesOffset = v.getUint16(at + 4), count = v.getUint16(at + 8), size = v.getUint16(at + 10);
    return Array.from({ length: count }, (_, k) => {
      const o = at + axesOffset + k * size;
      return { tag: tag(v, o), name: tag(v, o), min: fixed(v, o + 4), default: fixed(v, o + 8), max: fixed(v, o + 12) };
    });
  }
  return [];
}
