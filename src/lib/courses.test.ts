// --- Node ---
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// --- External ---
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

// --- Lib ---
import {
  getAllCourseParams,
  getAllPlatforms,
  getCourse,
  getCoursesByPlatform,
  getPlatformBySlug,
  getPlatformSummaries,
  parseFrontmatter,
} from '@/lib/courses';

function writeFixtureFile(root: string, relativePath: string, content: string): void {
  const fullPath = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
}

describe('courses loader', () => {
  let tempDir: string;

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'learning-hub-test-'));

    writeFixtureFile(
      tempDir,
      'coursera/_platform.md',
      [
        '---',
        'title: Coursera',
        'slug: coursera',
        'description: Certifications and product coursework.',
        '---',
      ].join('\n')
    );

    writeFixtureFile(
      tempDir,
      'coursera/agile-pm/README.md',
      [
        '---',
        'title: Agile PM',
        'platform: coursera',
        'status: In Progress',
        'completedDate: ""',
        'totalHours: 6',
        'certificateUrl: ""',
        'appUrl: ""',
        'summary: Core agile fundamentals.',
        '---',
        '',
        '## Notes',
        '',
        'Sprint planning details.',
      ].join('\n')
    );

    writeFixtureFile(
      tempDir,
      'coursera/cloud-security/README.md',
      [
        '---',
        'title: Cloud Security',
        'platform: coursera',
        'status: Completed',
        'completedDate: "2026-02-10"',
        'totalHours: 14',
        'certificateUrl: "https://example.com/cert"',
        'appUrl: ""',
        'summary: Security basics for cloud workloads.',
        '---',
        '',
        'Completed notes.',
      ].join('\n')
    );

    // Non-platform folder without _platform.md should be ignored
    writeFixtureFile(tempDir, 'projects/old-item.json', '{"title": "ignore me"}');
  });

  afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  it('parses YAML frontmatter and body content', () => {
    const raw = [
      '---',
      'title: Sample Course',
      'status: Completed',
      'totalHours: 8',
      '---',
      '',
      'Body text here.',
    ].join('\n');

    const parsed = parseFrontmatter(raw);
    expect(parsed.data).toEqual({
      title: 'Sample Course',
      status: 'Completed',
      totalHours: 8,
    });
    expect(parsed.content).toBe('Body text here.');
  });

  it('returns empty data when no frontmatter is present', () => {
    const parsed = parseFrontmatter('# Plain Markdown\n\nSome copy.');
    expect(parsed.data).toEqual({});
    expect(parsed.content).toBe('# Plain Markdown\n\nSome copy.');
  });

  it('loads only directories that contain _platform.md', () => {
    const platforms = getAllPlatforms(tempDir);
    expect(platforms).toHaveLength(1);
    expect(platforms[0]).toEqual({
      title: 'Coursera',
      slug: 'coursera',
      description: 'Certifications and product coursework.',
    });
    expect(getPlatformBySlug('coursera', tempDir)?.title).toBe('Coursera');
    expect(getPlatformBySlug('projects', tempDir)).toBeNull();
  });

  it('loads courses sorted with In Progress before Completed', () => {
    const courses = getCoursesByPlatform('coursera', tempDir);
    expect(courses.map((course) => course.slug)).toEqual(['agile-pm', 'cloud-security']);
  });

  it('loads a single course by platform and slug', () => {
    const course = getCourse('coursera', 'cloud-security', tempDir);
    expect(course).not.toBeNull();
    expect(course?.status).toBe('Completed');
    expect(course?.totalHours).toBe(14);
    expect(course?.certificateUrl).toBe('https://example.com/cert');
    expect(course?.content).toBe('Completed notes.');
  });

  it('computes platform summaries and static route params', () => {
    const summaries = getPlatformSummaries(tempDir);
    expect(summaries).toEqual([
      {
        title: 'Coursera',
        slug: 'coursera',
        description: 'Certifications and product coursework.',
        totalCourses: 2,
        completedCourses: 1,
        inProgressCourses: 1,
        plannedCourses: 0,
        totalHours: 20,
        totalMinutes: 1200,
      },
    ]);

    expect(getAllCourseParams(tempDir)).toEqual([
      { platform: 'coursera', course: 'agile-pm' },
      { platform: 'coursera', course: 'cloud-security' },
    ]);
  });

  it('loads course modules and sums their durations when parent has no explicit time', () => {
    writeFixtureFile(
      tempDir,
      'coursera/google-prompting-essentials/README.md',
      [
        '---',
        'title: Google Prompting Essentials',
        'platform: coursera',
        'status: In Progress',
        'totalHours: 0',
        'summary: Four-module prompting specialization.',
        '---',
        '',
        'Course overview.',
      ].join('\n')
    );

    writeFixtureFile(
      tempDir,
      'coursera/google-prompting-essentials/modules/01-module-one.md',
      [
        '---',
        'title: Start Writing Prompts like a Pro',
        'moduleNumber: 1',
        'status: Completed',
        'completedDate: "2026-12-29"',
        'totalMinutes: 74',
        '---',
        '',
        'Module 1 notes.',
      ].join('\n')
    );

    const course = getCourse('coursera', 'google-prompting-essentials', tempDir);
    expect(course?.moduleCount).toBe(1);
    expect(course?.totalMinutes).toBe(74);
    expect(course?.modules[0]).toMatchObject({
      slug: '01-module-one',
      moduleNumber: 1,
      title: 'Start Writing Prompts like a Pro',
      status: 'Completed',
      totalMinutes: 74,
      content: 'Module 1 notes.',
    });
  });
});
