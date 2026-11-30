import { DocsLayout } from 'fumadocs-ui/layouts/docs'
import { baseOptions } from '@/lib/layout.shared'
import { source } from '@/lib/source'
import type { ReactNode } from 'react'
// Docs-only brand layer (fumadocs color mapping, typography, page chrome).
// Imported here, not from global.css, so the landing never downloads it.
import './docs.css'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout {...baseOptions()} tree={source.getPageTree()}>
      {children}
    </DocsLayout>
  )
}
