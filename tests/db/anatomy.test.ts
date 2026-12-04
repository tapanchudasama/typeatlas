import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { seed } from '@/db/seed';
import { getPlate } from '@/plate/getPlate';
import { readTypeface } from '../fixtures/content';

// A typeface's anatomy: one glyph with sourced, optionally placed notes (formerly the Letter of the Week).
const base = readTypeface('fraunces').replace(/^anatomy:[\s\S]*?(?=^\S|(?![\s\S]))/m, '');
const anatomy = (note: string, glyph = 'g') => `anatomy:\n  glyph: "${glyph}"\n  title: The ear of the g\n  notes:\n    - ${note}\n`;
const ear = (at = '') => `{ term: Ear, text: A short stroke., ${at}sources: [https://example.org/a] }`;
async function run(yaml: string) {
  const dir = mkdtempSync(path.join(tmpdir(), 'an-'));
  writeFileSync(path.join(dir, 'f.yaml'), yaml);
  const db = createDb('memory://'); await migrate(db);
  return { db, go: () => seed(db, { contentDir: dir, fieldnotesDir: mkdtempSync(path.join(tmpdir(), 'an-f-')), collectionsFile: 'none' }) };
}

describe('typeface anatomy', () => {
  it('is optional', async () => {
    const { db, go } = await run(base); await go();
    expect((await getPlate(db, 'fraunces'))!.anatomy).toBeNull();
  });
  it('is seeded and shown with the glyph metrics from the font file', async () => {
    const { db, go } = await run(base + anatomy(ear('at: { x: 700, y: 800 }, '))); await go();
    const a = (await getPlate(db, 'fraunces'))!.anatomy!;
    expect(a).toMatchObject({ glyph: 'g', title: 'The ear of the g' });
    expect(a.notes[0]).toMatchObject({ term: 'Ear', at: { x: 700, y: 800 }, side: 'right' });
    expect(a.metrics.advance).toBeGreaterThan(0);
    expect(a.metrics.unitsPerEm).toBe(2000);
  });
  it('refuses a glyph the font does not contain', async () => {
    await expect((await run(base + anatomy(ear(), 'Ж'))).go()).rejects.toThrow(/glyph/);
  });
  it('refuses a callout point far outside the glyph', async () => {
    await expect((await run(base + anatomy(ear('at: { x: 99999, y: 500 }, ')))).go()).rejects.toThrow(/outside/);
  });
  it('needs a source on every note', async () => {
    await expect((await run(base + anatomy('{ term: Ear, text: A short stroke., sources: [] }'))).go()).rejects.toThrow();
  });
});
