import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { NavLink } from './_nav/NavLink';
import './fonts.css';
import './globals.css';

export const metadata: Metadata = { title: 'Typeatlas' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="mast">
          <Link className="logo" href="/">Typeatlas</Link>
          <nav aria-label="Main">
            <NavLink href="/" also={['/typefaces']}>Explore</NavLink>
            <NavLink href="/fieldnotes">Fieldnotes</NavLink>
            <NavLink href="/playground">Playground</NavLink>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
