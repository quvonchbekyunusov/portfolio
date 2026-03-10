import { MetadataRoute } from 'next';

const host = 'https://yunusovk.netlify.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: `${host}/sitemap.xml`,
  };
}
