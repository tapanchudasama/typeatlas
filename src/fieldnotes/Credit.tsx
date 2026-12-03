import type { FnImage } from './getFieldnotes';
import css from './fieldnotes.module.css';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
const host = (u: string) => { const h = new URL(u).hostname.replace(/^www\./, ''); return h === 'commons.wikimedia.org' ? 'Wikimedia Commons' : h; };

/** Photographer, licence and source for one photograph. Every image shows this. */
export function Credit({ image, className }: { image: FnImage; className?: string }) {
  const c = image.credit;
  return (
    <p className={`${css.credit} ${className ?? ''}`}>
      Photo: {c.photographer} · {c.licenceUrl ? <a href={c.licenceUrl} {...ext}>{c.licence}</a> : c.licence} · <a href={c.source} {...ext}>Source: {host(c.source)}</a>
    </p>
  );
}
