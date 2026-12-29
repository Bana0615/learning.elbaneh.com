// --- React ---
import React from 'react';

// --- Next / Framework ---
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// --- Components ---
import { CourseTabs } from '@/components/courses/CourseTabs';
import { MarkdownContent } from '@/components/courses/MarkdownContent';
import { MetadataBar } from '@/components/courses/MetadataBar';

// --- Lib ---
import { getAllCourseParams, getCourse, getPlatformBySlug } from '@/lib/courses';
import { buildPreviewUrl, isLocalStaticAppUrl, type PreviewContext } from '@/lib/preview';

// --- Utils ---
import { generateMetadata as buildMetadata } from '@/utils/metadata';

interface CoursePageProps {
  params: Promise<{ platform: string; course: string }>;
}

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//.test(url);
}

export function generateStaticParams(): Array<{ platform: string; course: string }> {
  return getAllCourseParams();
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { platform: platformSlug, course: courseSlug } = await params;
  const course = getCourse(platformSlug, courseSlug);

  if (!course) {
    return buildMetadata({ title: 'Course Not Found' });
  }

  return buildMetadata({
    title: course.title,
    description: course.summary || `${course.title} course notes.`,
    urlPath: `/${course.platform}/${course.slug}/`,
  });
}

export default async function CourseDetailPage({
  params,
}: CoursePageProps): Promise<React.JSX.Element> {
  const { platform: platformSlug, course: courseSlug } = await params;
  const platform = getPlatformBySlug(platformSlug);
  const course = getCourse(platformSlug, courseSlug);

  if (!platform || !course) {
    notFound();
  }

  const hasActions = Boolean(course.appUrl || course.certificateUrl);
  const courseContext: PreviewContext = {
    platformSlug: platform.slug,
    platformTitle: platform.title,
    courseSlug: course.slug,
    courseTitle: course.title,
  };
  const resolvedAppUrl = isLocalStaticAppUrl(course.appUrl)
    ? buildPreviewUrl(course.appUrl, { context: courseContext })
    : course.appUrl;

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          <Link href="/" className="hover:text-zinc-950 dark:hover:text-zinc-50">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/${platform.slug}/`}
            className="hover:text-zinc-950 dark:hover:text-zinc-50">
            {platform.title}
          </Link>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          {course.title}
        </h1>

        {course.summary && (
          <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">{course.summary}</p>
        )}

        <MetadataBar course={course} />

        {hasActions && (
          <div className="flex flex-wrap gap-3">
            {course.appUrl &&
              (isLocalStaticAppUrl(course.appUrl) ? (
                <Link
                  href={resolvedAppUrl}
                  className="inline-flex items-center rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200">
                  Launch App &rarr;
                </Link>
              ) : (
                <a
                  href={course.appUrl}
                  target={isExternalUrl(course.appUrl) ? '_blank' : undefined}
                  rel={isExternalUrl(course.appUrl) ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200">
                  Launch App &#8599;
                </a>
              ))}
            {course.certificateUrl && (
              <a
                href={course.certificateUrl}
                target={isExternalUrl(course.certificateUrl) ? '_blank' : undefined}
                rel={isExternalUrl(course.certificateUrl) ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-500">
                View Certificate &#8599;
              </a>
            )}
          </div>
        )}
      </div>

      <section className="border-t border-zinc-200 pt-8 dark:border-zinc-800">
        {course.modules.length > 0 ? (
          <CourseTabs
            overviewContent={
              <MarkdownContent content={course.content} courseContext={courseContext} />
            }
            modules={course.modules.map((mod) => ({
              meta: {
                slug: mod.slug,
                moduleNumber: mod.moduleNumber,
                title: mod.title,
                status: mod.status,
                completedDate: mod.completedDate,
                totalMinutes: mod.totalMinutes,
                certificateUrl: mod.certificateUrl,
                courseUrl: mod.courseUrl,
              },
              content: <MarkdownContent content={mod.content} courseContext={courseContext} />,
            }))}
          />
        ) : (
          <MarkdownContent content={course.content} courseContext={courseContext} />
        )}
      </section>
    </article>
  );
}
