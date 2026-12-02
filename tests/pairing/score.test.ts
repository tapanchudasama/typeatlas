import { describe, it, expect } from 'vitest';
import { scorePairing, type ScoreFace } from '@/pairing/score';

const face = (over: Partial<ScoreFace>): ScoreFace => ({
  name: 'X', cls: null, xHeightEm: 0.5,
  roles: [{ role: 'heading', basis: 'sourced', sources: ['https://example.org'] }], ...over,
});
const sourced = (role: 'heading' | 'display' | 'text' | 'code' | 'ui') => ({ role, basis: 'sourced' as const, sources: ['https://example.org'] });
const inferred = (role: 'heading' | 'display' | 'text' | 'code' | 'ui') => ({ role, basis: 'inferred' as const, sources: [] });
const points = (s: ReturnType<typeof scorePairing>, key: string) => s.factors.find(f => f.key === key)!.points;

describe('scorePairing', () => {
  it('gives full structure points to a serif over a sans (or the reverse)', () => {
    const s = scorePairing(face({ cls: 'transitional' }), face({ cls: 'humanist', roles: [sourced('text')] }), 'text');
    expect(points(s, 'structure')).toBe(3);
    expect(scorePairing(face({ cls: 'grotesque' }), face({ cls: 'slab', roles: [sourced('text')] }), 'text').factors.find(f => f.key === 'structure')!.points).toBe(3);
  });
  it('gives little for two different serifs and nothing for the same class', () => {
    expect(points(scorePairing(face({ cls: 'transitional' }), face({ cls: 'slab', roles: [sourced('text')] }), 'text'), 'structure')).toBe(1);
    expect(points(scorePairing(face({ cls: 'slab' }), face({ cls: 'slab', roles: [sourced('text')] }), 'text'), 'structure')).toBe(0);
  });
  it('gives nothing, and says why, when a class is not tagged', () => {
    const s = scorePairing(face({ cls: null }), face({ cls: 'slab', roles: [sourced('text')] }), 'text');
    expect(points(s, 'structure')).toBe(0);
    expect(s.factors.find(f => f.key === 'structure')!.detail).toMatch(/not tagged/i);
  });
  it('scores the x-height gap in steps', () => {
    const at = (gap: number) => points(scorePairing(face({ xHeightEm: 0.5 }), face({ xHeightEm: 0.5 + gap, roles: [sourced('text')] }), 'text'), 'xheight');
    expect([at(0.01), at(0.04), at(0.08)]).toEqual([2, 1, 0]);
  });
  it('scores each role by how well it is evidenced', () => {
    const both = scorePairing(face({ roles: [sourced('display')] }), face({ roles: [sourced('text')] }), 'text');
    const one = scorePairing(face({ roles: [inferred('display')] }), face({ roles: [sourced('text')] }), 'text');
    const none = scorePairing(face({ roles: [inferred('heading')] }), face({ roles: [inferred('text')] }), 'text');
    expect([points(both, 'roles'), points(one, 'roles'), points(none, 'roles')]).toEqual([4, 3, 2]);
    expect([both.evidence, one.evidence, none.evidence]).toEqual(['sourced', 'partly sourced', 'inferred']);
  });
  it('uses the best of heading and display for the main face', () => {
    const s = scorePairing(face({ roles: [inferred('display'), sourced('heading')] }), face({ roles: [sourced('text')] }), 'text');
    expect(points(s, 'roles')).toBe(4);
  });
  it('scores a code pairing on the text face and the code face', () => {
    const s = scorePairing(face({ cls: 'slab', roles: [sourced('text')] }), face({ cls: 'monospace', roles: [sourced('code')] }), 'code');
    expect(points(s, 'roles')).toBe(4);
    expect(points(s, 'structure')).toBe(2);
  });
  it('totals the factors and reports the maximum', () => {
    const s = scorePairing(face({ cls: 'transitional', xHeightEm: 0.515 }), face({ cls: 'humanist', xHeightEm: 0.52, roles: [sourced('text')] }), 'text');
    expect(s.total).toBe(4 + 3 + 2);
    expect(s.max).toBe(9);
  });
});
