import defaultComponents from 'fumadocs-ui/mdx'
import { TypeTableAuto } from '@/components/type-table'
import { LiveCode } from '@/components/live-code-lazy'
import { PackageCard, PackageGrid, PathCard, PathCards } from '@/components/docs/home'
import type { MDXComponents } from 'mdx/types'

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultComponents,
    AutoTypeTable: TypeTableAuto,
    LiveCode,
    PathCards,
    PathCard,
    PackageGrid,
    PackageCard,
    ...components,
  }
}
