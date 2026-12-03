import { describe, it, expect } from 'vitest';
import { archive, currentIssue, getFieldnote, fieldnotesUsing, issueLabel } from '@/fieldnotes/getFieldnotes';
import { getPlate } from '@/plate/getPlate';
import { note, project, png } from '../fixtures/fieldnote';

const DEC = new Date('2026-12-15T12:00:00Z');
const JAN = new Date('2027-01-01T00:00:00Z');
const make = (slug: string, n: number, issue: string, over: Record<string, unknown> = {}) =>
  note({ slug, number: n, issue, title: `Sign ${n}`, images: [{ ...note().images[0], file: `fieldnotes/${slug}/1.png` }], ...over });
async function db(notes: Record<string, unknown>[]) {
  const p = await project(notes, Object.fromEntries(notes.map(n => [`fieldnotes/${n.slug}/1.png`, png(400, 300)])));
  await p.go(); return p.db;
}
const set = () => db([
  make('a', 1, '2026-11'), make('b', 2, '2026-11', { featured: true }),
  make('c', 3, '2026-12'), make('d', 4, '2026-12'),
  make('e', 5, '2027-01', { featured: true }), make('f', 6, '2027-01'),
]);

describe('issueLabel', () => {
  it('names the month in words', () => expect(issueLabel('2026-12')).toBe('December 2026'));
});

describe('currentIssue', () => {
  it('is the latest month that has started, numbered from the first issue', async () => {
    const c = (await currentIssue(await set(), DEC))!;
    expect(c.issue).toMatchObject({ number: 2, month: '2026-12', label: 'December 2026', count: 2 });
  });
  it('leads with the featured entry, else the newest, and lists the rest newest first', async () => {
    const d = await set();
    const dec = (await currentIssue(d, DEC))!;
    expect(dec.featured.slug).toBe('d');
    expect(dec.items.map(i => i.slug)).toEqual(['c']);
    const nov = (await currentIssue(d, new Date('2026-11-20T00:00:00Z')))!;
    expect(nov.featured.slug).toBe('b');
    expect(nov.items.map(i => i.slug)).toEqual(['a']);
  });
  it('switches on the first of the next month, with no redeploy', async () => {
    const d = await set();
    expect((await currentIssue(d, new Date('2026-12-31T23:59:59Z')))!.issue.month).toBe('2026-12');
    expect((await currentIssue(d, JAN))!.issue.month).toBe('2027-01');
  });
  it('is null when nothing is published yet', async () => {
    expect(await currentIssue(await set(), new Date('2026-01-01T00:00:00Z'))).toBeNull();
  });
});

describe('archive', () => {
  it('holds every published issue except the current one, newest first', async () => {
    const d = await set();
    expect((await archive(d, DEC)).map(i => [i.number, i.month, i.entries.map(e => e.slug)])).toEqual([[1, '2026-11', ['b', 'a']]]);
    expect((await archive(d, JAN)).map(i => i.month)).toEqual(['2026-12', '2026-11']);
  });
  it('is empty when only one issue is out', async () => {
    expect(await archive(await db([make('a', 1, '2026-12')]), DEC)).toEqual([]);
  });
});

describe('getFieldnote', () => {
  it('hides an entry from a future issue', async () => {
    const d = await set();
    expect(await getFieldnote(d, 'e', DEC)).toBeNull();
    expect((await getFieldnote(d, 'e', JAN))!.title).toBe('Sign 5');
  });
  it('tells whether its issue is the current one', async () => {
    const d = await set();
    expect((await getFieldnote(d, 'c', DEC))!.issue).toMatchObject({ number: 2, label: 'December 2026', current: true });
    expect((await getFieldnote(d, 'a', DEC))!.issue).toMatchObject({ number: 1, current: false });
  });
  it('relates entries from the same issue first, then the same category, never unpublished ones', async () => {
    const d = await set();
    expect((await getFieldnote(d, 'c', DEC))!.related.map(r => r.slug)).toEqual(['d', 'b', 'a']);
  });
  it('returns a full place line and only the metadata we know', async () => {
    const d = await db([make('a', 1, '2026-12', { location: { place: 'Victoria station', city: 'London' }, application: 'Platform sign' })]);
    const v = (await getFieldnote(d, 'a', DEC))!;
    expect(v.where).toBe('Victoria station, London');
    expect(v.year).toBeNull();
    expect(v.typography).toBeNull();
    expect(v.catalogue).toBeNull();
  });
  it('links a verified catalogue typeface, and names one outside the catalogue without a link', async () => {
    const t = (name: string, typeface: string | null) => ({ typography: { name, typeface, verification: 'https://example.org/v' } });
    const d = await db([make('a', 1, '2026-12', t('Fraunces', 'fraunces')), make('b', 2, '2026-12', t('Johnston', null))]);
    const a = (await getFieldnote(d, 'a', DEC))!;
    expect(a.catalogue).toMatchObject({ slug: 'fraunces', name: 'Fraunces' });
    const b = (await getFieldnote(d, 'b', DEC))!;
    expect(b.catalogue).toBeNull();
    expect(b.similar).toEqual([]);
  });
});

describe('Usage', () => {
  it('lists only published fieldnotes that verifiably use the typeface', async () => {
    const t = { typography: { name: 'Fraunces', typeface: 'fraunces', verification: 'https://example.org/v' } };
    const d = await db([make('a', 1, '2026-12', t), make('b', 2, '2027-01', t), make('c', 3, '2026-12')]);
    expect((await fieldnotesUsing(d, 'fraunces', DEC)).map(s => s.slug)).toEqual(['a']);
    expect((await fieldnotesUsing(d, 'fraunces', JAN)).map(s => s.slug)).toEqual(['b', 'a']);
    expect((await getPlate(d, 'fraunces', DEC))!.usage.map(u => u.slug)).toEqual(['a']);
  });
});
