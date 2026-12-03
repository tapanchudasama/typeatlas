// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, within, fireEvent } from '@testing-library/react';
import { Landing } from '@/fieldnotes/Landing';
import { Entry } from '@/fieldnotes/Entry';
import { FieldImage } from '@/fieldnotes/FieldImage';
import { counts, image, summary, view } from '../fixtures/fieldnoteViews';

afterEach(cleanup);
const data = (over = {}) => ({
  featured: summary(9, { featured: true }), items: [summary(1), summary(2), summary(3)], counts: counts({ 'signage-wayfinding': 4 }),
  total: 4, page: 1, pages: 1, category: null as null | string, ...over,
}) as Parameters<typeof Landing>[0]['data'];

describe('Landing', () => {
  it('introduces Fieldnotes and shows the featured entry with its credit', () => {
    render(<Landing data={data()} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Fieldnotes' })).toBeInTheDocument();
    expect(screen.getByText('Typography, observed in the world.')).toBeInTheDocument();
    const featured = screen.getByRole('region', { name: 'Featured fieldnote' });
    expect(within(featured).getByRole('link', { name: /View fieldnote/ })).toHaveAttribute('href', '/fieldnotes/s9');
    expect(within(featured).getByText(/Image: Jane Doe/)).toBeInTheDocument();
  });
  it('links the six categories with counts and marks the current one', () => {
    render(<Landing data={data({ category: 'signage-wayfinding' })} />);
    const nav = screen.getByRole('navigation', { name: 'Categories' });
    expect(within(nav).getAllByRole('link')).toHaveLength(7);
    expect(within(nav).getByRole('link', { name: /Signage & Wayfinding/ })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).getByRole('link', { name: /Digital Interfaces/ })).toHaveAttribute('href', '/fieldnotes?category=digital-interfaces');
    expect(within(nav).getByRole('link', { name: /^All/ })).toHaveAttribute('href', '/fieldnotes');
  });
  it('shows each archive entry with number, category, place and title, linked to its page', () => {
    render(<Landing data={data()} />);
    const archive = screen.getByRole('list', { name: 'Archive' });
    const first = within(archive).getAllByRole('link')[0];
    expect(first).toHaveAttribute('href', '/fieldnotes/s1');
    expect(first).toHaveTextContent('FN 001');
    expect(first).toHaveTextContent('Signage & Wayfinding');
    expect(first).toHaveTextContent('London');
    expect(first).toHaveTextContent('Sign 1');
  });
  it('says so, and offers other categories, when a category is empty', () => {
    render(<Landing data={data({ featured: null, items: [], total: 0, category: 'digital-interfaces' })} />);
    expect(screen.getByText('Nothing filed under Digital Interfaces yet.')).toBeInTheDocument();
    const empty = screen.getByRole('region', { name: 'No fieldnotes here' });
    expect(within(empty).getByRole('link', { name: 'Signage & Wayfinding' })).toBeInTheDocument();
    expect(within(empty).queryByRole('link', { name: 'Digital Interfaces' })).toBeNull();
  });
  it('says so when there are no fieldnotes at all', () => {
    render(<Landing data={data({ featured: null, items: [], total: 0, counts: counts() })} />);
    expect(screen.getByText('No fieldnotes yet.')).toBeInTheDocument();
  });
  it('pages with a plain link that keeps the category', () => {
    render(<Landing data={data({ pages: 3, page: 1, category: 'signage-wayfinding' })} />);
    expect(screen.getByRole('link', { name: /More fieldnotes/ })).toHaveAttribute('href', '/fieldnotes?category=signage-wayfinding&page=2');
    cleanup();
    render(<Landing data={data({ pages: 3, page: 3 })} />);
    expect(screen.queryByRole('link', { name: /More fieldnotes/ })).toBeNull();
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
