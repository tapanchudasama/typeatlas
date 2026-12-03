// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import RootLayout from '@/app/layout';

describe('main navigation', () => {
  it('lists Explore, Fieldnotes, Playground, Collections in that order, with only Fieldnotes live', () => {
    render(RootLayout({ children: null }).props.children.props.children[0]);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect([...nav.children].map(e => e.textContent)).toEqual(['Explore', 'Fieldnotes', 'Playground', 'Collections']);
    expect(within(nav).getByRole('link', { name: 'Fieldnotes' })).toHaveAttribute('href', '/fieldnotes');
    expect(within(nav).queryByText('Stories')).toBeNull();
  });
});
