import type { InferPageType } from 'fumadocs-core/source'
import type { Post } from '@/lib/blog'
import { SITE_URL } from '@/lib/meta'
import type { source } from '@/lib/source'

type Page = InferPageType<typeof source>

export const GITHUB_DOCS = 'https://github.com/vitus-labs/docs'

/**
 * Static-export-safe Markdown path for a page: `.md` is appended to the last
 * segment so a section index (`core.md`) and its children (`core/utils.md`)
 * don't collide as file vs directory in `out/`.
 */
export const markdownSlug = (slugs: string[]): string[] => {
  const parts = slugs.length ? [...slugs] : ['index']
  parts[parts.length - 1] += '.md'
  return parts
}

export const markdownUrl = (page: Page): string =>
  `/llms.mdx/${markdownSlug(page.slugs).join('/')}`

export const blogMarkdownUrl = (slug: string) => `/llms.mdx/blog/${slug}.md`

export const githubSourceUrl = (page: Page): string =>
  `${GITHUB_DOCS}/blob/main/content/docs/${page.path}`

export async function getLLMText(page: Page | Post): Promise<string> {
  const processed = await page.data.getText('processed')
  return `# ${page.data.title} (${SITE_URL}${page.url})

${page.data.description ?? ''}

${processed}`
}
