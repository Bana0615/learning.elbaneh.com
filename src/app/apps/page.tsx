// --- React ---
import React from 'react';

// --- Next / Framework ---
import type { Metadata } from 'next';
import Link from 'next/link';

// --- Utils ---
import { generateMetadata as buildMetadata } from '@/utils/metadata';

interface RunnableApp {
  slug: string;
  title: string;
  href: string;
  stack: string;
  description: string;
}

const RUNNABLE_APPS: RunnableApp[] = [];

export const metadata: Metadata = buildMetadata({
  title: 'Apps',
  description: 'Index of interactive React and Next.js apps built alongside coursework.',
  urlPath: '/apps/',
});

export default function AppsPage(): React.JSX.Element {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-block font-mono text-xs text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50">
          &larr; Home
        </Link>

        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
            Runnable Apps
          </h1>
          <p className="max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Interactive React and Next.js experiments built for coursework live here. Standalone
            HTML/CSS/JS projects go inside <code>public/freecodecamp/&lt;slug&gt;/</code>.
          </p>
        </div>
      </div>

      {RUNNABLE_APPS.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-sm leading-6 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
          No React/Next.js apps registered yet. Add a route under{' '}
          <code>src/app/apps/&lt;slug&gt;/page.tsx</code> and list it in{' '}
          <code>RUNNABLE_APPS</code> inside <code>src/app/apps/page.tsx</code>.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {RUNNABLE_APPS.map((app) => (
            <Link
              key={app.slug}
              href={app.href}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600">
              <div>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{app.stack}</p>
                <h2 className="mt-2 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  {app.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {app.description}
                </p>
              </div>
              <span className="mt-4 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                Open app &rarr;
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
