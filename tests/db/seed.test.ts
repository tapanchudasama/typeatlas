import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { eq } from 'drizzle-orm';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { typefaces } from '@/db/schema';
import { seed } from '@/db/seed';
import { readTypeface } from '../fixtures/content';

async function freshDb() { const db = createDb('memory://'); await migrate(db); return db; }

describe('seed', () => {
  it('stores content plus facts measured from the font file', async () => {
    const db = await freshDb();
    expect(await seed(db)).toBeGreaterThanOrEqual(1);
    const [row] = await db.select().from(typefaces).where(eq(typefaces.slug, 'fraunces'));
    expect(row.name).toBe('Fraunces');
    expect(row.measured.axes.map(a => a.tag).sort()).toEqual(['SOFT', 'WONK', 'opsz', 'wght']);
  });
  it('is idempotent', async () => {
    const db = await freshDb();
    await seed(db); await seed(db);
    expect((await db.select().from(typefaces)).filter(r => r.slug === 'fraunces')).toHaveLength(1);
  });
  it('refuses a typeface whose licence file is missing', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'ta-'));
    const yaml = readFileSync('content/typefaces/fraunces.yaml', 'utf8').replace('fonts/fraunces/OFL.txt', 'fonts/fraunces/MISSING.txt');
    writeFileSync(path.join(dir, 'fraunces.yaml'), yaml);
    await expect(seed(await freshDb(), { contentDir: dir })).rejects.toThrow(/licence file/);
  });
  it('refuses a monospaced typeface approved for anything but code', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'ta-'));
    const yaml = readFileSync('content/typefaces/jetbrains-mono.yaml', 'utf8').replace(/^roles:[\s\S]*$/m, '') + 'roles:\n  - { role: text, basis: inferred }\n';
    writeFileSync(path.join(dir, 'jetbrains-mono.yaml'), yaml);
    await expect(seed(await freshDb(), { contentDir: dir })).rejects.toThrow(/monospaced/);
  });
  it('refuses a proportional typeface approved for code', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'ta-'));
    const yaml = readFileSync('content/typefaces/bitter.yaml', 'utf8').replace(/^roles:[\s\S]*$/m, '') + 'roles:\n  - { role: code, basis: inferred }\n';
    writeFileSync(path.join(dir, 'bitter.yaml'), yaml);
    await expect(seed(await freshDb(), { contentDir: dir })).rejects.toThrow(/code/);
  });
  it('stores the approved roles', async () => {
    const db = await freshDb(); await seed(db);
    const [row] = await db.select().from(typefaces).where(eq(typefaces.slug, 'bitter'));
    expect(row.content.roles.map(r => r.role)).toEqual(['text']);
  });

  describe('pairings', () => {
    const read = readTypeface;
    const line = (w: string, kind = 'text') =>
      `pairings:\n  - { with: ${w}, kind: ${kind}, reason: contrast-of-role, basis: convention, sample: { heading: H, text: T${kind === 'code' ? ', code: C' : ''} } }\n`;
    const run = (files: Record<string, string>) => {
      const dir = mkdtempSync(path.join(tmpdir(), 'ta-'));
      for (const [n, body] of Object.entries(files)) writeFileSync(path.join(dir, n), body);
      return freshDb().then(db => seed(db, { contentDir: dir, lettersDir: mkdtempSync(path.join(tmpdir(), 'ta-l-')), storiesDir: mkdtempSync(path.join(tmpdir(), 'ta-s-')) }));
    };
    it('accepts a heading face led pairing with a text face', async () => {
      await expect(run({ 'p.yaml': read('playfair-display') + line('bitter'), 'b.yaml': read('bitter') })).resolves.toBe(2);
    });
    it('refuses an unknown partner', async () => {
      await expect(run({ 'p.yaml': read('playfair-display') + line('ghost') })).rejects.toThrow(/ghost/);
    });
    it('refuses a lead face with no heading or display role', async () => {
      await expect(run({ 'b.yaml': read('bitter') + line('source-sans-3'), 's.yaml': read('source-sans-3') })).rejects.toThrow(/heading or display/);
    });
    it('refuses a partner that is not approved for text', async () => {
      await expect(run({ 'p.yaml': read('playfair-display') + line('fraunces'), 'f.yaml': read('fraunces') })).rejects.toThrow(/text role/);
    });
    it('refuses a code pairing whose partner is not approved for code', async () => {
      await expect(run({ 'b.yaml': read('bitter') + line('source-sans-3', 'code'), 's.yaml': read('source-sans-3') })).rejects.toThrow(/code role/);
    });
    it('refuses a pairing with itself', async () => {
      await expect(run({ 'p.yaml': read('playfair-display') + line('playfair-display') })).rejects.toThrow(/itself/);
    });
  });
});
