import Link from 'fumadocs-core/link'
import type { ReactNode } from 'react'

// MDX building blocks for the docs home (content/docs/index.mdx). Server
// components styled from src/app/docs/docs.css — no ui-system runtime here.

/** Grid of the four "where do I go" paths. */
export function PathCards({ children }: { children: ReactNode }) {
  return <div className="vl-docs-paths not-prose">{children}</div>
}

interface PathCardProps {
  index: string
  title: string
  href: string
  description: string
  /** Markdown link list rendered under the description. */
  children?: ReactNode
}

export function PathCard({ index, title, href, description, children }: PathCardProps) {
  return (
    <section className="vl-docs-path">
      <p className="vl-docs-path-index">{index}</p>
      <h3 className="vl-docs-path-title">
        <Link href={href}>
          {title}
          <span aria-hidden="true">→</span>
        </Link>
      </h3>
      <p className="vl-docs-path-desc">{description}</p>
      {children && <div className="vl-docs-path-links">{children}</div>}
    </section>
  )
}

/** Dense grid of package tiles. */
export function PackageGrid({ children }: { children: ReactNode }) {
  return <div className="vl-docs-pkgs not-prose">{children}</div>
}

interface PackageCardProps {
  name: string
  href: string
  /** Optional mono tag in the corner, e.g. a size or a count. */
  tag?: string
  children: ReactNode
}

export function PackageCard({ name, href, tag, children }: PackageCardProps) {
  return (
    <Link href={href} className="vl-docs-pkg">
      <span className="vl-docs-pkg-head">
        <span className="vl-docs-pkg-name">
          <span className="vl-docs-pkg-scope">@vitus-labs/</span>
          {name}
        </span>
        {tag && <span className="vl-docs-pkg-tag">{tag}</span>}
      </span>
      <span className="vl-docs-pkg-desc">{children}</span>
    </Link>
  )
}
