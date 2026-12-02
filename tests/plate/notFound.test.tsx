// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import NotFound from '@/app/typefaces/[slug]/not-found';

afterEach(cleanup);
describe('typeface 404', () => {
  it('speaks of a typeface, not a plate', () => {
    const { container } = render(<NotFound />);
    expect(container.textContent).not.toMatch(/\bplate\b/i);
    expect(container.textContent).toContain("This typeface isn’t in the Atlas.");
  });
});
