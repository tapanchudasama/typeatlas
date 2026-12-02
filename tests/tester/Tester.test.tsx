// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act, within } from '@testing-library/react';
import { Tester } from '@/tester/Tester';
import { defaultState } from '@/tester/urlState';

const AXES = [{ tag: 'wght', name: 'Weight', min: 100, max: 900, default: 400 }];
afterEach(cleanup);
const setup = (axes = AXES, features = ['liga', 'onum']) =>
  render(<Tester family="Fraunces" axes={axes} features={features} initialState={defaultState(axes)} syncUrl />);

describe('Tester', () => {
  it('renders one slider per axis and one toggle per feature', () => {
    setup();
    expect(screen.getByRole('slider', { name: /Weight/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'onum' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'liga' })).toHaveAttribute('aria-pressed', 'true'); // on by default in browsers
    expect(screen.queryByRole('button', { name: 'ss01' })).toBeNull();
  });
  it('shows no axis sliders for a static font, and says why', () => {
    setup([], []);
    expect(screen.queryByRole('slider', { name: /Weight/ })).toBeNull();
    expect(screen.getByText(/no variable axes/i)).toBeInTheDocument();
  });
  it('applies an axis change to the sample', () => {
    setup();
    fireEvent.change(screen.getByRole('slider', { name: /Weight/ }), { target: { value: '700' } });
    expect(screen.getByRole('textbox', { name: /sample/i }).style.fontVariationSettings).toMatch(/["']wght["'] 700/);
  });
  it('clamps an out-of-range number on blur', () => {
    setup();
    const n = screen.getByRole('spinbutton', { name: /Tracking value/ });
    fireEvent.change(n, { target: { value: '9999' } });
    fireEvent.blur(n);
    expect(n).toHaveValue(400);
  });
  it('keeps an empty sample editable with a placeholder', () => {
    setup();
    const t = screen.getByRole('textbox', { name: /sample/i });
    fireEvent.change(t, { target: { value: '' } });
    expect(t).toHaveValue('');
    expect(t).toHaveAttribute('placeholder');
  });
  it('writes state to the URL', () => {
    vi.useFakeTimers();
    const spy = vi.spyOn(window.history, 'replaceState');
    setup();
    fireEvent.click(screen.getByRole('button', { name: 'onum' }));
    act(() => { vi.advanceTimersByTime(300); });
    expect(spy).toHaveBeenLastCalledWith(null, '', expect.stringContaining('ft=onum'));
    vi.useRealTimers();
  });
  it('shows settings in the readout, not a font name', () => {
    setup();
    const readout = screen.getByText(/96px/);
    expect(readout.textContent).not.toMatch(/fraunces/i);
    expect(readout.textContent).toContain('wght 400');
  });
  it('groups the feature pills under headings', () => {
    setup(AXES, ['liga', 'onum', 'smcp', 'ss01']);
    for (const name of ['Ligatures', 'Numerals', 'Capitals', 'Alternates']) {
      expect(screen.getByRole('group', { name })).toBeInTheDocument();
    }
    expect(within(screen.getByRole('group', { name: 'Numerals' })).getByRole('button', { name: 'onum' })).toBeInTheDocument();
    expect(within(screen.getByRole('group', { name: 'Alternates' })).getByRole('button', { name: 'ss01' })).toBeInTheDocument();
  });
});
