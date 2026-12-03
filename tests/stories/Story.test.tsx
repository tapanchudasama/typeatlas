// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, within } from '@testing-library/react';
import { StoryArticle, StoryList } from '@/stories/Story';
import type { StoryView } from '@/stories/getStories';

afterEach(cleanup);
const story: StoryView = {
  slug: 's', title: 'A title', standfirst: 'The standfirst.', byline: 'An Editor', published: '2026-12-03',
  series: 'typeface-stories', typefaces: ['fraunces'], minutes: 3,
  body: '## A section\n\nA claim.[^a] Some `opsz` code.\n\n<script>alert(1)</script>\n\n[^a]: A source, https://example.org/a\n',
  featured: [{ slug: 'fraunces', name: 'Fraunces', fontUrl: '/fonts/f.ttf', wght: { min: 100, max: 900 } }],
};

describe('StoryArticle', () => {
  it('shows series, date, reading time and byline before the title, then the standfirst', () => {
    render(<StoryArticle story={story} />);
    expect(screen.getByText(/Typeface Stories/)).toHaveTextContent(/3 December 2026.*3 min read.*An Editor/);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('A title');
    expect(screen.getByText('The standfirst.')).toBeInTheDocument();
  });
  it('renders the Markdown body with its sections', () => {
    render(<StoryArticle story={story} />);
    expect(screen.getByRole('heading', { level: 2, name: 'A section' })).toBeInTheDocument();
    expect(screen.getByText('opsz').tagName).toBe('CODE');
  });
  it('numbers the footnotes and links each source safely', () => {
    render(<StoryArticle story={story} />);
    const ref = screen.getByRole('link', { name: '1' });
    expect(ref.getAttribute('href')).toMatch(/#.*fn.*a/);
    const src = screen.getByRole('link', { name: 'https://example.org/a' });
    expect(src.getAttribute('rel')).toContain('noopener');
    expect(src).toHaveAttribute('target', '_blank');
  });
  it('heads the footnotes "Sources"', () => {
    render(<StoryArticle story={story} />);
    expect(screen.getByRole('heading', { name: 'Sources' })).toBeInTheDocument();
  });
  it('does not run raw HTML from the Markdown', () => {
    const { container } = render(<StoryArticle story={story} />);
    expect(container.querySelector('script')).toBeNull();
  });
  it('shows each featured typeface in its own font, linked to its page', () => {
    render(<StoryArticle story={story} />);
    const featured = screen.getByRole('list', { name: 'Featured typefaces' });
    const link = within(featured).getByRole('link', { name: /Fraunces/ });
    expect(link).toHaveAttribute('href', '/typefaces/fraunces');
    expect(within(link).getByText('Fraunces')).toHaveStyle({ fontFamily: "'story-fraunces'" });
  });
});

describe('StoryList', () => {
  it('lists each story with its details and a link', () => {
    render(<StoryList stories={[story]} />);
    expect(screen.getByRole('link', { name: 'A title' })).toHaveAttribute('href', '/stories/s');
    expect(screen.getByText('The standfirst.')).toBeInTheDocument();
  });
  it('says so when there are no stories yet', () => {
    render(<StoryList stories={[]} />);
    expect(screen.getByText(/No stories yet/)).toBeInTheDocument();
  });
});
