import { mkdirSync, mkdtempSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { seed } from '@/db/seed';
import { readTypeface } from './content';

// Built here rather than imported from a test file, so no test file is loaded twice.
export function png(w: number, h: number) {
  const b = Buffer.alloc(33);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(b, 0);
  b.writeUInt32BE(13, 8); b.write('IHDR', 12); b.writeUInt32BE(w, 16); b.writeUInt32BE(h, 20);
  return b;
}

export const credit = {
  photographer: 'Jane Doe', source: 'https://commons.wikimedia.org/wiki/File:X.png', licence: 'CC BY-SA 4.0',
  licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', attribution: 'Jane Doe, CC BY-SA 4.0, via Wikimedia Commons',
};
export const note = (over: Record<string, unknown> = {}) => ({
  slug: 'a-sign', number: 1, issue: '2026-12', added: '2026-12-03', title: 'A sign', category: 'signage-wayfinding', location: { city: 'London' },
  images: [{ file: 'fieldnotes/a-sign/1.png', alt: 'A sign', width: 400, height: 300, credit }],
  observation: [{ text: 'The letters are wide.' }], ...over,
});

/** A temp project: Fraunces and Bitter, a public dir with the real fonts plus the given images, and fieldnote files. */
export async function project(notes: Record<string, unknown>[], images: Record<string, Buffer> = { 'fieldnotes/a-sign/1.png': png(400, 300) }, typefaces = ['fraunces', 'bitter']) {
  const root = mkdtempSync(path.join(tmpdir(), 'fn-'));
  const types = path.join(root, 'types'), notesDir = path.join(root, 'notes'), pub = path.join(root, 'public');
  for (const d of [types, notesDir, pub, path.join(root, 'letters')]) mkdirSync(d, { recursive: true });
  symlinkSync(path.resolve('public/fonts'), path.join(pub, 'fonts'));
  for (const t of typefaces) writeFileSync(path.join(types, `${t}.yaml`), readTypeface(t).replace(/^pairings:[\s\S]*$/m, ''));
  for (const [rel, data] of Object.entries(images)) { mkdirSync(path.dirname(path.join(pub, rel)), { recursive: true }); writeFileSync(path.join(pub, rel), data); }
  for (const n of notes) writeFileSync(path.join(notesDir, `${n.slug}.yaml`), JSON.stringify(n));
  const db = createDb('memory://'); await migrate(db);
  return { db, go: () => seed(db, { contentDir: types, lettersDir: path.join(root, 'letters'), fieldnotesDir: notesDir, publicDir: pub }) };
}
