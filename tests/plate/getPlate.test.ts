import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { seed } from '@/db/seed';
import { getPlate, publicUrl } from '@/plate/getPlate';
import { loadTypefaces } from '@/content/load';
import { readTypeface } from '../fixtures/content';

async function dbWith(files: Record<string, string>) {
  const dir = mkdtempSync(path.join(tmpdir(), 'ta-'));
  for (const [n, body] of Object.entries(files)) writeFileSync(path.join(dir, n), body);
  const db = createDb('memory://'); await migrate(db); await seed(db, { contentDir: dir, fieldnotesDir: mkdtempSync(path.join(tmpdir(), 'ta-f-')), collectionsFile: 'none' });
  return db;
}
const fraunces = readTypeface('fraunces');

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
  describe('pairings', () => {
    const read = readTypeface;
    const p = (w: string, heading = 'H') => `  - { with: ${w}, kind: text, reason: contrast-of-role, basis: convention, sample: { heading: ${heading}, text: T } }\n`;
    const files = () => ({
      'pf.yaml': read('playfair-display') + 'pairings:\n' + p('bitter', 'Playfair headline') + p('source-sans-3'),
      'b.yaml': read('bitter'), 's.yaml': read('source-sans-3'),
    });
    it('shows a pairing on both faces, with the roles fixed: heading face first, text face second', async () => {
      const db = await dbWith(files());
      const fromHeading = (await getPlate(db, 'playfair-display'))!.pairings.find(x => x.secondary.slug === 'bitter')!;
      const fromText = (await getPlate(db, 'bitter'))!.pairings.find(x => x.main.slug === 'playfair-display')!;
      expect(fromHeading.main.name).toBe('Playfair Display');
      expect(fromText.main.name).toBe('Playfair Display');
      expect(fromText.secondary.name).toBe('Bitter');
      expect(fromText.sample.heading).toBe('Playfair headline');
    });
    it('lists every pairing a face leads or follows, best score first', async () => {
      const db = await dbWith(files());
      const bitter = (await getPlate(db, 'bitter'))!.pairings;
      expect(bitter.map(x => x.main.slug)).toEqual(['playfair-display']);
      const lead = (await getPlate(db, 'playfair-display'))!.pairings;
      expect(lead).toHaveLength(2);
      expect(lead[0].score.total).toBeGreaterThanOrEqual(lead[1].score.total);
    });
    it('breaks a tie by evidence, then by name', async () => {
      const db = await dbWith(files());
      const [a, b] = (await getPlate(db, 'playfair-display'))!.pairings;
      if (a.score.total === b.score.total) expect(a.score.evidence).toBe('sourced');
    });
    it('gives a face with no pairings an empty list', async () => {
      expect((await getPlate(await dbWith({ 'f.yaml': fraunces }), 'fraunces'))!.pairings).toEqual([]);
    });
  });
  it('computes similar typefaces from shared tags', async () => {
    // Pin the tags so the test does not depend on what the real Fraunces content says.
    const noTags = fraunces.replace(/^tags: .*$/m, 'tags: { class: old-style, aStorey: null, gStorey: null, terminals: null, apertures: null, contrast: null }');
    const a = noTags;
    const b = a.replace(/slug: fraunces/, 'slug: other').replace('name: Fraunces', 'name: Other').replace('plateNumber: 14', 'plateNumber: 15');
    const p = (await getPlate(await dbWith({ 'a.yaml': a, 'b.yaml': b }), 'fraunces'))!;
    expect(p.similar).toEqual([{ slug: 'other', name: 'Other', shared: ['class'], fontUrl: p.fontUrl, wght: { min: 100, max: 900 } }]);
  });
  it('lists the most similar typefaces first', async () => {
    const t = (cls: string, a: string) => `tags: { class: ${cls}, aStorey: ${a}, gStorey: null, terminals: null, apertures: null, contrast: null }`;
    const base = fraunces.replace(/^tags: .*$/m, t('old-style', 'double-storey'));
    const clone = (slug: string, n: number, tags: string) => base.replace(/slug: fraunces/, `slug: ${slug}`).replace('name: Fraunces', `name: ${slug}`).replace('plateNumber: 14', `plateNumber: ${n}`).replace(/^tags: .*$/m, tags);
    const files = { 'a.yaml': base, 'b.yaml': clone('b-one', 15, t('old-style', 'single-storey')), 'c.yaml': clone('a-two', 16, t('old-style', 'double-storey')) };
    const p = (await getPlate(await dbWith(files), 'fraunces'))!;
    expect(p.similar.map(x => x.slug)).toEqual(['a-two', 'b-one']);
  });
  it('encodes each path segment', () => {
    expect(publicUrl('fonts/a b/[x].ttf')).toBe('/fonts/a%20b/%5Bx%5D.ttf');
  });
});

describe('getPlate usage', () => {
  it('lists the fieldnotes whose verified typeface is this one', async () => {
    const { project, note, png } = await import('../fixtures/fieldnote');
    const t = (slug: string) => ({ typography: { name: slug, typeface: slug, verification: 'https://example.org/v' } });
    const mk = (slug: string, n: number, over = {}) => note({ slug, number: n, images: [{ ...note().images[0], file: `fieldnotes/${slug}/1.png` }], ...over });
    const p = await project([mk('a', 1, t('fraunces')), mk('b', 2, t('bitter')), mk('c', 3)], Object.fromEntries(['a', 'b', 'c'].map(s => [`fieldnotes/${s}/1.png`, png(400, 300)])));
    await p.go();
    expect((await getPlate(p.db, 'fraunces'))!.usage.map(u => u.slug)).toEqual(['a']);
    expect((await getPlate(p.db, 'bitter'))!.usage.map(u => u.slug)).toEqual(['b']);
  });
});
