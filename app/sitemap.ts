import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';

const host = 'https://yunusovk.netlify.app'; // Based on current portfolio link in Drive

export default function sitemap(): MetadataRoute.Sitemap {
  // Generate sitemap entries for all locales
  return routing.locales.map((locale) => ({
    url: `${host}/${locale}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 1,
  }));
}
