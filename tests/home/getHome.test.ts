import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { seed } from '@/db/seed';
import { getHome } from '@/home/getHome';
import { readTypeface } from '../fixtures/content';

const fraunces = readTypeface('fraunces');
const jb = readTypeface('jetbrains-mono');
const tagged = (y: string, t: string) => y.replace(/^tags: .*$/m, `tags: ${t}`);

async function home(sp: Record<string, string> = {}) {
  const types = mkdtempSync(path.join(tmpdir(), 'ta-'));
  writeFileSync(path.join(types, 'fraunces.yaml'), tagged(fraunces, '{ class: old-style, aStorey: double-storey, gStorey: double-storey, terminals: null, apertures: null, contrast: null }'));
  writeFileSync(path.join(types, 'jb.yaml'), tagged(jb, '{ class: monospace, aStorey: double-storey, gStorey: single-storey, terminals: null, apertures: null, contrast: null }'));
  const db = createDb('memory://'); await migrate(db); await seed(db, { contentDir: types, fieldnotesDir: mkdtempSync(path.join(tmpdir(), 'ta-f-')), collectionsFile: 'none' });
  return getHome(db, sp);
}

describe('getHome', () => {
  it('lists every typeface in plate-number order, with tags and measured facts', async () => {
    const h = await home();
    expect(h.all.map(c => c.slug)).toEqual(['fraunces', 'jetbrains-mono']);
    const jbCard = h.all.find(c => c.slug === 'jetbrains-mono')!;
    expect(jbCard.isMonospace).toBe(true);
    expect(jbCard.axes).toEqual(['wght']);
    expect(jbCard.fontUrl).toBe('/fonts/jetbrains-mono/JetBrainsMono%5Bwght%5D.ttf');
  });
  it('filters by search params and reports the filters', async () => {
    const h = await home({ class: 'monospace' });
    expect(h.cards.map(c => c.slug)).toEqual(['jetbrains-mono']);
    expect(h.all).toHaveLength(2);
    expect(h.filters).toEqual({ class: 'monospace' });
  });
  it('gives every card its licence', async () => {
    expect((await home()).all.every(c => c.licence === 'SIL Open Font License 1.1')).toBe(true);
  });
});
