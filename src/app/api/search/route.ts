import { getPosts } from '@/lib/blog'
import { source } from '@/lib/source'
import { createFromSource } from 'fumadocs-core/search/server'

export const revalidate = false

// The index of the docs plus the blog posts. The browser downloads it when
// somebody opens the search, not before.
const docsAndPosts = {
  ...source,
  getPages: () => [...source.getPages(), ...(getPosts() as unknown as ReturnType<typeof source.getPages>)],
}

export const { staticGET: GET } = createFromSource(docsAndPosts, {
  buildIndex: (page) => ({
    id: page.url,
    url: page.url,
    title: page.data.title,
    description: page.data.description,
    structuredData: page.data.structuredData,
    ...(page.url.startsWith('/blog/') && { breadcrumbs: ['Blog'] }),
  }),
})
