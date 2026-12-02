'use client';
import { useId, useState } from 'react';
import { clamp } from './urlState';
import css from './tester.module.css';

type Props = { label: string; hint?: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void };

export function NumberSlider({ label, hint, value, min, max, step = 1, onChange }: Props) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null); // null = not editing, show value
  const commit = () => {
    if (draft === null) return;
    const v = Number(draft);
    const next = draft.trim() === '' || !Number.isFinite(v) ? value : clamp(v, [min, max]);
    setDraft(null); onChange(next);
  };
  return (
    <div className={css.ctl}>
      <label htmlFor={id}>{label} {hint && <span>{hint}</span>}</label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))} />
      <input type="number" aria-label={`${label} value`} min={min} max={max} step={step} value={draft ?? String(value)}
        onChange={e => setDraft(e.target.value)} onBlur={commit} onKeyDown={e => e.key === 'Enter' && commit()} />
    </div>
  );
}
