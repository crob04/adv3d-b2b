import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://b2b.advanc3dinc.com/sitemap.xml',
    host: 'https://b2b.advanc3dinc.com',
  };
}
