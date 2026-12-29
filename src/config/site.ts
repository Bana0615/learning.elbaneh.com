/**
 * Global site configuration for learning.elbaneh.com.
 */
export const siteConfig = {
  name: 'Learning Hub',
  shortName: 'Learning',
  titleTemplate: '%s | Learning Hub',
  defaultTitle: 'Learning Hub',
  description: 'Personal learning hub tracking courses, certifications, notes, and interactive apps.',
  url: 'https://learning.elbaneh.com',
  ogImage: '/images/og-default.png',
  locale: 'en_US',
  creator: {
    name: 'Andrew Elbaneh',
    url: 'https://elbaneh.com',
    twitter: '',
  },
  business: null,
  keywords: [
    'learning hub',
    'freeCodeCamp',
    'Coursera',
    'certifications',
    'course notes',
    'Andrew Elbaneh',
  ],
};

export type SiteConfig = typeof siteConfig;
