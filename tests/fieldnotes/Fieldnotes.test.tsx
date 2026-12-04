// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, within, fireEvent } from '@testing-library/react';
import { Landing } from '@/fieldnotes/Landing';
import { Entry } from '@/fieldnotes/Entry';
import { FieldImage } from '@/fieldnotes/FieldImage';
import { image, summary, view } from '../fixtures/fieldnoteViews';

afterEach(cleanup);
describe('Landing', () => {
  it('introduces Fieldnotes and leads with the featured photograph, captioned like a photo caption', () => {
    render(<Landing featured={summary(1, { featured: true, where: 'Paris, France' })} items={[summary(2), summary(3)]} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Fieldnotes' })).toBeInTheDocument();
    const featured = screen.getByRole('region', { name: 'Featured fieldnote' });
    expect(within(featured).getByText('FN 001 / Signage & Wayfinding')).toBeInTheDocument();
    expect(within(featured).getByText('Paris, France')).toBeInTheDocument();
    expect(within(featured).getByRole('heading', { level: 2, name: 'Sign 1' })).toBeInTheDocument();
    expect(within(featured).getByRole('link', { name: /View fieldnote/ })).toHaveAttribute('href', '/fieldnotes/s1');
    expect(within(featured).getByText(/Image: Jane Doe/)).toBeInTheDocument();
  });
  it('shows every other fieldnote in one flowing archive, with no filters or issue labels', () => {
    render(<Landing featured={summary(1)} items={[summary(2), summary(3)]} />);
    expect(within(screen.getByRole('list', { name: 'All fieldnotes' })).getAllByRole('link')).toHaveLength(2);
    expect(screen.queryByText(/Issue/)).toBeNull();
    expect(screen.queryAllByRole('link').filter(a => (a.getAttribute('href') ?? '').includes('?'))).toEqual([]);
  });
  it('says so when there are no fieldnotes', () => {
    render(<Landing featured={null} items={[]} />);
    expect(screen.getByText('No fieldnotes yet.')).toBeInTheDocument();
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
  it('opens each photograph at full size, with its credit, and closes with Esc', async () => {
    const { default: userEvent } = await import('@testing-library/user-event');
    render(<Entry view={view()} />);
    await userEvent.click(screen.getAllByRole('button', { name: /Enlarge image/ })[0]);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('img', { name: 'Sign 3' })).toBeInTheDocument();
    expect(within(dialog).getByText(/Image: Jane Doe/)).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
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
    expect(screen.getByRole('link', { name: /Try it in the Playground/ })).toHaveAttribute('href', '/playground?f=fraunces');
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
