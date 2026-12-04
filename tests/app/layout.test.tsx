// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import RootLayout from '@/app/layout';

describe('main navigation', () => {
  it('lists exactly the three destinations, as working links', () => {
    render(RootLayout({ children: null }).props.children.props.children[0]);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect([...nav.children].map(e => e.textContent)).toEqual(['Explore', 'Fieldnotes', 'Playground']);
    expect(within(nav).getByRole('link', { name: 'Playground' })).toHaveAttribute('href', '/playground');
    expect(nav.querySelector('[aria-disabled]')).toBeNull();
    expect(within(nav).getByRole('link', { name: 'Explore' })).toHaveAttribute('href', '/');
    expect(within(nav).getByRole('link', { name: 'Fieldnotes' })).toHaveAttribute('href', '/fieldnotes');
    expect(within(nav).queryByText('Stories')).toBeNull();
  });
});
