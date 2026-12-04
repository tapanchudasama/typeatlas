// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, within, fireEvent } from '@testing-library/react';
import { Landing } from '@/fieldnotes/Landing';
import { Archive } from '@/fieldnotes/Archive';
import { Entry } from '@/fieldnotes/Entry';
import { FieldImage } from '@/fieldnotes/FieldImage';
import { image, summary, view } from '../fixtures/fieldnoteViews';

afterEach(cleanup);
const current = (over = {}) => ({
  issue: { number: 2, month: '2027-01', label: 'January 2027', count: 4 },
  featured: summary(9, { featured: true }), items: [summary(1), summary(2), summary(3)], ...over,
});

describe('Landing', () => {
  it('introduces Fieldnotes and shows the featured entry of the issue with its credit', () => {
    render(<Landing current={current()} hasArchive />);
    expect(screen.getByRole('heading', { level: 1, name: 'Fieldnotes' })).toBeInTheDocument();
    expect(screen.getByText('Typography, observed in the world.')).toBeInTheDocument();
    const featured = screen.getByRole('region', { name: 'Featured fieldnote' });
    expect(within(featured).getByRole('link', { name: /View fieldnote/ })).toHaveAttribute('href', '/fieldnotes/s9');
    expect(within(featured).getByText(/Image: Jane Doe/)).toBeInTheDocument();
  });
  it('names the issue in one plain line and has no filters', () => {
    render(<Landing current={current()} hasArchive />);
    expect(screen.getByText('Issue 2 · January 2027')).toBeInTheDocument();
    expect(screen.queryByText(/fieldnotes$/)).toBeNull();
    expect(screen.queryByRole('navigation', { name: 'Categories' })).toBeNull();
    expect(screen.queryAllByRole('link').filter(a => (a.getAttribute('href') ?? '').includes('category='))).toEqual([]);
  });
  it('shows every other entry of the issue in one flowing list, with no paging', () => {
    render(<Landing current={current()} hasArchive />);
    const list = screen.getByRole('list', { name: 'January 2027' });
    const first = within(list).getAllByRole('link')[0];
    expect(within(list).getAllByRole('link')).toHaveLength(3);
    expect(first).toHaveAttribute('href', '/fieldnotes/s1');
    expect(first).toHaveTextContent('FN 001');
    expect(first).toHaveTextContent('Signage & Wayfinding');
    expect(first).toHaveTextContent('London');
    expect(screen.queryByRole('link', { name: /More fieldnotes/ })).toBeNull();
  });
  it('links to the archive when there are past issues, and says nothing when there are none', () => {
    render(<Landing current={current()} hasArchive />);
    expect(screen.getByRole('link', { name: /Archive: past issues/ })).toHaveAttribute('href', '/fieldnotes/archive');
    cleanup();
    render(<Landing current={current()} hasArchive={false} />);
    expect(screen.queryByRole('link', { name: /Archive/ })).toBeNull();
    expect(screen.queryByText(/moves to the archive/)).toBeNull();
  });
  it('says so when no issue has come out yet', () => {
    render(<Landing current={null} hasArchive={false} />);
    expect(screen.getByText('The first issue is on its way.')).toBeInTheDocument();
  });
});

describe('Archive', () => {
  const issue = (number: number, month: string, label: string, n: number[]) => ({ number, month, label, count: n.length, entries: n.map(i => summary(i)) });
  it('lists each past issue under its own heading, newest first, with a linkable anchor', () => {
    render(<Archive issues={[issue(2, '2027-01', 'January 2027', [5, 4]), issue(1, '2026-12', 'December 2026', [2, 1])]} />);
    const heads = screen.getAllByRole('heading', { level: 2 }).map(h => h.textContent);
    expect(heads).toEqual(['Issue 2 · January 2027', 'Issue 1 · December 2026']);
    expect(document.getElementById('issue-1')).not.toBeNull();
    expect(within(screen.getByRole('list', { name: 'December 2026' })).getAllByRole('link').map(a => a.getAttribute('href'))).toEqual(['/fieldnotes/s2', '/fieldnotes/s1']);
  });
  it('has a quiet empty state', () => {
    render(<Archive issues={[]} />);
    expect(screen.getByText(/No past issues yet/)).toBeInTheDocument();
  });
});

describe('FieldImage', () => {
  it('shows the photograph with its alt text', () => {
    render(<FieldImage image={image(1)} title="Sign 1" sizes="100vw" />);
    expect(screen.getByRole('img', { name: 'Sign 1' })).toBeInTheDocument();
  });
  it('falls back to a labelled block when the image fails to load', () => {
    render(<FieldImage image={image(1)} title="Sign 1" sizes="100vw" />);
    fireEvent.error(screen.getByRole('img'));
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('Image unavailable')).toBeInTheDocument();
    expect(screen.getByText('Sign 1')).toBeInTheDocument();
  });
});

describe('Entry', () => {
  it('shows the photo, its credit, the title and the observation', () => {
    render(<Entry view={view()} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Sign 3' })).toBeInTheDocument();
    expect(screen.getByText('Para one.')).toBeInTheDocument();
    expect(screen.getAllByText(/Image: Jane Doe/).length).toBe(2);              // one under each photograph
    const licence = screen.getAllByRole('link', { name: 'CC BY-SA 4.0' })[0];
    expect(licence).toHaveAttribute('href', 'https://creativecommons.org/licenses/by-sa/4.0/');
    expect(screen.getAllByRole('link', { name: /Wikimedia Commons/ })[0].getAttribute('rel')).toContain('noopener');
  });
  it('places the entry in its issue: the current one links to Fieldnotes, a past one to its place in the archive', () => {
    render(<Entry view={view()} />);
    expect(screen.getByRole('link', { name: 'Issue 1 · December 2026' })).toHaveAttribute('href', '/fieldnotes');
    cleanup();
    render(<Entry view={view({ issue: { number: 1, month: '2026-12', label: 'December 2026', current: false } })} />);
    expect(screen.getByRole('link', { name: 'Issue 1 · December 2026' })).toHaveAttribute('href', '/fieldnotes/archive#issue-1');
    expect(screen.getByRole('list', { name: 'Details' })).toHaveTextContent('Issue 1 · December 2026');
  });
  it('lists only the metadata we know', () => {
    render(<Entry view={view()} />);
    const meta = screen.getByRole('list', { name: 'Details' });
    expect(meta).toHaveTextContent('Platform sign');
    expect(meta).toHaveTextContent('Victoria station, London');
    expect(meta).not.toHaveTextContent('Year');
    expect(meta).not.toHaveTextContent('Designer');
    cleanup();
    render(<Entry view={view({ year: { value: 1998, source: 'https://example.org/y' }, designer: { name: 'Someone', source: 'https://example.org/d' } })} />);
    expect(screen.getByRole('list', { name: 'Details' })).toHaveTextContent('1998');
    expect(screen.getByRole('list', { name: 'Details' })).toHaveTextContent('Someone');
  });
  it('names no typeface when none is verified', () => {
    render(<Entry view={view()} />);
    expect(screen.getByText(/Typeface not identified/)).toBeInTheDocument();
  });
  it('links a catalogue typeface to its page and tester, with a source for the identification', () => {
    const v = view({
      typography: { name: 'Fraunces', typeface: 'fraunces', foundry: null, classification: 'old-style', verification: 'https://example.org/v' },
      catalogue: { slug: 'fraunces', name: 'Fraunces', fontUrl: '/fonts/f.ttf', wght: { min: 100, max: 900 } },
      similar: [{ slug: 'bitter', name: 'Bitter', shared: ['class'] }],
    });
    render(<Entry view={v} />);
    expect(screen.queryByText(/Typeface not identified/)).toBeNull();
    expect(screen.getByRole('link', { name: /Open typeface/ })).toHaveAttribute('href', '/typefaces/fraunces');
    expect(screen.getByRole('link', { name: /Test it/ })).toHaveAttribute('href', '/typefaces/fraunces#test');
    expect(screen.getByRole('link', { name: 'Bitter' })).toHaveAttribute('href', '/typefaces/bitter');
    expect(screen.getByRole('link', { name: /Verified/ })).toHaveAttribute('href', 'https://example.org/v');
  });
  it('names an identified typeface outside the catalogue without inventing a link', () => {
    render(<Entry view={view({ typography: { name: 'Johnston', typeface: null, foundry: null, classification: null, verification: 'https://example.org/v' } })} />);
    expect(screen.getByText('Johnston')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Open typeface/ })).toBeNull();
    expect(screen.getByText(/not in the Typeatlas catalogue/i)).toBeInTheDocument();
  });
  it('shows the sources of an observation and related fieldnotes', () => {
    render(<Entry view={view()} />);
    expect(screen.getByRole('link', { name: /example\.org/ })).toHaveAttribute('href', 'https://example.org/s');
    const related = screen.getByRole('region', { name: 'Related fieldnotes' });
    expect(within(related).getAllByRole('link')).toHaveLength(2);
  });
  it('omits the related block when there is nothing related', () => {
    render(<Entry view={view({ related: [] })} />);
    expect(screen.queryByRole('region', { name: 'Related fieldnotes' })).toBeNull();
  });
});
