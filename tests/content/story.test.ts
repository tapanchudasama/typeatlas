import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { loadStories, parseStory, readingMinutes } from '@/content/story';

const front = `---
slug: a-story
title: A story
standfirst: One line that sets it up.
byline: An Editor
published: 2026-12-03
series: typeface-stories
typefaces: [fraunces]
---
`;
const body = `A sourced claim.[^a]

[^a]: A source, https://example.org/a
`;

describe('parseStory', () => {
  it('reads front matter and body', () => {
    const s = parseStory(front + body, 'a.md');
    expect(s.title).toBe('A story');
    expect(s.body).toContain('A sourced claim.[^a]');
    expect(s.typefaces).toEqual(['fraunces']);
  });
  it('needs at least one footnote', () => {
    expect(() => parseStory(front + 'No sources here.\n', 'a.md')).toThrow(/at least one source/);
  });
  it('refuses a reference with no matching footnote', () => {
    expect(() => parseStory(front + body.replace('claim.[^a]', 'claim.[^a][^b]'), 'a.md')).toThrow(/\[\^b\]/);
  });
  it('refuses a footnote that is never cited', () => {
    expect(() => parseStory(front + body + '[^c]: Unused, https://example.org/c\n', 'a.md')).toThrow(/\[\^c\]/);
  });
  it('refuses a footnote without an https link', () => {
    expect(() => parseStory(front + body.replace('https://example.org/a', 'http://example.org/a'), 'a.md')).toThrow(/https/);
  });
  it('refuses missing front matter fields and a bad date', () => {
    expect(() => parseStory(front.replace('byline: An Editor\n', '') + body, 'a.md')).toThrow(/byline/);
    expect(() => parseStory(front.replace('2026-12-03', 'Dec 3') + body, 'a.md')).toThrow(/published/);
  });
  it('refuses a file without front matter', () => {
    expect(() => parseStory(body, 'a.md')).toThrow(/front matter/);
  });
});

describe('readingMinutes', () => {
  it('counts the words of the body, not the footnotes, at about 220 a minute, at least 1', () => {
    expect(readingMinutes('word '.repeat(440) + '\n[^a]: ' + 'note '.repeat(500))).toBe(2);
    expect(readingMinutes('short')).toBe(1);
  });
});

describe('loadStories', () => {
  it('loads every .md file, newest first', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'st-'));
    writeFileSync(path.join(dir, 'a.md'), front + body);
    writeFileSync(path.join(dir, 'b.md'), front.replace('a-story', 'b-story').replace('2026-12-03', '2026-12-10') + body);
    writeFileSync(path.join(dir, 'notes.txt'), 'ignored');
    expect(loadStories(dir).map(s => s.slug)).toEqual(['b-story', 'a-story']);
  });
  it('loads the repo stories', () => {
    expect(loadStories().length).toBeGreaterThanOrEqual(1);
  });
});
