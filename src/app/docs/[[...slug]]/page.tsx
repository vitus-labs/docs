import { source } from '@/lib/source'
import {
  DocsPage,
  DocsBody,
  DocsTitle,
  DocsDescription,
  EditOnGitHub,
  MarkdownCopyButton,
  PageLastUpdate,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page'
import { githubSourceUrl, markdownUrl } from '@/lib/llm'
import { notFound } from 'next/navigation'
import { getMDXComponents } from 'mdx-components'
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
  const mdUrl = markdownUrl(page)

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-2">{page.data.description}</DocsDescription>
      <div className="mb-6 flex flex-row items-center gap-2 border-b border-fd-border pb-6">
        <MarkdownCopyButton markdownUrl={mdUrl} />
        <ViewOptionsPopover markdownUrl={mdUrl} githubUrl={githubUrl} />
      </div>
      <DocsBody>
        <MDX components={mdxComponents} />
      </DocsBody>
      <div className="mt-8 flex flex-row flex-wrap items-center justify-between gap-4">
        <EditOnGitHub href={githubUrl} />
        {page.data.lastModified && <PageLastUpdate date={page.data.lastModified} />}
      </div>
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

  return {
    title: page.data.title,
    description: page.data.description,
  }
}
