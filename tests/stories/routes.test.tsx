import { describe, it, expect, vi } from 'vitest';

vi.mock('next/navigation', () => ({ notFound: () => { throw new Error('NEXT_NOT_FOUND'); } }));
vi.mock('@/db/client', async importOriginal => {
  const m = await importOriginal<typeof import('@/db/client')>();
  let db: Awaited<ReturnType<typeof m.getDb>> | undefined;
  return {
    ...m,
    getDb: async () => {
      if (!db) { db = (await import('@/db/local')).createDb('memory://'); await m.migrate(db); await (await import('@/db/seed')).seed(db); }
      return db;
    },
  };
});

import StoryPage, { generateMetadata } from '@/app/stories/[slug]/page';
import ListPage from '@/app/stories/page';

describe('/stories routes', () => {
  it('lists the stories', async () => {
    const el = await ListPage();
    expect(el.props.stories.map((s: { slug: string }) => s.slug)).toContain('fraunces-at-two-sizes');
  });
  it('renders a story and 404s an unknown one', async () => {
    const el = await StoryPage({ params: Promise.resolve({ slug: 'fraunces-at-two-sizes' }) });
    expect(el.props.story.title).toBe('Fraunces at two sizes');
    await expect(StoryPage({ params: Promise.resolve({ slug: 'nope' }) })).rejects.toThrow('NEXT_NOT_FOUND');
  });
  it('titles the page with the story and describes it with the standfirst', async () => {
    const m = await generateMetadata({ params: Promise.resolve({ slug: 'fraunces-at-two-sizes' }) });
    expect(m.title).toBe('Fraunces at two sizes — Typeatlas');
    expect(m.description).toMatch(/optical size/);
  });
});
