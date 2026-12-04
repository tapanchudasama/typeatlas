import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { CollectionContent, loadCollections } from '@/content/collection';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { seed } from '@/db/seed';
import { getHome } from '@/home/getHome';
import { getPlate } from '@/plate/getPlate';

const valid = { slug: 'serifs', title: 'Serifs', description: 'Three faces.', members: ['fraunces', 'bitter'] };
const file = (body: unknown) => { const d = mkdtempSync(path.join(tmpdir(), 'col-')); const p = path.join(d, 'collections.yaml'); writeFileSync(p, JSON.stringify(body)); return p; };

describe('CollectionContent', () => {
  it('needs a slug, title, description and at least two members', () => {
    expect(CollectionContent.parse(valid).members).toHaveLength(2);
    expect(() => CollectionContent.parse({ ...valid, members: ['fraunces'] })).toThrow();
    expect(() => CollectionContent.parse({ ...valid, description: '' })).toThrow();
  });
  it('loads a list in file order, and an empty list when the file is missing', () => {
    expect(loadCollections(file([valid, { ...valid, slug: 'b' }])).map(c => c.slug)).toEqual(['serifs', 'b']);
    expect(loadCollections('/nope/collections.yaml')).toEqual([]);
  });
  it('refuses a repeated slug', () => {
    expect(() => loadCollections(file([valid, valid]))).toThrow(/serifs/);
  });
});

describe('published collections', () => {
  it('seed, refuse unknown members, and reach Explore and the typeface page', async () => {
    const db = createDb('memory://'); await migrate(db); await seed(db);
    const home = await getHome(db);
    expect(home.collections.length).toBeGreaterThanOrEqual(3);
    for (const c of home.collections) expect(c.members.length, c.slug).toBeGreaterThanOrEqual(2);
    const first = home.collections[0];
    expect((await getHome(db, { collection: first.slug })).cards.map(c => c.slug).sort()).toEqual(first.members.map(m => m.slug).sort());
    const plate = (await getPlate(db, first.members[0].slug))!;
    expect(plate.collections.map(c => c.slug)).toContain(first.slug);

    const bad = createDb('memory://'); await migrate(bad);
    await expect(seed(bad, { collectionsFile: file([{ ...valid, members: ['fraunces', 'ghost'] }]) })).rejects.toThrow(/ghost/);
  });
});
