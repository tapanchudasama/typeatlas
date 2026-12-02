'use client';
import { useState } from 'react';
import css from './home.module.css';

/** An editable line in the Letter's typeface, set at its default instance (same as the glyph above). */
export function TryLine({ name, variationSettings }: { name: string; variationSettings: string }) {
  const [text, setText] = useState('Sphinx of black quartz, judge my vow');
  return (
    <input className={css.tryLine} aria-label={`Try ${name}: type your own text`} value={text} maxLength={120}
      onChange={e => setText(e.target.value)} spellCheck={false}
      style={{ fontFamily: 'letter-face', fontVariationSettings: variationSettings, fontOpticalSizing: 'none' }} />
  );
}
