import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { eq } from 'drizzle-orm';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { typefaces } from '@/db/schema';
import { seed } from '@/db/seed';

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
});
