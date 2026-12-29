# learning.elbaneh.com

Personal learning hub tracking courses, certifications, notes, code snippets, and interactive apps. Built with Next.js 16 static export (`output: 'export'`), Tailwind CSS v4, pnpm, and Vitest.

## Commands

```bash
# Install dependencies
pnpm install

# Local development with Turbopack
pnpm dev:turbo

# Run ESLint
pnpm run lint

# Run unit tests with Vitest
pnpm test

# Production static export and sitemap generation
pnpm run build
```

## Adding a New Course

1. Create a folder under `content/<platform>/<course-slug>/`.
2. Add a `README.md` with YAML frontmatter at the top:

```yaml
---
title: Course Title
platform: coursera
status: In Progress # Completed | In Progress | Planned
completedDate: ""
totalHours: 12
certificateUrl: ""
appUrl: "" # Optional: /freecodecamp/<slug>/ or /apps/<slug>/
summary: Short 1-sentence description of the course.
---

## Notes

Your course notes and code snippets go here.
```

3. If you are adding a brand-new platform directory under `content/<platform>/`, include a `_platform.md` file:

```yaml
---
title: Platform Name
slug: platform-slug
description: Short overview of what you track on this platform.
---
```

The new platform and course routes are picked up automatically by `generateStaticParams()` at build time.

## Adding a Static HTML/CSS/JS App

Drop standalone static apps into `public/freecodecamp/<slug>/` with an `index.html` entry point. Then set `appUrl: /freecodecamp/<slug>/` in the matching course&apos;s `README.md` frontmatter so the course detail page and card link directly to it.

## Adding a React / Next.js Runnable App

1. Create a route under `src/app/apps/<slug>/page.tsx`.
2. Register the app entry in `src/app/apps/page.tsx` so it appears in the Apps index.
3. Link to it from any related course using `appUrl: /apps/<slug>/`.
