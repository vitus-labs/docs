import type { Metadata } from 'next'

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vitus-labs.com'
export const SITE_NAME = 'Vitus Labs'

/** Share images are routes that end in .png: GitHub Pages picks the content type from the extension. */
export const ogImage = (name: string) => `/og/${name}.png`

/**
 * Title, description, canonical URL and share card of one page, always
 * together. Next.js replaces a parent's `openGraph` as a whole, so a page that
 * sets only part of it loses the rest.
 */
export function pageMeta({
  title,
  description,
  path,
  image = ogImage('site'),
  imageAlt,
  absoluteTitle,
  markdown,
  article,
}: {
  title: string
  description?: string
  path: string
  image?: string
  imageAlt?: string
  /** Use `title` as it is, without the "| Vitus Labs" suffix. */
  absoluteTitle?: boolean
  /** URL of the page's Markdown copy. */
  markdown?: string
  article?: { publishedTime: string; authors: string[]; section: string }
}): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt ?? shareTitle }]
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path, ...(markdown && { types: { 'text/markdown': markdown } }) },
    openGraph: {
      siteName: SITE_NAME,
      locale: 'en_US',
      title: shareTitle,
      description,
      url: path,
      images,
      ...(article ? { type: 'article', ...article } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', creator: '@vitus_labs', title: shareTitle, description, images },
  }
}
