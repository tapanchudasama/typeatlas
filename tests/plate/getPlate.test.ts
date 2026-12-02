import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { seed } from '@/db/seed';
import { getPlate, publicUrl } from '@/plate/getPlate';
import { loadTypefaces } from '@/content/load';

async function dbWith(files: Record<string, string>) {
  const dir = mkdtempSync(path.join(tmpdir(), 'ta-'));
  for (const [n, body] of Object.entries(files)) writeFileSync(path.join(dir, n), body);
  const db = createDb('memory://'); await migrate(db); await seed(db, { contentDir: dir });
  return db;
}
const fraunces = readFileSync('content/typefaces/fraunces.yaml', 'utf8');

describe('getPlate', () => {
  it('returns null for an unknown slug', async () => {
    expect(await getPlate(await dbWith({ 'f.yaml': fraunces }), 'nope')).toBeNull();
  });
  it('builds a view with measured facts and an encoded font URL', async () => {
    const p = (await getPlate(await dbWith({ 'f.yaml': fraunces }), 'fraunces'))!;
    expect(p.measured.axes.length).toBe(4);
    expect(p.fontUrl).toBe('/fonts/fraunces/Fraunces%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf');
    expect(p.credits.foundry).toEqual(loadTypefaces().find(t => t.slug === 'fraunces')!.foundry);
  });
  it('drops pairings that point at missing typefaces', async () => {
    const y = fraunces + 'pairings:\n  - { slug: ghost, reason: none }\n';
    expect((await getPlate(await dbWith({ 'f.yaml': y }), 'fraunces'))!.pairings).toEqual([]);
  });
  it('computes similar typefaces from shared tags', async () => {
    // Pin the tags so the test does not depend on what the real Fraunces content says.
    const noTags = fraunces.replace(/^tags: .*$/m, 'tags: { class: old-style, aStorey: null, gStorey: null, terminals: null, apertures: null, contrast: null }');
    const a = noTags;
    const b = a.replace(/slug: fraunces/, 'slug: other').replace('name: Fraunces', 'name: Other').replace('plateNumber: 14', 'plateNumber: 15');
    const p = (await getPlate(await dbWith({ 'a.yaml': a, 'b.yaml': b }), 'fraunces'))!;
    expect(p.similar).toEqual([{ slug: 'other', name: 'Other', shared: ['class'] }]);
  });
  it('encodes each path segment', () => {
    expect(publicUrl('fonts/a b/[x].ttf')).toBe('/fonts/a%20b/%5Bx%5D.ttf');
  });
});
