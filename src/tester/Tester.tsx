'use client';
import { useEffect, useState } from 'react';
import type { Axis } from '@/fonts/measure';
import { DEFAULT_ON, LIMITS, featureGroups, proofLines, serialiseState, styleFor, userFeatures, type TesterState } from './urlState';
import { NumberSlider } from './NumberSlider';
import css from './tester.module.css';

type Props = { family: string; axes: Axis[]; features: string[]; initialState: TesterState; syncUrl?: boolean };

export function Tester({ family, axes, features, initialState, syncUrl = false }: Props) {
  const [s, set] = useState(initialState);
  const patch = (p: Partial<TesterState>) => set(prev => ({ ...prev, ...p }));

  useEffect(() => {
    if (!syncUrl) return;
    // Debounced: Safari/Firefox throw after ~100 replaceState calls in 10s, and a slider drag fires many.
    const t = setTimeout(() => {
      const q = serialiseState(s, axes);
      try { window.history.replaceState(null, '', q ? `?${q}` : window.location.pathname); }
      catch { /* the URL is a convenience; never let it break the tester */ }
    }, 250);
    return () => clearTimeout(t);
  }, [s, axes, syncUrl]);

  const toggles = userFeatures(features);
  const proof = proofLines(toggles);

  const readout = [`${s.size}px`, `lh ${s.leading}`, `tr ${s.tracking}`, ...axes.map(a => `${a.tag} ${s.axes[a.tag]}`)];

  return (
    <div className={css.tester}>
      <div className={css.bar}>
        <NumberSlider label="Size" hint="px" value={s.size} min={LIMITS.size[0]} max={LIMITS.size[1]} onChange={v => patch({ size: v })} />
        <NumberSlider label="Leading" hint="×" value={s.leading} min={LIMITS.leading[0]} max={LIMITS.leading[1]} step={0.01} onChange={v => patch({ leading: v })} />
        <NumberSlider label="Tracking" hint="em/1000" value={s.tracking} min={LIMITS.tracking[0]} max={LIMITS.tracking[1]} onChange={v => patch({ tracking: v })} />
        {axes.length === 0 && <p className={css.empty}>This font has no variable axes, so there are no axis sliders.</p>}
        {axes.map(a => (
          <NumberSlider key={a.tag} label={`${a.name} (${a.tag})`} hint={`${a.min}–${a.max}`} value={s.axes[a.tag]}
            min={a.min} max={a.max} step={a.max - a.min <= 1 ? 0.01 : 1}
            onChange={v => patch({ axes: { ...s.axes, [a.tag]: v } })} />
        ))}
        {toggles.length > 0 && (
          <div className={css.featureGroups} role="group" aria-label="OpenType features">
            {featureGroups(toggles).map(g => (
              <div key={g.label} role="group" aria-label={g.label} className={css.featureGroup}>
                <span className={css.groupLabel} aria-hidden="true">{g.label}</span>
                <div className={css.pills}>
                  {g.features.map(f => {
                    const toggled = s.features.includes(f);
                    const on = DEFAULT_ON.includes(f) !== toggled;
                    return <button key={f} type="button" aria-pressed={on}
                      onClick={() => patch({ features: toggled ? s.features.filter(x => x !== f) : [...s.features, f] })}>{f}</button>;
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <p className={css.readout} aria-live="polite">{readout.join(' · ')}</p>
      <textarea className={css.sample} aria-label="Sample text" placeholder="Type something to test"
        value={s.text} maxLength={500} onChange={e => patch({ text: e.target.value })}
        style={{ fontFamily: `'${family}'`, ...styleFor(s) }} spellCheck={false} />
      {proof.length > 0 && (
        <section className={css.proof} aria-label="Feature proof">
          <p className={css.groupLabel}>Proof: test text for this font&apos;s features, with your settings</p>
          {proof.map(l => (
            <div key={l.label} className={css.proofLine}>
              <span className={css.groupLabel}>{l.label}</span>
              <div className={css.proofText} style={{ fontFamily: `'${family}'`, ...styleFor(s), fontSize: '32px' }}>{l.text}</div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
