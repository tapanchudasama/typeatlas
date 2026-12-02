import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { letters } from '@/db/schema';
import { seed } from '@/db/seed';
import { readTypeface } from '../fixtures/content';

const fraunces = readTypeface('fraunces');
const letter = (over = '') => `slug: l1\nweek: "2026-12-01"\ntypeface: fraunces\nglyph: g\ntitle: The ear of the g\nnotes:\n  - { term: Ear, text: A short stroke., sources: [https://example.org/a] }\n${over}`;
async function run(letterYaml: string) {
  const types = mkdtempSync(path.join(tmpdir(), 'ta-')), lets = mkdtempSync(path.join(tmpdir(), 'ta-'));
  writeFileSync(path.join(types, 'fraunces.yaml'), fraunces); writeFileSync(path.join(lets, 'l1.yaml'), letterYaml);
  const db = createDb('memory://'); await migrate(db);
  return { db, go: () => seed(db, { contentDir: types, lettersDir: lets }) };
}

describe('seeding letters', () => {
  it('stores a letter for an existing typeface and glyph', async () => {
    const { db, go } = await run(letter()); await go();
    const rows = await db.select().from(letters);
    expect(rows.map(r => [r.slug, r.typeface, r.week])).toEqual([['l1', 'fraunces', '2026-12-01']]);
  });
  it('rejects a letter about an unknown typeface', async () => {
    const { go } = await run(letter().replace('typeface: fraunces', 'typeface: ghost'));
    await expect(go()).rejects.toThrow(/ghost/);
  });
  it('rejects a glyph the font does not contain', async () => {
    const { go } = await run(letter().replace('glyph: g', 'glyph: "Ж"'));
    await expect(go()).rejects.toThrow(/glyph/);
  });
  it('rejects a callout point far outside the glyph', async () => {
    const y = letter().replace('{ term: Ear, text: A short stroke., sources: [https://example.org/a] }', '{ term: Ear, text: A short stroke., at: { x: 99999, y: 500 }, sources: [https://example.org/a] }');
    const { go } = await run(y);
    await expect(go()).rejects.toThrow(/outside/);
  });
  it('accepts a callout point on the glyph', async () => {
    const y = letter().replace('{ term: Ear, text: A short stroke., sources: [https://example.org/a] }', '{ term: Ear, text: A short stroke., at: { x: 700, y: 800 }, sources: [https://example.org/a] }');
    const { go } = await run(y);
    await expect(go()).resolves.toBeGreaterThan(0);
  });
});
