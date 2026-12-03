import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { stories } from '@/db/schema';
import { seed } from '@/db/seed';
import { readTypeface } from '../fixtures/content';

const story = readFileSync('content/stories/fraunces-at-two-sizes.md', 'utf8');
async function run(storyMd: string) {
  const types = mkdtempSync(path.join(tmpdir(), 'ta-')), st = mkdtempSync(path.join(tmpdir(), 'ta-'));
  writeFileSync(path.join(types, 'fraunces.yaml'), readTypeface('fraunces')); writeFileSync(path.join(st, 's.md'), storyMd);
  const db = createDb('memory://'); await migrate(db);
  return { db, go: () => seed(db, { contentDir: types, lettersDir: mkdtempSync(path.join(tmpdir(), 'ta-')), storiesDir: st }) };
}

describe('seeding stories', () => {
  it('stores a story with its body and reading time', async () => {
    const { db, go } = await run(story); await go();
    const [row] = await db.select().from(stories);
    expect(row.slug).toBe('fraunces-at-two-sizes');
    expect(row.published).toBe('2026-12-03');
    expect(row.content.body).toContain('[^readme]');
    expect(row.content.minutes).toBeGreaterThanOrEqual(1);
  });
  it('refuses a story that features an unknown typeface', async () => {
    const { go } = await run(story.replace('typefaces: [fraunces]', 'typefaces: [ghost]'));
    await expect(go()).rejects.toThrow(/ghost/);
  });
});
