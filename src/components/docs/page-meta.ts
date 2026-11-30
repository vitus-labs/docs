import type * as PageTree from 'fumadocs-core/page-tree'
import { findNeighbour } from 'fumadocs-core/page-tree'
import type { ReactNode } from 'react'
import { source } from '@/lib/source'

// Server-only helpers for the docs page chrome: the mono eyebrow above the
// title ("UI SYSTEM · STYLER") and the previous / next cards. Both are derived
// from the page tree (content/docs/meta.json separators + folder titles), so
// they follow the sidebar without a second source of truth.

const text = (node: ReactNode): string | undefined =>
  typeof node === 'string' && node.trim() ? node.trim() : undefined

const contains = (node: PageTree.Node, url: string): boolean => {
  if (node.type === 'page') return node.url === url
  if (node.type === 'folder')
    return node.index?.url === url || node.children.some((c) => contains(c, url))
  return false
}

/** `[sidebar section, package/folder]`, e.g. `['UI System', 'Styler']`. */
export function getPageTrail(url: string): string[] {
  let section: string | undefined
  for (const node of source.getPageTree().children) {
    if (node.type === 'separator') {
      section = text(node.name)
      continue
    }
    if (!contains(node, url)) continue
    const folder = node.type === 'folder' ? text(node.name) : undefined
    return [section, folder].filter((s): s is string => Boolean(s))
  }
  return []
}

export interface NeighbourLink {
  name: string
  url: string
  trail: string
}

export function getNeighbours(url: string): {
  previous?: NeighbourLink
  next?: NeighbourLink
} {
  const { previous, next } = findNeighbour(source.getPageTree(), url)
  const toLink = (item?: PageTree.Item): NeighbourLink | undefined =>
    item && {
      name: text(item.name) ?? item.url,
      url: item.url,
      trail: getPageTrail(item.url).join(' · '),
    }
  return { previous: toLink(previous), next: toLink(next) }
}
