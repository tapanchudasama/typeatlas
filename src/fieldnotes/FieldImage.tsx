'use client';
import { useState } from 'react';
import Image from 'next/image';
import type { FnImage } from './getFieldnotes';
import css from './fieldnotes.module.css';

/** A photograph at its natural proportions. If it cannot load, a labelled block holds its place. */
export function FieldImage({ image, title, sizes, priority = false, className }: {
  image: FnImage; title: string; sizes: string; priority?: boolean; className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`${css.missing} ${className ?? ''}`} style={{ aspectRatio: `${image.width} / ${image.height}` }}>
        <b>{title}</b><span>Image unavailable</span>
      </div>
    );
  }
  return (
    <Image src={image.url} alt={image.alt} width={image.width} height={image.height} sizes={sizes} priority={priority}
      className={className} onError={() => setFailed(true)}
      style={image.focus ? { objectPosition: `${image.focus.x}% ${image.focus.y}%` } : undefined} />
  );
}
