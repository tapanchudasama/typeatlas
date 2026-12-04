'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FieldImage } from './FieldImage';
import type { FnImage } from './summary';
import css from './fieldnotes.module.css';

/**
 * A photograph that opens at full size for close inspection. The enlarged view shows the stored file as it is
 * (not resized or recompressed), with its credit. Esc, the Close button or a click outside closes it.
 */
export function Inspect({ image, title, sizes, priority, className, credit }: {
  image: FnImage; title: string; sizes: string; priority?: boolean; className?: string; credit: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const close = () => { setOpen(false); triggerRef.current?.focus(); };
  return (
    <>
      <button ref={triggerRef} type="button" className={css.inspectTrigger} onClick={() => setOpen(true)} aria-label={`Enlarge image: ${image.alt}`}>
        <FieldImage image={image} title={title} sizes={sizes} priority={priority} className={className} />
      </button>
      {open && (
        <div className={css.inspect} role="dialog" aria-modal="true" aria-label={`${title}, full size`} onClick={e => { if (e.target === e.currentTarget) close(); }}>
          <button ref={closeRef} type="button" className={css.inspectClose} onClick={close}>Close</button>
          <div className={css.inspectScroll}>
            <Image src={image.url} alt={image.alt} width={image.width} height={image.height} unoptimized className={css.inspectImg} />
          </div>
          <div className={css.inspectCredit}>{credit}</div>
        </div>
      )}
    </>
  );
}
