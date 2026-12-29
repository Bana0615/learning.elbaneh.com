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

interface CourseCardProps {
  course: CourseMeta;
}

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//.test(url);
}

/**
 * Summary card for a single course inside a platform listing.
 */
export function CourseCard({ course }: CourseCardProps): React.JSX.Element {
  const courseHref = `/${course.platform}/${course.slug}/`;
  const hasActionLinks = Boolean(course.appUrl || course.certificateUrl);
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
    <article className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <StatusBadge status={course.status} />
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {formatDuration(course.totalMinutes)}
          </span>
        </div>

        <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          <Link href={courseHref} className="hover:underline underline-offset-4">
            {course.title}
          </Link>
        </h2>

        {course.summary && (
          <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {course.summary}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 text-sm dark:border-zinc-900">
        <Link
          href={courseHref}
          className="font-medium text-zinc-900 hover:underline underline-offset-4 dark:text-zinc-100">
          Read notes &rarr;
        </Link>

        {hasActionLinks && (
          <div className="flex items-center gap-4">
            {course.appUrl &&
              (isLocalApp ? (
                <Link
                  href={resolvedAppUrl}
                  className="font-medium text-emerald-700 hover:underline underline-offset-4 dark:text-emerald-400">
                  App
                </Link>
              ) : (
                <a
                  href={course.appUrl}
                  target={isExternalUrl(course.appUrl) ? '_blank' : undefined}
                  rel={isExternalUrl(course.appUrl) ? 'noopener noreferrer' : undefined}
                  className="font-medium text-emerald-700 hover:underline underline-offset-4 dark:text-emerald-400">
                  App
                </a>
              ))}
            {course.certificateUrl && (
              <a
                href={course.certificateUrl}
                target={isExternalUrl(course.certificateUrl) ? '_blank' : undefined}
                rel={isExternalUrl(course.certificateUrl) ? 'noopener noreferrer' : undefined}
                className="font-medium text-blue-600 hover:underline underline-offset-4 dark:text-blue-400">
                Cert
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
