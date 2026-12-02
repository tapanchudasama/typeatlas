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

import Page, { generateMetadata } from '@/app/typefaces/[slug]/page';
const call = (slug: string, sp: Record<string, string> = {}) =>
  Page({ params: Promise.resolve({ slug }), searchParams: Promise.resolve(sp) });

describe('/typefaces/[slug]', () => {
  it('404s an unknown slug', async () => {
    await expect(call('nope')).rejects.toThrow('NEXT_NOT_FOUND');
  });
  it('renders a plate and clamps a hand-edited axis value', async () => {
    const el = await call('fraunces', { 'ax.wght': '5000', 'ax.XXXX': '3' });
    expect(el.props.view.slug).toBe('fraunces');
    expect(el.props.tester.axes.wght).toBe(900);
    expect(el.props.tester.axes).not.toHaveProperty('XXXX');
  });
  it('titles the page with the typeface, not the word "plate"', async () => {
    const m = await generateMetadata({ params: Promise.resolve({ slug: 'fraunces' }), searchParams: Promise.resolve({}) });
    expect(String(m.title)).toBe('Fraunces · Typeface No. 14 — Typeatlas');
  });
});
