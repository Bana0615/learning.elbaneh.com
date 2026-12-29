// --- React ---
import React from 'react';

// --- Next / Framework ---
import type { Metadata } from 'next';
import Link from 'next/link';

// --- Utils ---
import { generateMetadata } from '@/utils/metadata';

export const metadata: Metadata = generateMetadata({
  title: '404 - Page Not Found',
  description: 'That page does not exist. Head back to the learning hub to browse courses and notes.',
  robots: {
    index: false,
    follow: true,
  },
});

export default function NotFound(): React.JSX.Element {
  return (
    <section className="py-20">
      <p className="font-mono text-sm text-zinc-500 dark:text-zinc-400">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        Page not found
      </h1>
      <p className="mt-3 max-w-lg text-zinc-600 dark:text-zinc-400">
        That route isn&apos;t here. Jump back to the homepage to browse platforms, courses, and
        apps.
      </p>
      <div className="mt-6">
        <Link
          href="/"
          className="inline-flex items-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-500">
          Back to Home &rarr;
        </Link>
      </div>
    </section>
  );
}
