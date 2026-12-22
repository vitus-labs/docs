import { notFound } from 'next/navigation'
import { getPost, getPosts } from '@/lib/blog'
import { getLLMText, markdownSlug } from '@/lib/llm'
import { source } from '@/lib/source'

export const dynamic = 'force-static'

// Per-page Markdown copies (`/llms.mdx/core/utilities.md`) used by the
// "Copy Markdown" / "Open in…" page actions and linked from llms.txt.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const slug = [...(await params).slug]
  slug[slug.length - 1] = slug[slug.length - 1].replace(/\.md$/, '')
  const page =
    slug[0] === 'blog' ? getPost(slug[1]) : source.getPage(slug[0] === 'index' && slug.length === 1 ? [] : slug)
  if (!page) notFound()

  return new Response(await getLLMText(page), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}

export function generateStaticParams() {
  return [
    ...source.getPages().map((page) => ({ slug: markdownSlug(page.slugs) })),
    ...getPosts().map((post) => ({ slug: ['blog', `${post.slug}.md`] })),
  ]
}
