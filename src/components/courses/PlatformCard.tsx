// --- React ---
import React from 'react';

// --- Next / Framework ---
import Link from 'next/link';

// --- Lib ---
import { formatDuration } from '@/lib/format';

// --- Types ---
import type { PlatformSummary } from '@/lib/courses';

interface PlatformCardProps {
  platform: PlatformSummary;
}

/**
 * Homepage overview card for a learning platform with completion counts.
 */
export function PlatformCard({ platform }: PlatformCardProps): React.JSX.Element {
  const href = `/${platform.slug}/`;
  const completionRatio = `${platform.completedCourses} / ${platform.totalCourses}`;

  return (
    <Link
      href={href}
      className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-950 group-hover:underline underline-offset-4 dark:text-zinc-50">
            {platform.title}
          </h2>
          <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            {completionRatio} completed
          </span>
        </div>

        <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          {platform.description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs text-zinc-500 dark:border-zinc-900 dark:text-zinc-400">
        <span className="font-mono">
          {platform.inProgressCourses} in progress &bull; {formatDuration(platform.totalMinutes)}{' '}
          logged
        </span>
        <span className="font-medium text-zinc-900 dark:text-zinc-100">Browse &rarr;</span>
      </div>
    </Link>
  );
}
