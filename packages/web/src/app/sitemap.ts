import type { MetadataRoute } from 'next';
import { CATEGORIES, GAME_MODES } from '../config/registry';
import { SITE_CONFIG } from '../lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date().toISOString().split('T')[0];

  // 1. Core Pages
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_CONFIG.siteUrl}/`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0
    },
    ...['/contact', '/privacy-policy', '/terms'].map((path) => ({
      url: `${SITE_CONFIG.siteUrl}${path}`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.5
    }))
  ];

  // 2. Category Hub Pages
  const categoryRoutes: MetadataRoute.Sitemap = Object.values(CATEGORIES).map((cat) => ({
    url: `${SITE_CONFIG.siteUrl}${cat.canonicalPath}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.9
  }));

  // 3. Individual Mode Pages
  const itemRoutes: MetadataRoute.Sitemap = GAME_MODES.map((item) => ({
    url: `${SITE_CONFIG.siteUrl}${item.canonicalPath}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.9
  }));

  return [...coreRoutes, ...categoryRoutes, ...itemRoutes];
}
