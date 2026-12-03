import { describe, it, expect } from 'vitest';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { seed } from '@/db/seed';
import { getStory, listStories, storiesFeaturing } from '@/stories/getStories';

async function db() { const d = createDb('memory://'); await migrate(d); await seed(d); return d; }

describe('stories views', () => {
  it('lists stories newest first, with what a list needs', async () => {
    const list = await listStories(await db());
    expect(list[0]).toMatchObject({ slug: 'fraunces-at-two-sizes', title: 'Fraunces at two sizes', byline: 'Typeatlas', series: 'typeface-stories' });
    expect(list[0].minutes).toBeGreaterThanOrEqual(1);
    expect(list[0]).not.toHaveProperty('body');
  });
  it('gets one story with its featured typefaces ready to render in their own font', async () => {
    const s = (await getStory(await db(), 'fraunces-at-two-sizes'))!;
    expect(s.body).toContain('optical size');
    expect(s.featured).toEqual([expect.objectContaining({ slug: 'fraunces', name: 'Fraunces', fontUrl: expect.stringMatching(/^\/fonts\/fraunces\//) })]);
  });
  it('returns null for an unknown story', async () => {
    expect(await getStory(await db(), 'nope')).toBeNull();
  });
  it('finds the stories that feature a typeface', async () => {
    const d = await db();
    expect((await storiesFeaturing(d, 'fraunces')).map(s => s.slug)).toEqual(['fraunces-at-two-sizes']);
    expect(await storiesFeaturing(d, 'bitter')).toEqual([]);
  });
});
