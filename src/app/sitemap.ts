import type { MetadataRoute } from 'next'
import { getPosts } from '@/lib/blog'
import { SITE_URL } from '@/lib/meta'
import { getProducts, productHref } from '@/lib/products'
import { source } from '@/lib/source'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/releases`, priority: 0.6 },
    { url: `${SITE_URL}/products`, priority: 0.8 },
    { url: `${SITE_URL}/examples`, priority: 0.8 },
    { url: `${SITE_URL}/blog`, priority: 0.8 },
    { url: `${SITE_URL}/brand`, priority: 0.3 },
    ...getPosts().map((p) => ({ url: `${SITE_URL}${p.url}`, lastModified: p.data.date, priority: 0.7 })),
    ...getProducts().map((p) => ({ url: `${SITE_URL}${productHref(p.id)}`, priority: 0.8 })),
    ...source.getPages().map((page) => ({
      url: `${SITE_URL}${page.url}`,
      lastModified: page.data.lastModified,
      priority: page.slugs.length === 0 ? 0.9 : 0.7,
    })),
  ]
}
