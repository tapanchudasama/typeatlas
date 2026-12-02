import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { LetterContent, loadLetters } from '@/content/letter';

const valid = {
  slug: '2026-12-01-ear-of-the-g', week: '2026-12-01', typeface: 'fraunces', glyph: 'g', title: 'The ear of the g',
  notes: [{ term: 'Ear', text: 'The very short stroke at the top of a two-storey g.', sources: ['https://en.wikipedia.org/wiki/Typeface_anatomy'] }],
};

describe('LetterContent', () => {
  it('accepts a sourced letter', () => expect(LetterContent.parse(valid).glyph).toBe('g'));
  it('rejects a note without a source', () => {
    expect(() => LetterContent.parse({ ...valid, notes: [{ ...valid.notes[0], sources: [] }] })).toThrow();
  });
  it('rejects more than one character as the glyph', () => {
    expect(() => LetterContent.parse({ ...valid, glyph: 'gg' })).toThrow();
  });
  it('rejects a malformed week', () => {
    expect(() => LetterContent.parse({ ...valid, week: 'next week' })).toThrow();
  });
});

describe('callout positions', () => {
  const note = valid.notes[0];
  it('accepts a note with a point on the glyph and a side', () => {
    const l = LetterContent.parse({ ...valid, notes: [{ ...note, at: { x: 500, y: 900 }, side: 'left' }] });
    expect(l.notes[0].at).toEqual({ x: 500, y: 900 });
    expect(l.notes[0].side).toBe('left');
  });
  it('defaults the side to right and leaves "at" optional', () => {
    const l = LetterContent.parse(valid);
    expect(l.notes[0].at).toBeUndefined();
    expect(l.notes[0].side).toBe('right');
  });
  it('rejects a half-given point', () => {
    expect(() => LetterContent.parse({ ...valid, notes: [{ ...note, at: { x: 500 } }] })).toThrow();
  });
});

describe('loadLetters', () => {
  it('loads the repo letters', () => expect(loadLetters().length).toBeGreaterThan(0));
  it('names the file when invalid', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'ta-'));
    writeFileSync(path.join(dir, 'bad.yaml'), 'slug: nope\n');
    expect(() => loadLetters(dir)).toThrow(/bad\.yaml/);
  });
});
