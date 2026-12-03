import { describe, it, expect, vi } from 'vitest';

vi.mock('next/navigation', () => ({ notFound: () => { throw new Error('NEXT_NOT_FOUND'); } }));
vi.mock('@/db/client', async importOriginal => {
  const m = await importOriginal<typeof import('@/db/client')>();
  const f = await import('../fixtures/fieldnote');
  const p = await f.project([f.note({ slug: 'a', number: 1, title: 'Sign A', images: [{ ...f.note().images[0], file: 'fieldnotes/a/1.png' }] })], { 'fieldnotes/a/1.png': f.png(400, 300) });
  await p.go();
  return { ...m, getDb: async () => p.db };
});

import ListPage from '@/app/fieldnotes/(archive)/page';
import EntryPage, { generateMetadata } from '@/app/fieldnotes/[slug]/page';

describe('/fieldnotes routes', () => {
  it('lists fieldnotes and reads the category and page from the URL', async () => {
    const el = await ListPage({ searchParams: Promise.resolve({ category: 'signage-wayfinding', page: '1' }) });
    expect(el.props.data.category).toBe('signage-wayfinding');
    expect(el.props.data.featured).toBeNull();
    expect(el.props.data.items.map((i: { slug: string }) => i.slug)).toEqual(['a']);
  });
  it('ignores an unknown category and a non-numeric page', async () => {
    const el = await ListPage({ searchParams: Promise.resolve({ category: 'memes', page: 'abc' }) });
    expect(el.props.data.category).toBeNull();
    expect(el.props.data.page).toBe(1);
  });
  it('renders an entry and 404s an unknown one', async () => {
    const el = await EntryPage({ params: Promise.resolve({ slug: 'a' }) });
    expect(el.props.view.title).toBe('Sign A');
    await expect(EntryPage({ params: Promise.resolve({ slug: 'nope' }) })).rejects.toThrow('NEXT_NOT_FOUND');
  });
  it('titles the entry page with its number', async () => {
    const m = await generateMetadata({ params: Promise.resolve({ slug: 'a' }) });
    expect(m.title).toBe('Sign A · Fieldnote No. 1 — Typeatlas');
  });
});
