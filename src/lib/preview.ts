export interface PreviewContext {
  platformSlug: string;
  platformTitle: string;
  courseSlug: string;
  courseTitle: string;
}

/**
 * Returns true when `href` points to a local standalone HTML/JS app under `/freecodecamp/`.
 */
export function isLocalStaticAppUrl(href: string): boolean {
  if (!href.startsWith('/freecodecamp/')) {
    return false;
  }
  return href.endsWith('/') || /\.html$/i.test(href);
}

/**
 * Returns true when `href` points to a local raw source file suitable for modal preview.
 */
export function isLocalCodeFileUrl(href: string): boolean {
  return href.startsWith('/') && /\.(go|js)$/i.test(href);
}

/**
 * Builds an internal `/preview/` URL that embeds a standalone static app with breadcrumbs.
 */
export function buildPreviewUrl(
  src: string,
  options?: { title?: string; context?: PreviewContext }
): string {
  const params = new URLSearchParams({ src });

  if (options?.title) {
    params.set('title', options.title);
  }
  if (options?.context) {
    params.set('platform', options.context.platformSlug);
    params.set('platformTitle', options.context.platformTitle);
    params.set('course', options.context.courseSlug);
    params.set('courseTitle', options.context.courseTitle);
  }

  return `/preview/?${params.toString()}`;
}
