import { facts } from '@/lib/facts'
import { getPosts } from '@/lib/blog'
import { blogMarkdownUrl, markdownUrl } from '@/lib/llm'
import { SITE_URL } from '@/lib/meta'
import { getProducts, productHref } from '@/lib/products'
import { source } from '@/lib/source'

export const dynamic = 'force-static'

const START = new Set([undefined, 'getting-started', 'why', 'migrate'])

const sectionOf = (root: string | undefined) => {
  if (START.has(root)) return 'Start here'
  if (root === 'guides') return 'Guides'
  if (root?.startsWith('tools-')) return 'Developer tools'
  return 'UI system'
}

// llms.txt (https://llmstxt.org): a generated index of every docs page with a
// link to its Markdown copy, so it can't fall behind the content.
export function GET() {
  const sections = new Map<string, string[]>()
  // docs home first, then sidebar order
  const pages = source.getPages().sort((a, b) => a.slugs.length === 0 ? -1 : b.slugs.length === 0 ? 1 : 0)
  for (const page of pages) {
    const section = sectionOf(page.slugs[0])
    const lines = sections.get(section) ?? []
    lines.push(
      `- [${page.data.title}](${SITE_URL}${markdownUrl(page)})${
        page.data.description ? `: ${page.data.description}` : ''
      }`,
    )
    sections.set(section, lines)
  }

  const products = getProducts().map(
    (p) => `- [${p.name}](${SITE_URL}${productHref(p.id)}): ${p.pitch}`,
  )
  if (products.length) sections.set('Products', products)

  sections.set(
    'Blog',
    getPosts().map(
      (p) => `- [${p.data.title}](${SITE_URL}${blogMarkdownUrl(p.slug)}): ${p.data.description}`,
    ),
  )

  const order = ['Start here', 'Products', 'Guides', 'UI system', 'Developer tools', 'Blog']
  const body = order
    .filter((s) => sections.has(s))
    .map((s) => `## ${s}\n\n${sections.get(s)?.join('\n')}`)
    .join('\n\n')

  return new Response(
    `# Vitus Labs

> Modular React UI ecosystem — styling, layout, primitives, hooks, animation and theming for web and React Native. ${facts.packages} packages at v${facts.version}; built-in CSS-in-JS engine (styler) is ${facts.stylerKb} KB min+gz; ${facts.hooks} hooks; ${facts.presets} animation presets. Every app calls \`init()\` from @vitus-labs/core with a connector (styler, styled-components, emotion or native) before rendering.

${body}

## Optional

- [Full documentation in one file](${SITE_URL}/llms-full.txt)
- [Release notes](${SITE_URL}/releases)
- [Source on GitHub](https://github.com/vitus-labs/ui-system)
`,
    { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } },
  )
}
