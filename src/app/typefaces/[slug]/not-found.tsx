import Link from 'next/link';

export default function NotFound() {
  return (
    <section style={{ padding: '64px var(--m)' }}>
      <p style={{ font: '11px var(--mono)', textTransform: 'uppercase' }}>404</p>
      <h1 style={{ font: '300 72px/1 var(--display)' }}>This plate isn’t in the Atlas.</h1>
      <p style={{ marginTop: 16 }}><Link href="/typefaces/fraunces">See Plate 014 — Fraunces</Link></p>
    </section>
  );
}
