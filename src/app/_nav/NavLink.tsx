'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** A masthead link that is marked current (and underlined) on its section and the pages inside it. */
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const path = usePathname() ?? '';
  const current = path === href || path.startsWith(`${href}/`);
  return <Link href={href} aria-current={current ? 'page' : undefined}>{children}</Link>;
}
