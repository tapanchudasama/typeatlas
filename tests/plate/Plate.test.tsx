// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, within } from '@testing-library/react';
import { Plate } from '@/plate/Plate';
import { defaultState } from '@/tester/urlState';
import { plateView } from '../fixtures/plateView';
import { summary } from '../fixtures/fieldnoteViews';

afterEach(cleanup);
const show = (over = {}) => { const v = plateView(over); render(<Plate view={v} tester={defaultState(v.measured.axes)} />); };

describe('Plate', () => {
  it('shows Source needed for every unverified credit', () => {
    show();
    expect(screen.getAllByText('Source needed').length).toBeGreaterThanOrEqual(3);
  });
  it('says history is unwritten rather than inventing it', () => {
    show();
    expect(screen.getByText(/History not yet written/)).toBeInTheDocument();
  });
  it('shows the story text without reference markers or a source list', () => {
    show({ story: [{ text: 'A sourced claim.', sources: ['https://example.org/a'] }] });
    expect(screen.getByText('A sourced claim.')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: '[1]' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'https://example.org/a' })).toBeNull();
  });
  it('marks unreviewed tags as Awaiting review', () => {
    show();
    expect(screen.getAllByText('Awaiting review').length).toBeGreaterThanOrEqual(6);
  });
  it('lists measured axes from the font file', () => {
    show();
    expect(screen.getByRole('row', { name: /Variable axes/ })).toHaveTextContent('wght 100–900');
  });
  it('has honest empty states for Usage, Similar and Pairings', () => {
    show();
    expect(screen.getByText('No verified Usage yet.')).toBeInTheDocument();
    expect(screen.getByText(/Similar typefaces appear once/)).toBeInTheDocument();
    expect(screen.getByText(/No pairings from The Pairing Desk yet/)).toBeInTheDocument();
  });
  it('shows the fieldnotes that verifiably use the typeface as its Usage, with credit and a link', () => {
    show({ usage: [summary(7, { title: 'Station sign' })] });
    const usage = screen.getByRole('region', { name: 'Usage' });
    expect(within(usage).getByRole('link', { name: /Station sign/ })).toHaveAttribute('href', '/fieldnotes/s7');
    expect(within(usage).getByText(/FN 007/)).toBeInTheDocument();
    expect(within(usage).getByText(/Image: Jane Doe/)).toBeInTheDocument();
    expect(screen.queryByText('No verified Usage yet.')).toBeNull();
  });
  it('opens the typeface in the Playground', () => {
    show();
    expect(screen.getByRole('link', { name: /Open in Playground/ })).toHaveAttribute('href', '/playground?f=fraunces');
  });
  it('links out to get the font safely', () => {
    show();
    const a = screen.getByRole('link', { name: /Source on GitHub/ });
    expect(a).toHaveAttribute('href', 'https://github.com/google/fonts/tree/main/ofl/fraunces');
    expect(a.getAttribute('rel')).toContain('noopener');
  });
  it('renders the tester and the glyph inspector', () => {
    show();
    expect(screen.getByRole('textbox', { name: /Sample text/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Inspect g' })).toBeInTheDocument();
  });
  it('lists credit sources once, not after every name', () => {
    const A = 'https://example.org/a', B = 'https://example.org/b';
    show({ credits: {
      designers: [{ name: 'One', role: 'Design', sources: [A] }, { name: 'Two', role: 'Design', sources: [A] }],
      foundry: { name: 'Foundry', sources: [A, B] }, released: null,
    } });
    expect(screen.queryAllByRole('link', { name: 'source' })).toHaveLength(0);
    const row = screen.getByText('Sources').nextElementSibling as HTMLElement;
    expect([...row.querySelectorAll('a')].map(a => a.getAttribute('href'))).toEqual([A, B]);
  });
  it('never shows the word "Plate" to visitors; the number reads "No. 014"', () => {
    show();
    const body = document.body.cloneNode(true) as HTMLElement;
    body.querySelectorAll('style').forEach(n => n.remove()); // CSS names are not visible text
    expect(body.textContent).not.toMatch(/\bplates?\b/i);
    expect(body.textContent).toContain('No. 014');
  });
  it('specimen captions list settings only; the page already names the typeface', () => {
    show();
    const captions = [...document.querySelectorAll('#specimen [class*="caption"]')].map(p => p.textContent ?? '');
    expect(captions.length).toBeGreaterThan(0);
    captions.forEach(c => { expect(c).not.toMatch(/fraunces/i); expect(c).toMatch(/wght \d+/); });
  });
});
