// --- React ---
import React from 'react';

// --- Next / Framework ---
import Link from 'next/link';

/**
 * Minimal footer with internal navigation and external portfolio/repository links.
 */
export function Footer(): React.JSX.Element {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center dark:text-zinc-400">
        <p>
          Personal learning log by{' '}
          <a
            href="https://elbaneh.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-900 hover:underline underline-offset-4 dark:text-zinc-100">
            Andrew Elbaneh
          </a>
          .
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/" className="hover:text-zinc-950 dark:hover:text-zinc-50">
            Home
          </Link>
          <Link href="/freecodecamp/" className="hover:text-zinc-950 dark:hover:text-zinc-50">
            freeCodeCamp
          </Link>
          <Link href="/coursera/" className="hover:text-zinc-950 dark:hover:text-zinc-50">
            Coursera
          </Link>
          <Link href="/apps/" className="hover:text-zinc-950 dark:hover:text-zinc-50">
            Apps
          </Link>
          <a
            href="https://github.com/Bana0615/learning.elbaneh.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 dark:hover:text-zinc-50">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
