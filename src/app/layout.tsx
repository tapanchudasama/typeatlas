import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { NavLink } from './_nav/NavLink';
import './fonts.css';
import './globals.css';

export const metadata: Metadata = { title: 'Typeatlas' };
const NAV = ['Explore', 'Fieldnotes', 'Playground', 'Collections'];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="mast">
          <Link className="logo" href="/">Typeatlas</Link>
          <nav aria-label="Main">
            {NAV.map(n => n === 'Fieldnotes'
              ? <NavLink key={n} href="/fieldnotes">{n}</NavLink>
              : <span key={n} aria-disabled="true" title="Not built yet">{n}</span>)}
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
