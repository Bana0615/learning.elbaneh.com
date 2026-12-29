// --- React ---
import React from 'react';

// --- Next / Framework ---
import Link from 'next/link';

// --- Config ---
import { siteConfig } from '@/config/site';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/freecodecamp/', label: 'freeCodeCamp' },
  { href: '/coursera/', label: 'Coursera' },
  { href: '/apps/', label: 'Apps' },
];

/**
 * Top navigation header for learning.elbaneh.com.
 */
export function Header(): React.JSX.Element {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          {siteConfig.name}
        </Link>

        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50">
              {item.label}
            </Link>
          ))}
          <a
            href="https://elbaneh.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-900 transition-colors hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400">
            elbaneh.com &#8599;
          </a>
        </nav>
      </div>
    </header>
  );
}
