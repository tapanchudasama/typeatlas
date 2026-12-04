'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** A masthead link marked current (and underlined) on its section, the pages inside it, and any `also` sections. */
export function NavLink({ href, also = [], children }: { href: string; also?: string[]; children: ReactNode }) {
  const path = usePathname() ?? '';
  const under = (base: string) => path === base || (base !== '/' && path.startsWith(`${base}/`));
  const current = under(href) || also.some(under);
  return <Link href={href} aria-current={current ? 'page' : undefined}>{children}</Link>;
}
