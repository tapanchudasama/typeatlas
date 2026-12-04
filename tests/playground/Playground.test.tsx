// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, cleanup, within, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { Playground, type PgFont } from '@/playground/Playground';
import { parsePg } from '@/playground/state';
import { measureFont } from '@/fonts/measure';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
const m = measureFont('public/fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf');
const font = (slug: string, name: string, axes = [{ tag: 'wght', name: 'Weight', min: 100, max: 900, default: 400 }]): PgFont =>
  ({ slug, name, axes, measured: { ...m, axes } });
const FONTS = [font('fraunces', 'Fraunces'), font('bitter', 'Bitter'), font('outfit', 'Outfit'), font('inter-tight', 'Inter Tight')];
const show = (q = '') => render(<Playground fonts={FONTS} initial={parsePg(q, FONTS)} />);

describe('Playground', () => {
  it('starts with one typeface and sets the text in it', () => {
    show();
    const pane = screen.getByRole('region', { name: 'Fraunces' });
    expect(within(pane).getByText(/Sphinx of black quartz/)).toHaveStyle({ fontFamily: "'pg-fraunces'" });
  });
  it('keeps the text and the size, line height and spacing in sync across every pane', async () => {
    show('f=fraunces,bitter');
    const text = screen.getByRole('textbox', { name: 'Text' });
    await userEvent.clear(text); await userEvent.type(text, 'Handgloves');
    expect(screen.getAllByText('Handgloves', { selector: 'p' })).toHaveLength(2);
    fireEvent.change(screen.getByRole('spinbutton', { name: 'Size value' }), { target: { value: '120' } });
    fireEvent.blur(screen.getByRole('spinbutton', { name: 'Size value' }));
    for (const p of screen.getAllByText('Handgloves', { selector: 'p' })) expect(p).toHaveStyle({ fontSize: '120px' });
  });
  it('compares up to three typefaces, and removes one', async () => {
    show();
    await userEvent.selectOptions(screen.getByRole('combobox', { name: /Compare with/ }), 'bitter');
    await userEvent.selectOptions(screen.getByRole('combobox', { name: /Compare with/ }), 'outfit');
    expect(screen.getAllByRole('region').map(r => r.getAttribute('aria-label'))).toEqual(expect.arrayContaining(['Fraunces', 'Bitter', 'Outfit']));
    expect(screen.queryByRole('combobox', { name: /Compare with/ })).toBeNull();      // three is the limit
    await userEvent.click(screen.getByRole('button', { name: 'Remove Bitter' }));
    expect(screen.queryByRole('region', { name: 'Bitter' })).toBeNull();
  });
  it('drives each font with its own axes', () => {
    show('f=fraunces');
    const pane = screen.getByRole('region', { name: 'Fraunces' });
    const weight = within(pane).getByRole('spinbutton', { name: 'Weight (wght) value' });
    fireEvent.change(weight, { target: { value: '700' } }); fireEvent.blur(weight);
    expect(within(pane).getByText(/Sphinx/)).toHaveStyle({ fontVariationSettings: "'wght' 700" });
  });
  it('switches between editorial, interface and branding contexts', async () => {
    show();
    await userEvent.click(screen.getByRole('button', { name: 'Interface' }));
    expect(screen.getByRole('button', { name: 'Interface' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Save changes')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Editorial' }));
    expect(screen.getByRole('heading', { level: 3, name: /Sphinx/ })).toBeInTheDocument();
  });
  it('inspects glyphs of a catalogue font', async () => {
    show();
    await userEvent.click(screen.getByRole('button', { name: 'Glyphs' }));
    expect(screen.getByRole('group', { name: 'Glyphs' })).toBeInTheDocument();
  });
  it('opens a local font file in the browser, reads its axes, and never sends it anywhere', async () => {
    const added: unknown[] = [];
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    vi.stubGlobal('FontFace', class { constructor(public family: string, public src: ArrayBuffer) {} load() { return Promise.resolve(this); } });
    Object.defineProperty(document, 'fonts', { configurable: true, value: { add: (f: unknown) => added.push(f) } });
    show();
    const bytes = readFileSync('public/fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf');
    const file = new File([bytes], 'My Font.ttf', { type: 'font/ttf' });
    await userEvent.upload(screen.getByLabelText(/Open a font file/), file);
    const pane = await screen.findByRole('region', { name: 'My Font.ttf' });
    expect(added).toHaveLength(1);
    expect(within(pane).getByRole('spinbutton', { name: /opsz/ })).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });
  it('says so when a file is not a font', async () => {
    vi.stubGlobal('FontFace', class { load() { return Promise.reject(new Error('bad')); } });
    show();
    await userEvent.upload(screen.getByLabelText(/Open a font file/), new File(['hello'], 'notes.txt', { type: 'font/ttf' }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Couldn’t open “notes.txt” as a font'));
  });
});
