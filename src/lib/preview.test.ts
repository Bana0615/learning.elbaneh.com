// --- External ---
import { describe, expect, it } from 'vitest';

// --- Lib ---
import { buildPreviewUrl, isLocalCodeFileUrl, isLocalStaticAppUrl } from '@/lib/preview';

describe('preview helpers', () => {
  it('identifies local static app URLs', () => {
    expect(isLocalStaticAppUrl('/freecodecamp/responsive-web-design/section-1/cafe-menu/')).toBe(
      true
    );
    expect(
      isLocalStaticAppUrl('/freecodecamp/responsive-web-design/section-1/cat-photo-app.html')
    ).toBe(true);
    expect(isLocalStaticAppUrl('/freecodecamp/learn-golang-handbook/chapter-1/main.go')).toBe(
      false
    );
    expect(isLocalStaticAppUrl('https://www.freecodecamp.org/learn')).toBe(false);
  });

  it('identifies local source code file URLs', () => {
    expect(isLocalCodeFileUrl('/freecodecamp/learn-golang-handbook/chapter-1/main.go')).toBe(true);
    expect(
      isLocalCodeFileUrl(
        '/freecodecamp/javascript-algorithms-and-data-structures-v8/section-1/demo/script.js'
      )
    ).toBe(true);
    expect(
      isLocalCodeFileUrl('/freecodecamp/responsive-web-design/section-1/cat-photo-app.html')
    ).toBe(false);
  });

  it('builds a preview URL with breadcrumb context', () => {
    const url = buildPreviewUrl(
      '/freecodecamp/responsive-web-design/section-1/cat-photo-app.html',
      {
        title: 'Cat Photo App',
        context: {
          platformSlug: 'freecodecamp',
          platformTitle: 'freeCodeCamp',
          courseSlug: 'responsive-web-design',
          courseTitle: 'Responsive Web Design',
        },
      }
    );

    expect(url).toContain('/preview/?');
    expect(url).toContain(
      'src=%2Ffreecodecamp%2Fresponsive-web-design%2Fsection-1%2Fcat-photo-app.html'
    );
    expect(url).toContain('title=Cat+Photo+App');
    expect(url).toContain('platform=freecodecamp');
    expect(url).toContain('course=responsive-web-design');
  });
});
