'use client';

// --- React ---
import React, { useState } from 'react';

// --- Components ---
import { StatusBadge } from '@/components/courses/StatusBadge';

// --- Lib ---
import { formatDuration } from '@/lib/format';

// --- Types ---
import type { CourseModuleMeta } from '@/lib/courses';

export interface CourseTabModule {
  meta: CourseModuleMeta;
  content: React.ReactNode;
}

interface CourseTabsProps {
  overviewContent: React.ReactNode;
  modules: CourseTabModule[];
}

/**
 * Accessible horizontal tabs switching between a course overview and individual module notes.
 */
export function CourseTabs({ overviewContent, modules }: CourseTabsProps): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<string>('overview');

  const selectedModule = modules.find((mod) => mod.meta.slug === activeTab) ?? null;

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Course sections"
        className="flex gap-1 overflow-x-auto border-b border-zinc-200 dark:border-zinc-800">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'overview'}
          onClick={() => setActiveTab('overview')}
          className={`shrink-0 cursor-pointer border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
            activeTab === 'overview'
              ? 'border-zinc-950 text-zinc-950 dark:border-zinc-50 dark:text-zinc-50'
              : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
          }`}>
          Overview
        </button>

        {modules.map(({ meta }) => {
          const isActive = activeTab === meta.slug;
          return (
            <button
              key={meta.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(meta.slug)}
              className={`shrink-0 cursor-pointer border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'border-zinc-950 text-zinc-950 dark:border-zinc-50 dark:text-zinc-50'
                  : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}>
              Module {meta.moduleNumber}: {meta.title}
            </button>
          );
        })}
      </div>

      {selectedModule ? (
        <div role="tabpanel" className="space-y-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm dark:border-zinc-800 dark:bg-zinc-900/60">
            <div className="flex items-center gap-2">
              <span className="text-zinc-500 dark:text-zinc-400">Status</span>
              <StatusBadge status={selectedModule.meta.status} />
            </div>

            {selectedModule.meta.completedDate && (
              <div className="flex items-center gap-2">
                <span className="text-zinc-500 dark:text-zinc-400">Completed</span>
                <span className="font-mono text-zinc-900 dark:text-zinc-100">
                  {selectedModule.meta.completedDate}
                </span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <span className="text-zinc-500 dark:text-zinc-400">Time</span>
              <span className="font-mono text-zinc-900 dark:text-zinc-100">
                {formatDuration(selectedModule.meta.totalMinutes)}
              </span>
            </div>

            {selectedModule.meta.certificateUrl && (
              <a
                href={selectedModule.meta.certificateUrl}
                target={/^https?:\/\//.test(selectedModule.meta.certificateUrl) ? '_blank' : undefined}
                rel={
                  /^https?:\/\//.test(selectedModule.meta.certificateUrl)
                    ? 'noopener noreferrer'
                    : undefined
                }
                className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
                Certificate &#8599;
              </a>
            )}

            {selectedModule.meta.courseUrl && (
              <a
                href={selectedModule.meta.courseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-700 underline underline-offset-4 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50">
                Course page &#8599;
              </a>
            )}
          </div>

          {selectedModule.content}
        </div>
      ) : (
        <div role="tabpanel">{overviewContent}</div>
      )}
    </div>
  );
}
