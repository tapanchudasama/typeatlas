import { describe, it, expect } from 'vitest';
import { contrast, FIELD, PAPER } from '@/plate/contrast';

describe('field colours', () => {
  it('computes WCAG contrast', () => {
    expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21, 1);
  });
  it.each(Object.entries(FIELD))('%s with paper text passes AA for small text', (_, hex) => {
    expect(contrast(hex, PAPER)).toBeGreaterThanOrEqual(4.5);
  });
});
