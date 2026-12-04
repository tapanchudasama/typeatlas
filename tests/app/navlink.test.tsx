// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';

let path = '/';
vi.mock('next/navigation', () => ({ usePathname: () => path }));
import { NavLink } from '@/app/_nav/NavLink';

afterEach(cleanup);
describe('NavLink', () => {
  it('marks itself current on its section and every page inside it', () => {
    for (const p of ['/fieldnotes', '/fieldnotes/archive', '/fieldnotes/victoria-platform']) {
      path = p; render(<NavLink href="/fieldnotes">Fieldnotes</NavLink>);
      expect(screen.getByRole('link', { name: 'Fieldnotes' }), p).toHaveAttribute('aria-current', 'page');
      cleanup();
    }
  });
  it('is not current elsewhere, including look-alike paths', () => {
    for (const p of ['/', '/typefaces/fraunces', '/fieldnotesx']) {
      path = p; render(<NavLink href="/fieldnotes">Fieldnotes</NavLink>);
      expect(screen.getByRole('link', { name: 'Fieldnotes' }), p).not.toHaveAttribute('aria-current');
      cleanup();
    }
  });
  it('treats Explore as current on the homepage and on typeface pages only', () => {
    for (const [p, on] of [['/', true], ['/typefaces/fraunces', true], ['/fieldnotes', false]] as const) {
      path = p; render(<NavLink href="/" also={['/typefaces']}>Explore</NavLink>);
      const a = screen.getByRole('link', { name: 'Explore' });
      if (on) expect(a, p).toHaveAttribute('aria-current', 'page'); else expect(a, p).not.toHaveAttribute('aria-current');
      cleanup();
    }
  });
});
