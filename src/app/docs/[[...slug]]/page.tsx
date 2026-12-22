import { source } from '@/lib/source'
import { DocsPage, DocsBody } from 'fumadocs-ui/layouts/docs/page'
import { githubSourceUrl, markdownUrl } from '@/lib/llm'
import { ogImage, pageMeta } from '@/lib/meta'
import { notFound } from 'next/navigation'
import { getMDXComponents } from 'mdx-components'
import { DocsHomeHeader, DocsPageFooter, DocsPageHeader } from '@/components/docs/PageChrome'
import type { Metadata } from 'next'

const mdxComponents = getMDXComponents()

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>
}) {
  const params = await props.params
  const page = source.getPage(params.slug)

  if (!page) notFound()

  const MDX = page.data.body
  const githubUrl = githubSourceUrl(page)
  const isHome = page.slugs.length === 0
  const Header = isHome ? DocsHomeHeader : DocsPageHeader

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      // The eyebrow in DocsPageHeader replaces the breadcrumb, and
      // DocsPageFooter renders server-side prev/next cards.
      breadcrumb={{ enabled: false }}
      footer={{ enabled: false }}
      className="vl-docs-page"
    >
      <Header
        url={page.url}
        title={page.data.title}
        description={page.data.description}
        markdownUrl={markdownUrl(page)}
        githubUrl={githubUrl}
      />
      <DocsBody className="vl-docs-body">
        <MDX components={mdxComponents} />
      </DocsBody>
      <DocsPageFooter
        url={page.url}
        title={page.data.title}
        githubUrl={githubUrl}
        lastModified={page.data.lastModified}
      />
    </DocsPage>
  )
}

export async function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>
}): Promise<Metadata> {
  const params = await props.params
  const page = source.getPage(params.slug)

  if (!page) notFound()

  return pageMeta({
    title: page.data.title,
    description: page.data.description,
    path: page.url,
    image: ogImage('docs'),
    markdown: markdownUrl(page),
  })
}
