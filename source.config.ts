import { defineDocs, defineConfig } from 'fumadocs-mdx/config'
import lastModified from 'fumadocs-mdx/plugins/last-modified'
import { remarkInstall } from 'fumadocs-docgen'
import {
  remarkAutoTypeTable,
  createGenerator,
  createFileSystemGeneratorCache,
} from 'fumadocs-typescript'
import * as path from 'node:path'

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

export default defineConfig({
  // page.data.lastModified from git history (CI checkouts must not be shallow)
  plugins: [lastModified()],
  mdxOptions: {
    remarkPlugins: [remarkInstall, [remarkAutoTypeTable, { generator }]],
  },
})
