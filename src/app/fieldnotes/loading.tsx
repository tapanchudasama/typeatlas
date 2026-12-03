import css from '@/fieldnotes/fieldnotes.module.css';

export default function Loading() {
  return <div className={css.skel} aria-busy="true" aria-label="Loading fieldnotes"><div /><div /><div /><div /></div>;
}
