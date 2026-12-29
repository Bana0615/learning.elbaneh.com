'use client';

// --- React ---
import React, { useState } from 'react';

// --- Next / Framework ---
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

type ViewportSize = 'full' | 'mobile';

function isSafeAppPath(value: string | null): value is string {
  if (!value) {
    return false;
  }
  return value.startsWith('/freecodecamp/') && !value.includes('..') && !value.includes('://');
}

function getFallbackTitle(src: string): string {
  const segments = src.split('/').filter(Boolean);
  const last = segments[segments.length - 1] ?? 'App';
  return last
    .replace(/\.html$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Embedded preview frame for standalone static HTML/CSS/JS apps with site breadcrumbs.
 */
export function AppViewer(): React.JSX.Element {
  const searchParams = useSearchParams();
  const [viewport, setViewport] = useState<ViewportSize>('full');

  const rawSrc = searchParams.get('src');
  const platformSlug = searchParams.get('platform') ?? '';
  const platformTitle = searchParams.get('platformTitle') ?? platformSlug;
  const courseSlug = searchParams.get('course') ?? '';
  const courseTitle = searchParams.get('courseTitle') ?? courseSlug;
  const customTitle = searchParams.get('title');

  if (!isSafeAppPath(rawSrc)) {
    return (
      <section className="space-y-4 py-12">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          App not found
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          That preview link is missing a valid local app path.
        </p>
        <Link
          href="/"
          className="inline-flex items-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-500">
          &larr; Back to Home
        </Link>
      </section>
    );
  }

  const appTitle = customTitle?.trim() || getFallbackTitle(rawSrc);
  const resolvedSrc = rawSrc.endsWith('/') ? `${rawSrc}index.html` : rawSrc;
  const hasCourseLink = Boolean(platformSlug && courseSlug);
  const backHref = hasCourseLink ? `/${platformSlug}/${courseSlug}/` : '/';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
        <Link href="/" className="hover:text-zinc-950 dark:hover:text-zinc-50">
          Home
        </Link>
        {platformSlug && (
          <>
            <span>/</span>
            <Link
              href={`/${platformSlug}/`}
              className="hover:text-zinc-950 dark:hover:text-zinc-50">
              {platformTitle}
            </Link>
          </>
        )}
        {hasCourseLink && (
          <>
            <span>/</span>
            <Link href={backHref} className="hover:text-zinc-950 dark:hover:text-zinc-50">
              {courseTitle}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-zinc-900 dark:text-zinc-100">{appTitle}</span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            {appTitle}
          </h1>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{rawSrc}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-zinc-200 p-0.5 text-xs dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setViewport('full')}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
                viewport === 'full'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
              }`}>
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
                viewport === 'mobile'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
              }`}>
              Mobile
            </button>
          </div>

          <a
            href={resolvedSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-500">
            Open standalone &#8599;
          </a>

          {hasCourseLink && (
            <Link
              href={backHref}
              className="inline-flex items-center rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200">
              &larr; Back to course
            </Link>
          )}
        </div>
      </div>

      <div className="flex justify-center rounded-xl border border-zinc-200 bg-zinc-100 p-2 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
        <iframe
          src={resolvedSrc}
          title={appTitle}
          className={`h-[75vh] min-h-[520px] rounded-lg border border-zinc-200 bg-white shadow-sm transition-all dark:border-zinc-800 ${
            viewport === 'mobile' ? 'w-[390px] max-w-full' : 'w-full'
          }`}
        />
      </div>
    </div>
  );
}
