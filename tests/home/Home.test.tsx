// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, within } from '@testing-library/react';
import { Home } from '@/home/Home';
import { buildFacets, type Card } from '@/home/index';
import type { HomeView } from '@/home/getHome';

afterEach(cleanup);
const tags = (t: Partial<Card['tags']> = {}) => ({ class: null, aStorey: null, gStorey: null, terminals: null, apertures: null, contrast: null, ...t });
const ALL: Card[] = [
  { slug: 'fraunces', name: 'Fraunces', licence: 'SIL Open Font License 1.1', plateNumber: 14, fontUrl: '/fonts/f.ttf', wght: [100, 900], tags: tags({ class: 'old-style' }), isMonospace: false, axes: ['wght', 'opsz'] },
  { slug: 'jetbrains-mono', name: 'JetBrains Mono', licence: 'SIL Open Font License 1.1', plateNumber: 16, fontUrl: '/fonts/j.ttf', wght: [100, 800], tags: tags({ class: 'monospace' }), isMonospace: true, axes: ['wght'] },
];
const LETTER: HomeView['letter'] = {
  title: 'The ear of the g', week: '2026-12-01', glyph: 'g',
  notes: [
    { term: 'Ear', text: 'The very short stroke at the top.', side: 'right', at: { x: 900, y: 1200 }, sources: ['https://en.wikipedia.org/wiki/Typeface_anatomy'] },
    { term: 'Storey', text: 'Stacked counters.', side: 'left', sources: ['https://en.wikipedia.org/wiki/Typeface_anatomy'] },
  ],
  typeface: { slug: 'fraunces', name: 'Fraunces', fontUrl: '/fonts/f.ttf', fieldColour: 'olive', wght: [100, 900], defaults: "'wght' 900", classTag: 'old-style', axesSummary: 'wght 100–900', licence: 'SIL Open Font License 1.1' },
  metrics: { unitsPerEm: 2000, ascender: 1800, descender: -500, capHeight: 1400, xHeight: 1000, advance: 1200 },
};
const view = (o: Partial<HomeView> = {}): HomeView => ({ all: ALL, cards: ALL, facets: buildFacets(ALL, {}), filters: {}, letter: LETTER, ...o });

describe('Home', () => {
  it('opens on the Letter of the Week with its sourced notes and a link to the typeface', () => {
    render(<Home view={view()} />);
    const hero = within(screen.getByRole('region', { name: 'Letter of the Week' }));
    expect(screen.getByRole('heading', { level: 1, name: 'The ear of the g' })).toBeInTheDocument();
    expect(hero.getByText('Ear')).toBeInTheDocument();
    expect(hero.getByRole('link', { name: /Fraunces/ })).toHaveAttribute('href', '/typefaces/fraunces');
    for (const a of hero.getAllByRole('link', { name: /source/i })) expect(a).toHaveAttribute('href', 'https://en.wikipedia.org/wiki/Typeface_anatomy');
  });
  it('omits the Letter section entirely when none is published', () => {
    render(<Home view={view({ letter: null })} />);
    expect(screen.queryByText(/Letter of the Week/)).toBeNull();
    expect(screen.getByRole('heading', { name: 'The Index' })).toBeInTheDocument();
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
    const atlas = screen.getByRole('region', { name: 'The Atlas' });
    expect(within(atlas).getAllByRole('link').map(a => a.textContent)).toEqual(expect.arrayContaining(['Fraunces', 'JetBrains Mono']));
  });
  it('invents no sections: no Stories, no Type in the Wild', () => {
    render(<Home view={view()} />);
    expect(screen.queryByText(/Type in the Wild/)).toBeNull();
    expect(screen.queryByText(/Stories/)).toBeNull();
  });
  it('hides the Letter of the Week while a filter is active, so the Index opens at the top', () => {
    const f = { class: 'monospace' };
    render(<Home view={view({ cards: [ALL[1]], filters: f, facets: buildFacets(ALL, f) })} />);
    expect(screen.queryByRole('region', { name: 'Letter of the Week' })).toBeNull();
    expect(screen.queryByRole('heading', { level: 1, name: 'The ear of the g' })).toBeNull();
    expect(screen.getByRole('heading', { level: 1, name: 'The Index' })).toBeInTheDocument();
  });
  it('shows the Letter again once filters are cleared', () => {
    render(<Home view={view()} />);
    expect(screen.getByRole('region', { name: 'Letter of the Week' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'The Index' })).toBeInTheDocument();
  });
  it('lists the typeface details beside the title', () => {
    render(<Home view={view()} />);
    const hero = within(screen.getByRole('region', { name: 'Letter of the Week' }));
    for (const [k, v] of [['Typeface', 'Fraunces'], ['Class', 'old-style'], ['Axes', 'wght 100–900'], ['Licence', 'SIL Open Font License 1.1']]) {
      expect(hero.getByText(k)).toBeInTheDocument();
      expect(hero.getByText(v)).toBeInTheDocument();
    }
  });
  it('draws lettered callouts only for notes that have a point, and letters them in the legend', () => {
    const { container } = render(<Home view={view()} />);
    const markers = [...container.querySelectorAll('svg [data-callout]')].map(n => n.getAttribute('data-callout'));
    expect(markers).toEqual(['A']);                                   // Ear has a point, Storey does not
    const hero = within(screen.getByRole('region', { name: 'Letter of the Week' }));
    expect(hero.getAllByText('A')).toHaveLength(2);                   // on the glyph and in the legend
    expect(hero.getByText('Ear')).toBeInTheDocument();
    expect(hero.getByText('Storey')).toBeInTheDocument();
  });
  it('shows weights and licence on each result row', () => {
    render(<Home view={view()} />);
    const row = within(screen.getByRole('list', { name: 'Typefaces' }));
    expect(row.getAllByText(/Weights/)).toHaveLength(2);
    expect(row.getAllByText('SIL Open Font License 1.1')).toHaveLength(2);
    expect(row.getByText('100–800')).toBeInTheDocument();
  });
  it('has an editable line to try the letter\'s typeface', async () => {
    const { default: userEvent } = await import('@testing-library/user-event');
    render(<Home view={view()} />);
    const input = screen.getByRole('textbox', { name: /Try Fraunces/ });
    await userEvent.clear(input);
    await userEvent.type(input, 'Gag');
    expect(input).toHaveValue('Gag');
  });
});
