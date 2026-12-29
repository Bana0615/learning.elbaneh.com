// --- React ---
import React from 'react';

// --- Next / Framework ---
import Link from 'next/link';

// --- Components ---
import { PlatformCard } from '@/components/courses/PlatformCard';

// --- Lib ---
import { getPlatformSummaries } from '@/lib/courses';
import { formatDuration } from '@/lib/format';

export default function HomePage(): React.JSX.Element {
  const platforms = getPlatformSummaries();
  const totalCourses = platforms.reduce((sum, platform) => sum + platform.totalCourses, 0);
  const completedCourses = platforms.reduce((sum, platform) => sum + platform.completedCourses, 0);
  const totalMinutes = platforms.reduce((sum, platform) => sum + platform.totalMinutes, 0);

  return (
    <div className="space-y-12">
      <section className="max-w-2xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Andrew Elbaneh &bull; Personal Learning Hub
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
          Courses, notes, and small builds.
        </h1>
        <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
          I use this space to track certifications, keep concise Markdown notes, and host standalone
          practice apps across platforms. Head back to{' '}
          <a
            href="https://elbaneh.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-950 underline underline-offset-4 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400">
            elbaneh.com
          </a>{' '}
          for my main portfolio.
        </p>

        <div className="flex flex-wrap gap-6 pt-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
          <span>{platforms.length} platforms</span>
          <span>
            {completedCourses} / {totalCourses} completed
          </span>
          <span>{formatDuration(totalMinutes)} logged</span>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Platforms
          </h2>
          <Link
            href="/apps/"
            className="text-sm font-medium text-zinc-900 hover:underline underline-offset-4 dark:text-zinc-100">
            Browse apps &rarr;
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {platforms.map((platform) => (
            <PlatformCard key={platform.slug} platform={platform} />
          ))}
        </div>
      </section>
    </div>
  );
}
