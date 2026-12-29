/**
 * Global site configuration boilerplate for Project-Wingman.
 * Replace placeholders when initializing a new project.
 */
export const siteConfig = {
  name: 'REPLACE_SITE_NAME',
  shortName: 'REPLACE_SHORT_NAME',
  titleTemplate: '%s | REPLACE_SITE_NAME — Buffalo, NY',
  defaultTitle: 'REPLACE_SITE_NAME — Buffalo, NY',
  description: 'REPLACE_WITH_CONCISE_SITE_DESCRIPTION_KEEP_UNDER_120_CHARS_FOR_CARD_SAFETY',
  url: 'https://replace-with-your-site-url.com',
  ogImage: '/images/og-default.png',
  locale: 'en_US',
  creator: {
    name: 'One Buffalo Labs',
    url: 'https://onebuffalolabs.com',
    twitter: '@replace_twitter_handle',
  },
  // Optional: Set to null or remove if project is purely digital/SaaS/open-source
  business: {
    type: 'LocalBusiness' as const,
    priceRange: '$$',
    city: 'Buffalo',
    region: 'NY',
    country: 'US',
    coordinates: {
      latitude: 42.8864,
      longitude: -78.8784,
    },
  },
  keywords: ['REPLACE_KEYWORD_1', 'REPLACE_KEYWORD_2', 'Buffalo NY', 'One Buffalo Labs'],
};

export type SiteConfig = typeof siteConfig;
