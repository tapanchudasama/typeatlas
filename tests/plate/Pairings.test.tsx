// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, within } from '@testing-library/react';
import { Plate } from '@/plate/Plate';
import { defaultState } from '@/tester/urlState';
import type { PairingView } from '@/plate/getPlate';
import { plateView } from '../fixtures/plateView';

afterEach(cleanup);
const face = (slug: string, name: string) => ({ slug, name, cls: 'slab', fontUrl: `/fonts/${slug}.ttf`, wght: { min: 100, max: 900 }, xHeightEm: 0.5 });
const pairing = (partner: string, total: number, over: Partial<PairingView> = {}): PairingView => ({
  kind: 'text', main: face('fraunces', 'Fraunces'), secondary: face(partner, partner.toUpperCase()),
  reason: 'contrast-of-role', basis: 'convention', sample: { heading: `Head ${partner}`, text: `Body ${partner}` },
  score: { total, max: 9, evidence: 'sourced', factors: [{ key: 'roles', label: 'Roles are evidenced', points: total, max: 4, detail: 'because' }] }, ...over,
});
const show = (pairings: PairingView[]) => { const v = plateView({ pairings }); render(<Plate view={v} tester={defaultState(v.measured.axes)} />); };

describe('Pairings on the typeface page', () => {
  it('shows the best three and tucks the rest away, in the order given', () => {
    show([pairing('a', 8), pairing('b', 7), pairing('c', 6), pairing('d', 5)]);
    const cards = screen.getAllByRole('article');
    expect(cards.map(c => within(c).getByRole('heading', { level: 4 }).textContent)).toEqual(['Head a', 'Head b', 'Head c', 'Head d']);
    expect(screen.getByText('1 more pairing')).toBeInTheDocument();
    expect(screen.getByText('1 more pairing').closest('details')).toContainElement(cards[3]);
    expect(screen.getByText('1 more pairing').closest('details')).not.toContainElement(cards[2]);
  });
  it('shows no score, evidence label or reasoning on the card', () => {
    show([pairing('a', 8)]);
    expect(screen.queryByText(/score/i)).toBeNull();
    expect(screen.queryByText(/\d+ of \d+/)).toBeNull();
    expect(screen.queryByText(/Roles (sourced|inferred|partly)/)).toBeNull();
    expect(screen.queryByText(/Why this pairing/)).toBeNull();
    expect(screen.queryByText(/contrast of role/i)).toBeNull();
  });
  it('fixes the roles: heading face first, text face second, and links only to the partner', () => {
    show([pairing('a', 8)]);
    const card = screen.getByRole('article');
    expect(within(card).getByText('Heading & display')).toBeInTheDocument();
    expect(within(card).getByText('Text')).toBeInTheDocument();
    expect(within(card).getByText('This typeface')).toBeInTheDocument();
    expect(within(card).getByRole('link', { name: /Open typeface/ })).toHaveAttribute('href', '/typefaces/a');
    expect(within(card).queryByRole('button', { name: /swap/i })).toBeNull();
  });
  it('shows a code sample in the code face for a code pairing', () => {
    show([pairing('mono', 7, { kind: 'code', sample: { heading: 'H', text: 'T', code: 'pnpm dev' } })]);
    expect(screen.getByText('pnpm dev').tagName).toBe('PRE');
    expect(screen.getByText('Code')).toBeInTheDocument();
  });
});

describe('Similar on the typeface page', () => {
  it('shows at most three, most similar first', () => {
    const similar = ['a', 'b', 'c', 'd'].map(s => ({ slug: s, name: s.toUpperCase(), shared: ['class'], fontUrl: `/fonts/${s}.ttf`, wght: { min: 100, max: 900 } }));
    const v = plateView({ similar }); render(<Plate view={v} tester={defaultState(v.measured.axes)} />);
    const links = screen.getAllByRole('link').filter(l => /^\/typefaces\/[abcd]$/.test(l.getAttribute('href') ?? ''));
    expect(links.map(l => l.getAttribute('href'))).toEqual(['/typefaces/a', '/typefaces/b', '/typefaces/c']);
  });
  it('sets each similar typeface name in its own font, side by side in one list', () => {
    const similar = ['a', 'b'].map(s => ({ slug: s, name: s.toUpperCase(), shared: ['class'], fontUrl: `/fonts/${s}.ttf`, wght: { min: 100, max: 900 } }));
    const v = plateView({ similar }); const { container } = render(<Plate view={v} tester={defaultState(v.measured.axes)} />);
    const list = screen.getByRole('list', { name: 'Similar typefaces' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
    expect(within(list).getByText('A')).toHaveStyle({ fontFamily: "'pair-a'" });
    expect(container.innerHTML).toContain("font-family:'pair-a'");
  });
});

describe('Stories on the typeface page', () => {
  it('links the stories that feature the typeface', () => {
    const v = plateView({ stories: [{ slug: 's', title: 'A story', standfirst: 'Set-up.' }] });
    render(<Plate view={v} tester={defaultState(v.measured.axes)} />);
    expect(screen.getByRole('link', { name: 'A story' })).toHaveAttribute('href', '/stories/s');
  });
  it('leaves the section out when no story features it', () => {
    const v = plateView(); render(<Plate view={v} tester={defaultState(v.measured.axes)} />);
    expect(screen.queryByRole('heading', { name: 'Stories' })).toBeNull();
  });
});
