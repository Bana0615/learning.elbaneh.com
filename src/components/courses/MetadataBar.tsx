// --- React ---
import React from 'react';

// --- Next / Framework ---
import Link from 'next/link';

// --- Components ---
import { StatusBadge } from '@/components/courses/StatusBadge';

// --- Lib ---
import { formatDuration } from '@/lib/format';
import { buildPreviewUrl, isLocalStaticAppUrl } from '@/lib/preview';

// --- Types ---
import type { CourseMeta } from '@/lib/courses';

interface MetadataBarProps {
  course: CourseMeta;
}

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//.test(url);
}

/**
 * Horizontal metadata bar for course detail pages.
 */
export function MetadataBar({ course }: MetadataBarProps): React.JSX.Element {
  const certExternal = isExternalUrl(course.certificateUrl);
  const appExternal = isExternalUrl(course.appUrl);
  const isLocalApp = isLocalStaticAppUrl(course.appUrl);
  const resolvedAppUrl = isLocalApp
    ? buildPreviewUrl(course.appUrl, {
        context: {
          platformSlug: course.platform,
          platformTitle: course.platform,
          courseSlug: course.slug,
          courseTitle: course.title,
        },
      })
    : course.appUrl;

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-4 text-sm dark:border-zinc-800 dark:bg-zinc-900/60">
      <div className="flex items-center gap-2">
        <span className="text-zinc-500 dark:text-zinc-400">Status</span>
        <StatusBadge status={course.status} />
      </div>

      {course.completedDate && (
        <div className="flex items-center gap-2">
          <span className="text-zinc-500 dark:text-zinc-400">Completed</span>
          <span className="font-mono text-zinc-900 dark:text-zinc-100">
            {course.completedDate}
          </span>
        </div>
      )}

      <div className="flex items-center gap-2">
        <span className="text-zinc-500 dark:text-zinc-400">Time</span>
        <span className="font-mono text-zinc-900 dark:text-zinc-100">
          {formatDuration(course.totalMinutes)}
        </span>
      </div>

      {course.certificateUrl && (
        <a
          href={course.certificateUrl}
          target={certExternal ? '_blank' : undefined}
          rel={certExternal ? 'noopener noreferrer' : undefined}
          className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
          Certificate
        </a>
      )}

      {course.appUrl &&
        (isLocalApp ? (
          <Link
            href={resolvedAppUrl}
            className="font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300">
            Open App
          </Link>
        ) : (
          <a
            href={course.appUrl}
            target={appExternal ? '_blank' : undefined}
            rel={appExternal ? 'noopener noreferrer' : undefined}
            className="font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300">
            Open App
          </a>
        ))}
    </div>
  );
}
