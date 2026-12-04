// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, within } from '@testing-library/react';
import { Plate } from '@/plate/Plate';
import { defaultState } from '@/tester/urlState';
import { plateView } from '../fixtures/plateView';

afterEach(cleanup);
const anatomy = {
  glyph: 'g', title: 'The ear of the g',
  notes: [
    { term: 'Ear', text: 'The very short stroke at the top.', side: 'right' as const, at: { x: 900, y: 1200 }, sources: ['https://en.wikipedia.org/wiki/Typeface_anatomy'] },
    { term: 'Storey', text: 'Stacked counters.', side: 'left' as const, sources: ['https://en.wikipedia.org/wiki/Typeface_anatomy'] },
  ],
  metrics: { unitsPerEm: 2000, ascender: 1800, descender: -500, capHeight: 1400, xHeight: 1000, advance: 1200 },
};
const show = (over = {}) => { const v = plateView(over); return render(<Plate view={v} tester={defaultState(v.measured.axes)} />); };

describe('Anatomy on the typeface page', () => {
  it('draws the glyph with lettered callouts only for notes that have a point, and letters them in the legend', () => {
    const { container } = show({ anatomy });
    const section = within(screen.getByRole('region', { name: 'Anatomy' }));
    expect(section.getByRole('heading', { name: 'The ear of the g' })).toBeInTheDocument();
    expect([...container.querySelectorAll('svg [data-callout]')].map(n => n.getAttribute('data-callout'))).toEqual(['A']);
    expect(section.getAllByText('A')).toHaveLength(2);
    expect(section.getByText('Storey')).toBeInTheDocument();
    expect(section.getAllByRole('link', { name: /source/ })[0]).toHaveAttribute('href', 'https://en.wikipedia.org/wiki/Typeface_anatomy');
  });
  it('leaves the section out when the typeface has no anatomy notes', () => {
    show();
    expect(screen.queryByRole('region', { name: 'Anatomy' })).toBeNull();
  });
});
