// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { GlyphInspector } from '@/glyphs/GlyphInspector';

afterEach(cleanup);
const M = {
  axes: [{ tag: 'wght', name: 'Weight', min: 100, max: 900, default: 900 }, { tag: 'opsz', name: 'Optical size', min: 9, max: 144, default: 9 }],
  unitsPerEm: 1000, ascender: 900, descender: -250, capHeight: 700, xHeight: 500,
  glyphs: [
    { char: 'A', codePoint: 0x41, name: 'A', advance: 640 },
    { char: 'g', codePoint: 0x67, name: 'g', advance: 520 },
  ],
};

describe('GlyphInspector', () => {
  it('selects g by default and shows its facts', () => {
    render(<GlyphInspector family="Fraunces" measured={M} />);
    expect(screen.getByRole('button', { name: 'Inspect g' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('U+0067')).toBeInTheDocument();
    expect(screen.getByText('520 / 1000')).toBeInTheDocument();
  });
  it('switches glyph on click', () => {
    render(<GlyphInspector family="Fraunces" measured={M} />);
    fireEvent.click(screen.getByRole('button', { name: 'Inspect A' }));
    expect(screen.getByText('U+0041')).toBeInTheDocument();
  });
  it('places metric lines from font units', () => {
    const { container } = render(<GlyphInspector family="Fraunces" measured={M} />);
    const y = (m: string) => Number(container.querySelector(`[data-metric="${m}"]`)!.getAttribute('y1'));
    expect(y('baseline') - y('x-height')).toBe(500);
    expect(y('baseline') - y('cap-height')).toBe(700);
    expect(y('descender') - y('baseline')).toBe(250);
  });
  it('says so when the font has no Latin glyphs', () => {
    render(<GlyphInspector family="X" measured={{ ...M, glyphs: [] }} />);
    expect(screen.getByText(/no latin glyphs/i)).toBeInTheDocument();
  });
  it('draws the default instance so metric lines match the measured facts', () => {
    const { container } = render(<GlyphInspector family="Fraunces" measured={M} />);
    const glyph = [...container.querySelectorAll('svg text')].find(t => t.textContent === 'g')!;
    expect(glyph.getAttribute('style')).toMatch(/font-optical-sizing:\s*none/);
  });
  it('draws every axis at its default, not the inherited weight', () => {
    const { container } = render(<GlyphInspector family="Fraunces" measured={M} />);
    const style = [...container.querySelectorAll('svg text')].find(t => t.textContent === 'g')!.getAttribute('style')!;
    expect(style).toMatch(/["']wght["'] 900/);
    expect(style).toMatch(/["']opsz["'] 9/);
    expect(style).toMatch(/font-weight:\s*900/);
  });
});
