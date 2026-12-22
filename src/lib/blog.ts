import { blog } from 'fumadocs-mdx:collections/server'
import { type InferPageType, loader } from 'fumadocs-core/source'
import { toFumadocsSource } from 'fumadocs-mdx/runtime/server'
import { GLYPHS } from '@/lib/brand'
import { ogImage, SITE_URL } from '@/lib/meta'
import { getProducts, productHref } from '@/lib/products'
import { source } from '@/lib/source'
import { TOPICS } from '@/lib/topics'

export const blogSource = loader({ baseUrl: '/blog', source: toFumadocsSource(blog, []) })

export type Post = InferPageType<typeof blogSource> & { slug: string }

const STATIC_PAGES = new Set(['/examples', '/products', '/releases', '/blog', '/brand'])

/** The build stops on a post that would publish something broken. */
function check(post: Post, slugs: Set<string>) {
  const { title, accent, mark, cta } = post.data
  const fail = (message: string): never => {
    throw new Error(`content/blog/${post.slug}.mdx: ${message}`)
  }
  if (!title.includes(accent)) fail(`accent "${accent}" is not part of the title`)
  if (!(mark in GLYPHS)) fail(`no mark for "${mark}"`)
  const href = cta.href.split('#')[0]
  const known =
    STATIC_PAGES.has(href) ||
    source.getPages().some((p) => p.url === href) ||
    getProducts().some((p) => productHref(p.id) === href) ||
    (href.startsWith('/blog/') && slugs.has(href.slice('/blog/'.length)))
  if (!known) fail(`cta links to ${href}, which is not a page`)
}

let cache: Post[] | undefined

/** Every post, newest first. */
export function getPosts(): Post[] {
  if (cache) return cache
  const posts = blogSource
    .getPages()
    .map((page) => Object.assign(page, { slug: page.slugs[0] }) as Post)
    .sort((a, b) => b.data.date.localeCompare(a.data.date) || a.data.order - b.data.order)
  const slugs = new Set(posts.map((p) => p.slug))
  for (const post of posts) check(post, slugs)
  cache = posts
  return posts
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug)

export const topicOf = (post: Post) => TOPICS.find((t) => t.id === post.data.topic) ?? TOPICS[0]

/** Three more posts: the same topic first, then the rest in order. */
export function relatedTo(post: Post): Post[] {
  const all = getPosts()
  const at = all.indexOf(post)
  const after = [...all.slice(at + 1), ...all.slice(0, at)]
  return [
    ...after.filter((p) => p.data.topic === post.data.topic),
    ...after.filter((p) => p.data.topic !== post.data.topic),
  ].slice(0, 3)
}

const minutes = new Map<string, number>()

/** Minutes to read: 220 words a minute, code included. */
export async function readingTime(post: Post): Promise<number> {
  const known = minutes.get(post.slug)
  if (known) return known
  const text = await post.data.getText('processed')
  const result = Math.max(1, Math.round(text.split(/\s+/).length / 220))
  minutes.set(post.slug, result)
  return result
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

export const postImage = (post: Post) => ogImage(`blog/${post.slug}`)

export const githubPostUrl = (post: Post) =>
  `https://github.com/vitus-labs/docs/blob/main/content/blog/${post.slug}.mdx`

/** schema.org data for search engines. */
export const postJsonLd = (post: Post) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.data.title,
  description: post.data.description,
  datePublished: post.data.date,
  dateModified: post.data.date,
  image: `${SITE_URL}${postImage(post)}`,
  mainEntityOfPage: `${SITE_URL}${post.url}`,
  articleSection: topicOf(post).name,
  author: { '@type': 'Organization', name: 'Vitus Labs', url: SITE_URL },
  publisher: {
    '@type': 'Organization',
    name: 'Vitus Labs',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/brand/vitus-labs-icon.png` },
  },
})
