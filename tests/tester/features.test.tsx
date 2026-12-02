// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import { Tester } from '@/tester/Tester';
import { defaultState, styleFor } from '@/tester/urlState';

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });
const AXES = [{ tag: 'wght', name: 'Weight', min: 100, max: 900, default: 400 }];
const FRAUNCES_FEATURES = ['case', 'kern', 'liga', 'rvrn', 'ss01']; // as measured from the hosted file
const setup = () => render(<Tester family="Fraunces" axes={AXES} features={FRAUNCES_FEATURES} initialState={defaultState(AXES)} syncUrl />);
const sample = () => screen.getByRole('textbox', { name: /sample/i });

describe('feature pills only offer toggles that change something', () => {
  it('hides required features such as rvrn', () => {
    setup();
    expect(screen.queryByRole('button', { name: 'rvrn' })).toBeNull();
  });
  it('shows default-on features as pressed, and turning one off emits 0', () => {
    setup();
    const kern = screen.getByRole('button', { name: 'kern' });
    expect(kern).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(kern);
    expect(kern).toHaveAttribute('aria-pressed', 'false');
    expect(sample().style.fontFeatureSettings).toMatch(/["']kern["'] 0/);
  });
  it('turns an optional feature on with 1', () => {
    expect(styleFor({ ...defaultState(AXES), features: ['ss01'] }).fontFeatureSettings).toBe("'ss01' 1");
  });
});

describe('URL writes', () => {
  it('are debounced', () => {
    vi.useFakeTimers();
    const spy = vi.spyOn(window.history, 'replaceState');
    setup();
    spy.mockClear();
    const slider = screen.getByRole('slider', { name: /Weight/ });
    for (const v of ['500', '600', '700']) fireEvent.change(slider, { target: { value: v } });
    expect(spy).not.toHaveBeenCalled();
    act(() => { vi.advanceTimersByTime(300); });
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenLastCalledWith(null, '', expect.stringContaining('ax.wght=700'));
  });
  it('survive the browser refusing replaceState', () => {
    vi.useFakeTimers();
    vi.spyOn(window.history, 'replaceState').mockImplementation(() => { throw new DOMException('too many calls', 'SecurityError'); });
    setup();
    fireEvent.change(screen.getByRole('slider', { name: /Weight/ }), { target: { value: '650' } });
    expect(() => act(() => { vi.advanceTimersByTime(300); })).not.toThrow();
    expect(sample()).toBeInTheDocument();
  });
});

describe('contextual alternates (code ligatures)', () => {
  it('offers calt as a pressed toggle, because turning it off visibly changes fonts like JetBrains Mono', () => {
    render(<Tester family="JetBrains Mono" axes={AXES} features={['calt', 'zero', 'kern']} initialState={defaultState(AXES)} syncUrl />);
    const calt = screen.getByRole('button', { name: 'calt' });
    expect(calt).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(calt);
    expect(sample().style.fontFeatureSettings).toMatch(/["']calt["'] 0/);
  });
});
