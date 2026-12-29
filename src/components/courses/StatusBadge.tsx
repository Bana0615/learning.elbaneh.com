// --- React ---
import React from 'react';

// --- Types ---
import type { CourseStatus } from '@/lib/courses';

interface StatusBadgeProps {
  status: CourseStatus;
}

const STATUS_STYLES: Record<CourseStatus, string> = {
  Completed:
    'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300',
  'In Progress':
    'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300',
  Planned:
    'border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300',
};

/**
 * Displays a compact badge for a course's current status.
 */
export function StatusBadge({ status }: StatusBadgeProps): React.JSX.Element {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}>
      {status}
    </span>
  );
}
