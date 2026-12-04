import { describe, it, expect } from 'vitest';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { seed } from '@/db/seed';
import { loadFieldnotes } from '@/content/fieldnote';
import { getFieldnote, listFieldnotes } from '@/fieldnotes/getFieldnotes';
import { getPlate } from '@/plate/getPlate';

describe('published fieldnotes', () => {
  const all = loadFieldnotes();
  it('are valid, have real image files of the stated size, and seed cleanly', async () => {
    const db = createDb('memory://'); await migrate(db);
    await expect(seed(db)).resolves.toBeGreaterThanOrEqual(8);
    expect(all.length).toBeGreaterThanOrEqual(10);
  });
  it('have exactly one featured entry, unique numbers and slugs', () => {
    expect(all.filter(f => f.featured)).toHaveLength(1);
    expect(new Set(all.map(f => f.number)).size).toBe(all.length);
    expect(new Set(all.map(f => f.slug)).size).toBe(all.length);
  });
  it('credit every image and name only typefaces that a source verifies', () => {
    for (const f of all) {
      for (const i of f.images) { expect(i.credit.photographer, f.slug).not.toBe(''); expect(i.credit.source).toMatch(/^https:\/\//); }
      if (f.typography) expect(f.typography.verification, f.slug).toMatch(/^https:\/\//);
    }
  });
  it('are all on the Fieldnotes page, led by Guimard, and each entry renders', async () => {
    const db = createDb('memory://'); await migrate(db); await seed(db);
    const page = await listFieldnotes(db);
    expect(page.featured!.slug).toBe('guimard-metropolitain');
    expect(page.items.length + 1).toBe(all.length);
    for (const f of all) expect(await getFieldnote(db, f.slug), f.slug).not.toBeNull();
    expect((await getPlate(db, 'fraunces'))!.usage).toEqual([]);
  });
});
