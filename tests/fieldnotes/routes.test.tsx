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
import ArchivePage from '@/app/fieldnotes/(archive)/archive/page';
import EntryPage, { generateMetadata } from '@/app/fieldnotes/[slug]/page';

describe('/fieldnotes routes', () => {
  it('shows the current issue and knows there is no archive yet', async () => {
    const el = await ListPage();
    expect(el.props.current.featured.slug).toBe('a');
    expect(el.props.hasArchive).toBe(false);
  });
  it('renders the archive', async () => {
    const el = await ArchivePage();
    expect(el.props.issues).toEqual([]);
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
