// --- React ---
import React from 'react';

// --- Next / Framework ---
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// --- Components ---
import { CourseCard } from '@/components/courses/CourseCard';

// --- Lib ---
import { getAllPlatforms, getCoursesByPlatform, getPlatformBySlug } from '@/lib/courses';
import { formatDuration } from '@/lib/format';

// --- Utils ---
import { generateMetadata as buildMetadata } from '@/utils/metadata';

interface PlatformPageProps {
  params: Promise<{ platform: string }>;
}

export function generateStaticParams(): Array<{ platform: string }> {
  return getAllPlatforms().map((platform) => ({ platform: platform.slug }));
}

export async function generateMetadata({ params }: PlatformPageProps): Promise<Metadata> {
  const { platform: platformSlug } = await params;
  const platform = getPlatformBySlug(platformSlug);

  if (!platform) {
    return buildMetadata({ title: 'Platform Not Found' });
  }

  return buildMetadata({
    title: platform.title,
    description: platform.description,
    urlPath: `/${platform.slug}/`,
  });
}

export default async function PlatformPage({
  params,
}: PlatformPageProps): Promise<React.JSX.Element> {
  const { platform: platformSlug } = await params;
  const platform = getPlatformBySlug(platformSlug);

  if (!platform) {
    notFound();
  }

  const courses = getCoursesByPlatform(platform.slug);
  const completedCount = courses.filter((course) => course.status === 'Completed').length;
  const totalMinutes = courses.reduce((sum, course) => sum + course.totalMinutes, 0);

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-block font-mono text-xs text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50">
          &larr; All platforms
        </Link>

        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
            {platform.title}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
            {platform.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-6 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          <span>
            {completedCount} / {courses.length} completed
          </span>
          <span>{formatDuration(totalMinutes)} logged</span>
        </div>
      </div>

      {courses.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
          No courses logged yet. Add a folder with a <code>README.md</code> inside{' '}
          <code>content/{platform.slug}/</code>.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
