import { defineCollections, defineConfig, defineDocs } from 'fumadocs-mdx/config'
import { pageSchema } from 'fumadocs-core/source/schema'
import { z } from 'zod'
import lastModified from 'fumadocs-mdx/plugins/last-modified'
import { remarkInstall } from 'fumadocs-docgen'
import {
  remarkAutoTypeTable,
  createGenerator,
  createFileSystemGeneratorCache,
} from 'fumadocs-typescript'
import * as path from 'node:path'
import { cssInCalls, cssInJs, cssTopLevel, tree } from './src/components/docs/grammars'
import { vitusDark, vitusLight } from './src/components/docs/shiki-themes'
import { TOPIC_IDS } from './src/lib/topics'

const generator = createGenerator({
  cache: createFileSystemGeneratorCache(
    path.resolve('.fumadocs-typescript-cache'),
  ),
})

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    // Exposes page.data.getText('processed') for llms.txt and the
    // per-page Markdown copies AI tools fetch.
    postprocess: { includeProcessedMarkdown: true },
  },
})

/** Blog posts. Writing rules: content/blog/README.md. */
export const blog = defineCollections({
  type: 'doc',
  dir: 'content/blog',
  files: ['*.mdx'],
  schema: pageSchema.extend({
    // Both are shown as they are, in search results and share cards too.
    title: z.string().max(70),
    description: z.string().min(60).max(170),
    /** Part of the title to set in the accent style. */
    accent: z.string(),
    /** The day it was published. Never earlier than that. */
    date: z.iso.date(),
    topic: z.enum(TOPIC_IDS),
    /** Product id: its mark is on the cover and the share image. */
    mark: z.string(),
    /** The idea in a few characters, large on the cover. Without it the mark is. */
    figure: z.string().max(10).optional(),
    /** Order between posts of the same day; lower comes first. */
    order: z.number(),
    cta: z.object({ label: z.string(), href: z.string().startsWith('/') }),
  }),
  postprocess: { includeProcessedMarkdown: true },
})

interface Node {
  type: string
  name?: string
  children?: Node[]
  attributes?: any[]
}

/**
 * MDX removes two spaces from every line of a multi-line `prop={…}`, which
 * flattened the code in <LiveCode code={`…`}>. Read the template literal from
 * the file again.
 */
function remarkLiveCodeIndent() {
  return (tree: Node, file: { value: unknown }) => {
    const source = String(file.value)
    const visit = (node: Node) => {
      node.children?.forEach(visit)
      if (node.name !== 'LiveCode') return
      const code = node.attributes?.find((a) => a.name === 'code')
      const template = code?.value?.data?.estree?.body[0]?.expression
      if (template?.type !== 'TemplateLiteral' || template.quasis.length !== 1)
        throw new Error('<LiveCode> needs code={`…`} without interpolations')
      const raw = source.slice(template.start + 1, template.end - 1)
      template.quasis[0].value = {
        raw,
        cooked: new Function(`return \`${raw}\``)(),
      }
    }
    visit(tree)
  }
}

/** A code block without a language has no colours, and nobody notices. */
function remarkCodeLanguage() {
  return (tree: Node, file: { path?: string }) => {
    const visit = (node: Node & { lang?: string | null; value?: string }) => {
      if (node.type === 'code' && !node.lang)
        throw new Error(
          `${file.path}: a code block has no language: "${node.value?.split('\n')[0]}". Use \`tree\` for file trees and diagrams, \`text\` for plain text.`,
        )
      node.children?.forEach(visit)
    }
    visit(tree)
  }
}

export default defineConfig({
  // page.data.lastModified from git history (CI checkouts must not be shallow)
  plugins: [lastModified()],
  mdxOptions: {
    remarkPlugins: [remarkCodeLanguage, remarkLiveCodeIndent, remarkInstall, [remarkAutoTypeTable, { generator }]],
    // Brand syntax colors (acid / amber / cobalt) instead of GitHub's.
    rehypeCodeOptions: {
      themes: { light: vitusLight, dark: vitusDark },
      defaultColor: false,
      // Our grammars go into these, so all of them load first.
      langs: ['tsx', 'ts', 'jsx', 'js', 'css', cssInJs, cssInCalls, cssTopLevel, tree],
    },
  },
})
