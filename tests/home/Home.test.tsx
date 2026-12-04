// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, within } from '@testing-library/react';
import { Home } from '@/home/Home';
import { buildFacets, type Card } from '@/home/index';
import type { HomeView } from '@/home/getHome';

afterEach(cleanup);
const tags = (t: Partial<Card['tags']> = {}) => ({ class: null, aStorey: null, gStorey: null, terminals: null, apertures: null, contrast: null, ...t });
const ALL: Card[] = [
  { slug: 'fraunces', name: 'Fraunces', licence: 'SIL Open Font License 1.1', plateNumber: 14, fontUrl: '/fonts/f.ttf', wght: [100, 900], tags: tags({ class: 'old-style' }), isMonospace: false, axes: ['wght', 'opsz'], designers: ['Phaedra Charles'], foundry: 'Undercase Type', roles: ['display'], collections: ['serifs'], pairsWith: [{ slug: 'bitter', name: 'Bitter' }] },
  { slug: 'jetbrains-mono', name: 'JetBrains Mono', licence: 'SIL Open Font License 1.1', plateNumber: 16, fontUrl: '/fonts/j.ttf', wght: [100, 800], tags: tags({ class: 'monospace' }), isMonospace: true, axes: ['wght'], designers: [], foundry: 'JetBrains', roles: ['code'], collections: [], pairsWith: [] },
];
const view = (o: Partial<HomeView> = {}): HomeView => ({ all: ALL, cards: ALL, facets: buildFacets(ALL, {}), filters: {}, collections: [{ slug: 'serifs', title: 'Serifs', description: 'By our tags.', members: [{ slug: 'fraunces', name: 'Fraunces' }, { slug: 'bitter', name: 'Bitter' }] }], ...o });

describe('Home', () => {
  it('opens on Explore: the page heading, the Index and the A–Z, with no Letter of the Week', () => {
    render(<Home view={view()} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Explore' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'A–Z' })).toBeInTheDocument();
    expect(screen.queryByText(/Letter of the Week/)).toBeNull();
  });
  it('lists results as links to typeface pages, numbered', () => {
    render(<Home view={view()} />);
    const results = screen.getByRole('list', { name: 'Typefaces' });
    expect(within(results).getAllByRole('listitem')).toHaveLength(2);
    expect(within(results).getByRole('link', { name: /JetBrains Mono/ })).toHaveAttribute('href', '/typefaces/jetbrains-mono');
    expect(within(results).getByText('No. 016')).toBeInTheDocument();
  });
  it('facet options are links; the active one is marked and counts are shown', () => {
    const f = { class: 'monospace', mono: true };
    render(<Home view={view({ cards: [ALL[1]], filters: f, facets: buildFacets(ALL, f) })} />);
    const active = screen.getByRole('link', { name: /monospace/i, current: true });
    expect(active).toHaveAttribute('href', '/?mono=1');          // toggling it off keeps the other filter
    const oldStyle = screen.getByRole('link', { name: /old-style/ });
    expect(oldStyle).toHaveAttribute('href', '/?class=old-style&mono=1');
    expect(oldStyle).toHaveTextContent('0');                     // old-style AND monospace-font: none
  });
  it('says so, with a way out, when nothing matches', () => {
    const f = { class: 'monospace', mono: true };
    render(<Home view={view({ cards: [], filters: { class: 'old-style', mono: true }, facets: buildFacets(ALL, f) })} />);
    expect(screen.getByText(/No typefaces match/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Clear filters/ })).toHaveAttribute('href', '/');
  });
  it('lists every typeface in the Atlas A–Z, whatever the filters', () => {
    render(<Home view={view({ cards: [ALL[1]], filters: { class: 'monospace' } })} />);
    const atlas = screen.getByRole('region', { name: 'A–Z' });
    expect(within(atlas).getAllByRole('link').map(a => a.textContent)).toEqual(expect.arrayContaining(['Fraunces', 'JetBrains Mono']));
  });
  it('invents no sections: no Stories, no Type in the Wild', () => {
    render(<Home view={view()} />);
    expect(screen.queryByText(/Type in the Wild/)).toBeNull();
    expect(screen.queryByText(/Stories/)).toBeNull();
  });
  it('shows weights and licence on each result row', () => {
    render(<Home view={view()} />);
    const row = within(screen.getByRole('list', { name: 'Typefaces' }));
    expect(row.getAllByText(/Weights/)).toHaveLength(2);
    expect(row.getAllByText('SIL Open Font License 1.1')).toHaveLength(2);
    expect(row.getByText('100–800')).toBeInTheDocument();
  });
  it('has a working search form that keeps the other filters', () => {
    render(<Home view={view({ filters: { class: 'old-style', q: 'frau' } })} />);
    const form = screen.getByRole('search');
    expect(form).toHaveAttribute('action', '/');
    expect(within(form).getByRole('searchbox', { name: /Search/ })).toHaveValue('frau');
    expect(form.querySelector('input[type=hidden][name=class]')).toHaveAttribute('value', 'old-style');
    expect(form.querySelector('input[type=hidden][name=q]')).toBeNull();
  });
  it('shows collections inside Explore, each linking to its typefaces in the Index', () => {
    render(<Home view={view()} />);
    const section = within(screen.getByRole('region', { name: 'Collections' }));
    expect(section.getByRole('heading', { name: 'Serifs' })).toBeInTheDocument();
    expect(section.getByRole('link', { name: /Show the 2 typefaces/ })).toHaveAttribute('href', '/?collection=serifs');
    expect(section.getByRole('link', { name: 'Bitter' })).toHaveAttribute('href', '/typefaces/bitter');
  });
  it('names the active collection above the results, with a way to clear it', () => {
    render(<Home view={view({ filters: { collection: 'serifs' } })} />);
    expect(screen.getByText(/Collection: Serifs/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Clear collection' })).toHaveAttribute('href', '/');
  });
  it('shows what each typeface pairs with on its row', () => {
    render(<Home view={view()} />);
    const rows = within(screen.getByRole('list', { name: 'Typefaces' }));
    expect(rows.getByText(/Pairs with/)).toHaveTextContent('Pairs with Bitter');
  });
  it('tucks designer and foundry filters away until used, and drops facets that tell you nothing', () => {
    render(<Home view={view()} />);
    const more = screen.getByText('Designer and foundry').closest('details')!;
    expect(more).not.toHaveAttribute('open');
    expect(within(more).getByText('Undercase Type')).toBeInTheDocument();
    expect(screen.queryByText('Variable')).toBeNull();            // every typeface in the fixture is variable
  });
});
