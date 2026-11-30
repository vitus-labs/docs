import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/llm'
import { source } from '@/lib/source'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/releases`, priority: 0.6 },
    ...source.getPages().map((page) => ({
      url: `${SITE_URL}${page.url}`,
      lastModified: page.data.lastModified,
      priority: page.slugs.length === 0 ? 0.9 : 0.7,
    })),
  ]
}
