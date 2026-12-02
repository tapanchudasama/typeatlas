import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { seed } from '@/db/seed';
import { getHome } from '@/home/getHome';

const fraunces = readFileSync('content/typefaces/fraunces.yaml', 'utf8');
const jb = readFileSync('content/typefaces/jetbrains-mono.yaml', 'utf8');
const tagged = (y: string, t: string) => y.replace(/^tags: .*$/m, `tags: ${t}`);
const letterYaml = readFileSync('content/letters/2026-12-01-ear-of-the-g.yaml', 'utf8');

async function home(opts: { letter?: boolean } = { letter: true }, sp: Record<string, string> = {}) {
  const types = mkdtempSync(path.join(tmpdir(), 'ta-')), lets = mkdtempSync(path.join(tmpdir(), 'ta-'));
  writeFileSync(path.join(types, 'fraunces.yaml'), tagged(fraunces, '{ class: old-style, aStorey: double-storey, gStorey: double-storey, terminals: null, apertures: null, contrast: null }'));
  writeFileSync(path.join(types, 'jb.yaml'), tagged(jb, '{ class: monospace, aStorey: double-storey, gStorey: single-storey, terminals: null, apertures: null, contrast: null }'));
  if (opts.letter) writeFileSync(path.join(lets, 'l.yaml'), letterYaml);
  const db = createDb('memory://'); await migrate(db); await seed(db, { contentDir: types, lettersDir: lets });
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
    const h = await home({ letter: true }, { class: 'monospace' });
    expect(h.cards.map(c => c.slug)).toEqual(['jetbrains-mono']);
    expect(h.all).toHaveLength(2);
    expect(h.filters).toEqual({ class: 'monospace' });
  });
  it('builds the Letter of the Week from its typeface font and metrics', async () => {
    const h = await home();
    expect(h.letter).toMatchObject({ glyph: 'g', title: 'The ear of the g', typeface: { slug: 'fraunces', name: 'Fraunces' } });
    expect(h.letter!.notes.map(n => n.term)).toEqual(['Ear', 'Bowl', 'Loop', 'Storey']);
    expect(h.letter!.metrics.xHeight).toBeGreaterThan(0);
  });
  it('has no letter, not a fake one, when none is published', async () => {
    expect((await home({ letter: false })).letter).toBeNull();
  });
  it('gives the letter hero its typeface details and every card its licence', async () => {
    const h = await home();
    expect(h.letter!.typeface).toMatchObject({ classTag: 'old-style', licence: 'SIL Open Font License 1.1' });
    expect(h.letter!.typeface.axesSummary).toContain('wght 100–900');
    expect(h.all.every(c => c.licence === 'SIL Open Font License 1.1')).toBe(true);
  });
});
