import { describe, it, expect } from 'vitest';
import { TypefaceContent } from '@/content/schema';

const valid = {
  slug: 'fraunces', name: 'Fraunces', plateNumber: 14, fieldColour: 'olive',
  fontFile: 'fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf',
  licence: { name: 'SIL Open Font License 1.1', file: 'fonts/fraunces/OFL.txt' },
  designers: [], foundry: null, released: null, story: [],
  tags: { class: null, aStorey: null, gStorey: null, terminals: null, apertures: null, contrast: null },
  specimenWords: [{ text: 'Handgloves', wght: 400 }],
  getIt: { label: 'Source on GitHub', url: 'https://github.com/google/fonts/tree/main/ofl/fraunces' },
};

describe('TypefaceContent', () => {
  it('accepts content with unknown credits left null', () => {
    expect(TypefaceContent.parse(valid).foundry).toBeNull();
  });
  it('rejects a story claim with no sources', () => {
    const bad = { ...valid, story: [{ text: 'Designed in 1900.', sources: [] }] };
    expect(() => TypefaceContent.parse(bad)).toThrow();
  });
  it('rejects a designer without a source', () => {
    const bad = { ...valid, designers: [{ name: 'Someone', role: 'Design', sources: [] }] };
    expect(() => TypefaceContent.parse(bad)).toThrow();
  });
  it('rejects a tag outside the controlled vocabulary', () => {
    const bad = { ...valid, tags: { ...valid.tags, terminals: 'spiky' } };
    expect(() => TypefaceContent.parse(bad)).toThrow();
  });
  it('rejects a non-https get-it link', () => {
    expect(() => TypefaceContent.parse({ ...valid, getIt: { label: 'x', url: 'javascript:alert(1)' } })).toThrow();
  });
  it('defaults usage and pairings to empty lists', () => {
    const p = TypefaceContent.parse(valid);
    expect(p.usage).toEqual([]);
    expect(p.pairings).toEqual([]);
  });
  it('defaults roles to none', () => {
    expect(TypefaceContent.parse(valid).roles).toEqual([]);
  });
  it('accepts a sourced role and an inferred role', () => {
    const roles = [
      { role: 'text', basis: 'sourced', sources: ['https://example.org/readme'] },
      { role: 'ui', basis: 'inferred' },
    ];
    expect(TypefaceContent.parse({ ...valid, roles }).roles.map(r => r.basis)).toEqual(['sourced', 'inferred']);
  });
  it('rejects a sourced role with no source', () => {
    expect(() => TypefaceContent.parse({ ...valid, roles: [{ role: 'text', basis: 'sourced', sources: [] }] })).toThrow();
  });
  it('rejects a role outside the vocabulary and a repeated role', () => {
    expect(() => TypefaceContent.parse({ ...valid, roles: [{ role: 'mascot', basis: 'inferred' }] })).toThrow();
    expect(() => TypefaceContent.parse({ ...valid, roles: [{ role: 'ui', basis: 'inferred' }, { role: 'ui', basis: 'inferred' }] })).toThrow();
  });
  const pairing = { with: 'bitter', kind: 'text', reason: 'contrast-of-role', basis: 'convention', sample: { heading: 'A headline', text: 'A paragraph.' } };
  it('accepts a pairing with an editor-written sample', () => {
    expect(TypefaceContent.parse({ ...valid, pairings: [pairing] }).pairings[0].with).toBe('bitter');
  });
  it('rejects a pairing with no reason, no sample, or an unknown reason', () => {
    const without = (k: string) => Object.fromEntries(Object.entries(pairing).filter(([key]) => key !== k));
    for (const bad of [without('reason'), without('sample'), { ...pairing, reason: 'looks nice' }]) {
      expect(() => TypefaceContent.parse({ ...valid, pairings: [bad] })).toThrow();
    }
  });
  it('needs a code sample for a code pairing, and only then', () => {
    const code = { ...pairing, kind: 'code', reason: 'mono-for-code' };
    expect(() => TypefaceContent.parse({ ...valid, pairings: [code] })).toThrow();
    expect(TypefaceContent.parse({ ...valid, pairings: [{ ...code, sample: { ...code.sample, code: 'x = 1' } }] }).pairings).toHaveLength(1);
    expect(() => TypefaceContent.parse({ ...valid, pairings: [{ ...pairing, sample: { ...pairing.sample, code: 'x = 1' } }] })).toThrow();
  });
  it('rejects the same partner listed twice', () => {
    expect(() => TypefaceContent.parse({ ...valid, pairings: [pairing, pairing] })).toThrow();
  });
});
