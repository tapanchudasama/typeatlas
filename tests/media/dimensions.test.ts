import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { readImageSize } from '@/media/dimensions';

export function png(w: number, h: number) {
  const b = Buffer.alloc(33);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(b, 0);
  b.writeUInt32BE(13, 8); b.write('IHDR', 12); b.writeUInt32BE(w, 16); b.writeUInt32BE(h, 20);
  return b;
}
export function jpeg(w: number, h: number) {
  // SOI, an APP0 segment to skip, then SOF0 with the size.
  const app0 = Buffer.from([0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00, 0x00]);
  const sof = Buffer.from([0xff, 0xc0, 0x00, 0x11, 0x08, h >> 8, h & 255, w >> 8, w & 255, 0x03, 0x01, 0x22, 0x00, 0x02, 0x11, 0x01, 0x03, 0x11, 0x01]);
  return Buffer.concat([Buffer.from([0xff, 0xd8]), app0, sof, Buffer.from([0xff, 0xd9])]);
}
const file = (name: string, data: Buffer) => { const p = path.join(mkdtempSync(path.join(tmpdir(), 'dim-')), name); writeFileSync(p, data); return p; };

describe('readImageSize', () => {
  it('reads a PNG header', () => expect(readImageSize(file('a.png', png(640, 480)))).toEqual({ width: 640, height: 480 }));
  it('reads a JPEG frame header, skipping other segments', () => expect(readImageSize(file('a.jpg', jpeg(2000, 1333)))).toEqual({ width: 2000, height: 1333 }));
  it('refuses a file that is not a PNG or JPEG', () => {
    expect(() => readImageSize(file('x.png', Buffer.from('not an image at all, just text')))).toThrow(/not a PNG or JPEG/);
  });
  it('refuses a truncated JPEG with no frame header', () => {
    expect(() => readImageSize(file('t.jpg', Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xd9]), Buffer.alloc(30)])))).toThrow(/size/);
  });
});
