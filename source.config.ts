import { defineDocs, defineConfig } from 'fumadocs-mdx/config'
import lastModified from 'fumadocs-mdx/plugins/last-modified'
import { remarkInstall } from 'fumadocs-docgen'
import {
  remarkAutoTypeTable,
  createGenerator,
  createFileSystemGeneratorCache,
} from 'fumadocs-typescript'
import * as path from 'node:path'
import { vitusDark, vitusLight } from './src/components/docs/shiki-themes'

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

export default defineConfig({
  // page.data.lastModified from git history (CI checkouts must not be shallow)
  plugins: [lastModified()],
  mdxOptions: {
    remarkPlugins: [remarkLiveCodeIndent, remarkInstall, [remarkAutoTypeTable, { generator }]],
    // Brand syntax colors (acid / amber / cobalt) instead of GitHub's.
    rehypeCodeOptions: {
      themes: { light: vitusLight, dark: vitusDark },
      defaultColor: false,
    },
  },
})
