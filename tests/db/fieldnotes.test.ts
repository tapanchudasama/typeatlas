import { describe, it, expect } from 'vitest';
import { fieldnotes } from '@/db/schema';
import { note, project, png } from '../fixtures/fieldnote';

describe('seeding fieldnotes', () => {
  it('stores a fieldnote with its number, category and content', async () => {
    const { db, go } = await project([note()]); await go();
    const [row] = await db.select().from(fieldnotes);
    expect(row).toMatchObject({ slug: 'a-sign', number: 1, category: 'signage-wayfinding', added: '2026-12-03' });
    expect(row.content.title).toBe('A sign');
  });
  it('is idempotent', async () => {
    const { db, go } = await project([note()]); await go(); await go();
    expect(await db.select().from(fieldnotes)).toHaveLength(1);
  });
  it('refuses an image file that does not exist', async () => {
    const { go } = await project([note()], {});
    await expect(go()).rejects.toThrow(/fieldnotes\/a-sign\/1\.png/);
  });
  it('refuses an image whose real size differs from the stated size', async () => {
    const { go } = await project([note()], { 'fieldnotes/a-sign/1.png': png(800, 600) });
    await expect(go()).rejects.toThrow(/800x600/);
  });
  it('refuses a typeface that is not in the catalogue', async () => {
    const { go } = await project([note({ typography: { name: 'Ghost', typeface: 'ghost', verification: 'https://example.org/v' } })]);
    await expect(go()).rejects.toThrow(/ghost/);
  });
  it('accepts a verified catalogue typeface', async () => {
    const { db, go } = await project([note({ typography: { name: 'Fraunces', typeface: 'fraunces', verification: 'https://example.org/v' } })]); await go();
    expect((await db.select().from(fieldnotes))[0].content.typography?.typeface).toBe('fraunces');
  });
  it('refuses a related fieldnote that does not exist', async () => {
    const { go } = await project([note({ related: ['nope'] })]);
    await expect(go()).rejects.toThrow(/nope/);
  });
  it('refuses two featured fieldnotes in one issue, allows one per issue, and refuses a repeated number', async () => {
    const two = [note({ featured: true }), note({ slug: 'b', number: 2, featured: true })];
    await expect((await project(two)).go()).rejects.toThrow(/2026-12.*featured|featured.*2026-12/);
    const perIssue = [note({ featured: true }), note({ slug: 'b', number: 2, issue: '2027-01', featured: true })];
    await expect((await project(perIssue)).go()).resolves.toBeGreaterThan(0);
    const dup = [note(), note({ slug: 'b' })];
    await expect((await project(dup)).go()).rejects.toThrow(/number 1/);
  });
});
