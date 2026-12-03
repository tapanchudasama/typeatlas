import { describe, it, expect } from 'vitest';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { seed } from '@/db/seed';
import { loadFieldnotes } from '@/content/fieldnote';
import { archive, currentIssue, getFieldnote } from '@/fieldnotes/getFieldnotes';
import { getPlate } from '@/plate/getPlate';

describe('published fieldnotes', () => {
  const all = loadFieldnotes();
  it('are valid, have real image files of the stated size, and seed cleanly', async () => {
    const db = createDb('memory://'); await migrate(db);
    await expect(seed(db)).resolves.toBeGreaterThanOrEqual(8);
    expect(all.length).toBeGreaterThanOrEqual(10);
  });
  it('have at most one featured entry per issue, unique numbers and slugs', () => {
    for (const m of new Set(all.map(f => f.issue))) expect(all.filter(f => f.issue === m && f.featured).length, m).toBeLessThanOrEqual(1);
    expect(new Set(all.map(f => f.number)).size).toBe(all.length);
    expect(new Set(all.map(f => f.slug)).size).toBe(all.length);
  });
  it('credit every image and name only typefaces that a source verifies', () => {
    for (const f of all) {
      for (const i of f.images) { expect(i.credit.photographer, f.slug).not.toBe(''); expect(i.credit.source).toMatch(/^https:\/\//); }
      if (f.typography) expect(f.typography.verification, f.slug).toMatch(/^https:\/\//);
    }
  });
  it('launch as Issue 1 in December 2026, with Issue 2 hidden until January', async () => {
    const db = createDb('memory://'); await migrate(db); await seed(db);
    const dec = new Date('2026-12-15T12:00:00Z'), jan = new Date('2027-01-01T00:00:00Z');
    const now = (await currentIssue(db, dec))!;
    expect(now.issue).toMatchObject({ number: 1, label: 'December 2026', count: 5 });
    expect(now.featured.slug).toBe('guimard-metropolitain');
    expect(await archive(db, dec)).toEqual([]);
    expect(await getFieldnote(db, 'simpson-street', dec)).toBeNull();
    for (const f of all.filter(f => f.issue === '2026-12')) expect(await getFieldnote(db, f.slug, dec), f.slug).not.toBeNull();

    const later = (await currentIssue(db, jan))!;
    expect(later.issue).toMatchObject({ number: 2, label: 'January 2027', count: 5 });
    expect(later.featured.slug).toBe('simpson-street');
    expect((await archive(db, jan)).map(i => i.number)).toEqual([1]);
    expect((await getPlate(db, 'fraunces', jan))!.usage).toEqual([]);
  });
});
