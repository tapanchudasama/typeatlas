import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { FieldnoteContent, CATEGORIES, loadFieldnotes } from '@/content/fieldnote';

const credit = {
  photographer: 'Jane Doe', source: 'https://commons.wikimedia.org/wiki/File:X.jpg', licence: 'CC BY-SA 4.0',
  licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', attribution: 'Jane Doe, CC BY-SA 4.0, via Wikimedia Commons',
};
const valid = {
  slug: 'a-sign', number: 1, issue: '2026-12', added: '2026-12-03', title: 'A sign', category: 'signage-wayfinding',
  images: [{ file: 'fieldnotes/a-sign/1.jpg', alt: 'A sign', width: 2000, height: 1500, credit }],
  observation: [{ text: 'The letters are wide.' }],
};

describe('FieldnoteContent', () => {
  it('accepts an entry with nothing identified and everything unknown left out', () => {
    const f = FieldnoteContent.parse(valid);
    expect(f.typography).toBeNull();
    expect(f.location).toBeNull();
    expect(f.year).toBeNull();
    expect(f.featured).toBe(false);
    expect(f.related).toEqual([]);
  });
  it('knows the six categories', () => {
    expect(Object.keys(CATEGORIES)).toEqual(['signage-wayfinding', 'editorial-publishing', 'branding-packaging', 'food-hospitality-retail', 'digital-interfaces', 'posters-graphic-art']);
    expect(() => FieldnoteContent.parse({ ...valid, category: 'memes' })).toThrow();
  });
  it('needs at least one image, and every image carries its credit', () => {
    expect(() => FieldnoteContent.parse({ ...valid, images: [] })).toThrow();
    const noPhotographer = Object.fromEntries(Object.entries(credit).filter(([k]) => k !== 'photographer'));
    expect(() => FieldnoteContent.parse({ ...valid, images: [{ ...valid.images[0], credit: noPhotographer }] })).toThrow();
  });
  it('accepts free licences and refuses non-commercial or no-derivative ones', () => {
    for (const licence of ['Public domain', 'CC0', 'CC BY 2.0', 'CC BY 4.0', 'CC BY-SA 3.0', 'CC BY-SA 4.0']) {
      expect(() => FieldnoteContent.parse({ ...valid, images: [{ ...valid.images[0], credit: { ...credit, licence } }] }), licence).not.toThrow();
    }
    for (const licence of ['CC BY-NC 4.0', 'CC BY-ND 4.0', 'CC BY-NC-SA 4.0', 'All rights reserved', 'Fair use']) {
      expect(() => FieldnoteContent.parse({ ...valid, images: [{ ...valid.images[0], credit: { ...credit, licence } }] }), licence).toThrow();
    }
  });
  it('needs https links for the source and licence', () => {
    const bad = { ...credit, source: 'http://example.org/x' };
    expect(() => FieldnoteContent.parse({ ...valid, images: [{ ...valid.images[0], credit: bad }] })).toThrow();
  });
  it('refuses a typeface identification without a verification source', () => {
    expect(() => FieldnoteContent.parse({ ...valid, typography: { name: 'Johnston' } })).toThrow(/verification/);
    const ok = FieldnoteContent.parse({ ...valid, typography: { name: 'Johnston', verification: 'https://en.wikipedia.org/wiki/Johnston_(typeface)' } });
    expect(ok.typography?.typeface).toBeNull();
  });
  it('refuses a year or a designer without a source', () => {
    expect(() => FieldnoteContent.parse({ ...valid, year: { value: 1998 } })).toThrow();
    expect(() => FieldnoteContent.parse({ ...valid, designer: { name: 'Someone' } })).toThrow();
    expect(FieldnoteContent.parse({ ...valid, year: { value: 1998, source: 'https://example.org/y' } }).year?.value).toBe(1998);
  });
  it('refuses an observation fact claim only when sources are malformed, and allows opinion without sources', () => {
    expect(FieldnoteContent.parse(valid).observation[0].sources).toEqual([]);
    expect(() => FieldnoteContent.parse({ ...valid, observation: [{ text: 'x', sources: ['ftp://x'] }] })).toThrow();
  });
  it('limits focus points to 0 to 100 percent', () => {
    expect(() => FieldnoteContent.parse({ ...valid, images: [{ ...valid.images[0], focus: { x: 120, y: 50 } }] })).toThrow();
  });
});

describe('FieldnoteContent issue', () => {
  it('needs a YYYY-MM issue month', () => {
    for (const issue of ['2026-13', '2026-1', 'December', undefined]) {
      expect(() => FieldnoteContent.parse({ ...valid, issue }), String(issue)).toThrow();
    }
  });
  it('refuses the slug archive, which is the archive page', () => {
    expect(() => FieldnoteContent.parse({ ...valid, slug: 'archive' })).toThrow(/archive/);
  });
});

describe('loadFieldnotes', () => {
  it('loads yaml files in number order and names the file on an error', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'fn-'));
    const y = (slug: string, n: number) => JSON.stringify({ ...valid, slug, number: n });
    writeFileSync(path.join(dir, 'b.yaml'), y('b', 2)); writeFileSync(path.join(dir, 'a.yaml'), y('a', 1));
    expect(loadFieldnotes(dir).map(f => f.slug)).toEqual(['a', 'b']);
    writeFileSync(path.join(dir, 'c.yaml'), JSON.stringify({ ...valid, slug: 'c', number: 3, category: 'nope' }));
    expect(() => loadFieldnotes(dir)).toThrow(/c\.yaml/);
  });
  it('returns an empty list when there are none', () => {
    expect(loadFieldnotes(mkdtempSync(path.join(tmpdir(), 'fn-')))).toEqual([]);
  });
});
