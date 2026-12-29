// --- Node ---
import fs from 'node:fs';
import path from 'node:path';

// --- External ---
import { load as loadYaml } from 'js-yaml';

export type CourseStatus = 'Completed' | 'In Progress' | 'Planned';

export interface PlatformMeta {
  title: string;
  slug: string;
  description: string;
}

export interface PlatformSummary extends PlatformMeta {
  totalCourses: number;
  completedCourses: number;
  inProgressCourses: number;
  plannedCourses: number;
  totalHours: number;
  totalMinutes: number;
}

export interface CourseModuleMeta {
  slug: string;
  moduleNumber: number;
  title: string;
  status: CourseStatus;
  completedDate: string;
  totalMinutes: number;
  certificateUrl: string;
  courseUrl: string;
}

export interface CourseModule extends CourseModuleMeta {
  content: string;
}

export interface CourseMeta {
  title: string;
  slug: string;
  platform: string;
  status: CourseStatus;
  completedDate: string;
  totalHours: number;
  totalMinutes: number;
  certificateUrl: string;
  appUrl: string;
  summary: string;
  moduleCount: number;
}

export interface Course extends CourseMeta {
  content: string;
  modules: CourseModule[];
}

export interface ParsedFrontmatter {
  data: Record<string, unknown>;
  content: string;
}

const DEFAULT_CONTENT_DIR = path.join(process.cwd(), 'content');
const FRONTMATTER_REGEX = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
const VALID_STATUSES: readonly CourseStatus[] = ['Completed', 'In Progress', 'Planned'];

const STATUS_SORT_ORDER: Record<CourseStatus, number> = {
  'In Progress': 0,
  Completed: 1,
  Planned: 2,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value.trim() : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return fallback;
}

function asCourseStatus(value: unknown): CourseStatus {
  if (typeof value === 'string' && VALID_STATUSES.includes(value as CourseStatus)) {
    return value as CourseStatus;
  }
  return 'Planned';
}

/**
 * Parses YAML frontmatter and body content from a Markdown string.
 */
export function parseFrontmatter(raw: string): ParsedFrontmatter {
  const normalized = raw.replace(/^\uFEFF/, '');
  const match = FRONTMATTER_REGEX.exec(normalized);

  if (!match) {
    return {
      data: {},
      content: normalized.trim(),
    };
  }

  const [, rawYaml, body] = match;
  const loaded: unknown = loadYaml(rawYaml);

  return {
    data: isRecord(loaded) ? loaded : {},
    content: body.trim(),
  };
}

function readPlatformMeta(platformDir: string, fallbackSlug: string): PlatformMeta | null {
  const filePath = path.join(platformDir, '_platform.md');
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  const { data } = parseFrontmatter(raw);
  const slug = asString(data.slug, fallbackSlug);
  const title = asString(data.title, slug);
  const description = asString(data.description);

  return { title, slug, description };
}

function readCourseModules(courseDir: string): CourseModule[] {
  const modulesDir = path.join(courseDir, 'modules');
  if (!fs.existsSync(modulesDir)) {
    return [];
  }

  const entries = fs.readdirSync(modulesDir, { withFileTypes: true });
  const modules: CourseModule[] = [];

  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) {
      continue;
    }

    const filePath = path.join(modulesDir, entry.name);
    const raw = fs.readFileSync(filePath, 'utf8');
    const { data, content } = parseFrontmatter(raw);
    const slug = entry.name.replace(/\.md$/i, '');
    const explicitMinutes = asNumber(data.totalMinutes, 0);
    const explicitHours = asNumber(data.totalHours, 0);
    const totalMinutes = explicitMinutes > 0 ? Math.round(explicitMinutes) : Math.round(explicitHours * 60);

    modules.push({
      slug,
      moduleNumber: asNumber(data.moduleNumber, modules.length + 1),
      title: asString(data.title, slug),
      status: asCourseStatus(data.status),
      completedDate: asString(data.completedDate),
      totalMinutes,
      certificateUrl: asString(data.certificateUrl),
      courseUrl: asString(data.courseUrl),
      content,
    });
  }

  return modules.sort((a, b) => {
    if (a.moduleNumber !== b.moduleNumber) {
      return a.moduleNumber - b.moduleNumber;
    }
    return a.slug.localeCompare(b.slug);
  });
}

function readCourseFile(
  platformSlug: string,
  courseSlug: string,
  courseDir: string
): Course | null {
  const readmePath = path.join(courseDir, 'README.md');
  if (!fs.existsSync(readmePath)) {
    return null;
  }

  const raw = fs.readFileSync(readmePath, 'utf8');
  const { data, content } = parseFrontmatter(raw);
  const modules = readCourseModules(courseDir);

  const rawMinutes = asNumber(data.totalMinutes, 0);
  const rawHours = asNumber(data.totalHours, 0);
  const moduleMinutesTotal = modules.reduce((sum, mod) => sum + mod.totalMinutes, 0);

  let totalMinutes = 0;
  if (rawMinutes > 0) {
    totalMinutes = Math.round(rawMinutes);
  } else if (rawHours > 0) {
    totalMinutes = Math.round(rawHours * 60);
  } else if (moduleMinutesTotal > 0) {
    totalMinutes = moduleMinutesTotal;
  }

  const totalHours = totalMinutes > 0 ? totalMinutes / 60 : 0;

  return {
    title: asString(data.title, courseSlug),
    slug: courseSlug,
    platform: asString(data.platform, platformSlug),
    status: asCourseStatus(data.status),
    completedDate: asString(data.completedDate),
    totalHours,
    totalMinutes,
    certificateUrl: asString(data.certificateUrl),
    appUrl: asString(data.appUrl),
    summary: asString(data.summary),
    moduleCount: modules.length,
    content,
    modules,
  };
}

/**
 * Loads all platforms that define a `_platform.md` file inside `contentDir`.
 */
export function getAllPlatforms(contentDir: string = DEFAULT_CONTENT_DIR): PlatformMeta[] {
  if (!fs.existsSync(contentDir)) {
    return [];
  }

  const entries = fs.readdirSync(contentDir, { withFileTypes: true });
  const platforms: PlatformMeta[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }
    const meta = readPlatformMeta(path.join(contentDir, entry.name), entry.name);
    if (meta) {
      platforms.push(meta);
    }
  }

  return platforms.sort((a, b) => a.title.localeCompare(b.title));
}

/**
 * Returns a single platform definition by its slug.
 */
export function getPlatformBySlug(
  platformSlug: string,
  contentDir: string = DEFAULT_CONTENT_DIR
): PlatformMeta | null {
  const platforms = getAllPlatforms(contentDir);
  return platforms.find((platform) => platform.slug === platformSlug) ?? null;
}

/**
 * Loads all courses for a given platform slug, sorted by status then recency/title.
 */
export function getCoursesByPlatform(
  platformSlug: string,
  contentDir: string = DEFAULT_CONTENT_DIR
): Course[] {
  const platformDir = path.join(contentDir, platformSlug);
  if (!fs.existsSync(platformDir)) {
    return [];
  }

  const entries = fs.readdirSync(platformDir, { withFileTypes: true });
  const courses: Course[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }
    const course = readCourseFile(platformSlug, entry.name, path.join(platformDir, entry.name));
    if (course) {
      courses.push(course);
    }
  }

  return courses.sort((a, b) => {
    const statusDiff = STATUS_SORT_ORDER[a.status] - STATUS_SORT_ORDER[b.status];
    if (statusDiff !== 0) {
      return statusDiff;
    }
    if (a.completedDate && b.completedDate && a.completedDate !== b.completedDate) {
      return b.completedDate.localeCompare(a.completedDate);
    }
    return a.title.localeCompare(b.title);
  });
}

/**
 * Loads a single course by platform and course slug.
 */
export function getCourse(
  platformSlug: string,
  courseSlug: string,
  contentDir: string = DEFAULT_CONTENT_DIR
): Course | null {
  const courseDir = path.join(contentDir, platformSlug, courseSlug);
  if (!fs.existsSync(courseDir)) {
    return null;
  }
  return readCourseFile(platformSlug, courseSlug, courseDir);
}

/**
 * Returns platform definitions combined with course completion stats for the homepage.
 */
export function getPlatformSummaries(
  contentDir: string = DEFAULT_CONTENT_DIR
): PlatformSummary[] {
  return getAllPlatforms(contentDir).map((platform) => {
    const courses = getCoursesByPlatform(platform.slug, contentDir);
    const completedCourses = courses.filter((course) => course.status === 'Completed').length;
    const inProgressCourses = courses.filter((course) => course.status === 'In Progress').length;
    const plannedCourses = courses.filter((course) => course.status === 'Planned').length;
    const totalMinutes = courses.reduce((sum, course) => sum + course.totalMinutes, 0);
    const totalHours = totalMinutes > 0 ? totalMinutes / 60 : 0;

    return {
      ...platform,
      totalCourses: courses.length,
      completedCourses,
      inProgressCourses,
      plannedCourses,
      totalHours,
      totalMinutes,
    };
  });
}

/**
 * Returns all `{ platform, course }` route params for static generation.
 */
export function getAllCourseParams(
  contentDir: string = DEFAULT_CONTENT_DIR
): Array<{ platform: string; course: string }> {
  return getAllPlatforms(contentDir).flatMap((platform) =>
    getCoursesByPlatform(platform.slug, contentDir).map((course) => ({
      platform: platform.slug,
      course: course.slug,
    }))
  );
}
