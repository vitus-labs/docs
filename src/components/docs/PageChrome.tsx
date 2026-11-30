import {
  DocsDescription,
  DocsTitle,
  MarkdownCopyButton,
  PageLastUpdate,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page'
import Link from 'fumadocs-core/link'
import { GITHUB_DOCS } from '@/lib/llm'
import { facts } from '@/lib/facts'
import { getNeighbours, getPageTrail } from './page-meta'

// Server components only — the docs chrome adds no client JS. The interactive
// bits (Copy Markdown, Open popover) are the fumadocs client components that
// were already on the page.

interface HeaderProps {
  url: string
  title: string
  description?: string
  markdownUrl: string
  githubUrl: string
}

const Actions = ({ markdownUrl, githubUrl }: Pick<HeaderProps, 'markdownUrl' | 'githubUrl'>) => (
  <div className="vl-docs-actions">
    <MarkdownCopyButton markdownUrl={markdownUrl} />
    <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={githubUrl} />
  </div>
)

export function DocsPageHeader({ url, title, description, markdownUrl, githubUrl }: HeaderProps) {
  const trail = getPageTrail(url)
  return (
    <header className="vl-docs-header">
      <p className="vl-docs-eyebrow">
        <span aria-hidden="true">—</span> {trail.length ? trail.join(' · ') : 'Documentation'}
      </p>
      <DocsTitle className="vl-docs-title">{title}</DocsTitle>
      {description && <DocsDescription className="vl-docs-lede">{description}</DocsDescription>}
      <Actions markdownUrl={markdownUrl} githubUrl={githubUrl} />
    </header>
  )
}

/** The /docs home hero: a landing-style headline + live facts strip. */
export function DocsHomeHeader({ description, markdownUrl, githubUrl }: HeaderProps) {
  const stats = [
    [String(facts.packages), 'packages'],
    [`${facts.stylerKb} KB`, 'styler min+gz'],
    [String(facts.hooks), 'hooks'],
    [String(facts.presets), 'motion presets'],
  ]
  return (
    <header className="vl-docs-header vl-docs-home-hero">
      <p className="vl-docs-eyebrow">
        <span aria-hidden="true">—</span> Documentation · v{facts.version}
      </p>
      <h1 className="vl-docs-title vl-docs-home-title">
        Build, style &amp; ship, <em>by the book.</em>
      </h1>
      {description && <p className="vl-docs-lede">{description}</p>}
      <dl className="vl-docs-stats">
        {stats.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <Actions markdownUrl={markdownUrl} githubUrl={githubUrl} />
    </header>
  )
}

interface FooterProps {
  url: string
  title: string
  githubUrl: string
  lastModified?: Date
}

const ArrowLeft = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
)
const ArrowRight = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
)

export function DocsPageFooter({ url, title, githubUrl, lastModified }: FooterProps) {
  const { previous, next } = getNeighbours(url)
  const issueUrl = `${GITHUB_DOCS}/issues/new?title=${encodeURIComponent(`docs: ${title}`)}&body=${encodeURIComponent(`Page: ${url}\n\nWhat was missing or wrong:\n`)}`

  return (
    <footer className="vl-docs-footer">
      <div className="vl-docs-feedback">
        <div>
          <p className="vl-docs-feedback-q">Was this page helpful?</p>
          <p className="vl-docs-feedback-a">
            If something is missing or wrong, tell us — a page gets fixed fastest from an issue.
          </p>
        </div>
        <div className="vl-docs-feedback-links">
          <a href={issueUrl} rel="noopener noreferrer" target="_blank">
            Open an issue <span aria-hidden="true">↗</span>
          </a>
          <a href={githubUrl} rel="noopener noreferrer" target="_blank">
            Edit on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {(previous || next) && (
        <nav className="vl-docs-pager" aria-label="Previous and next page">
          {previous ? (
            <Link href={previous.url} className="vl-docs-pager-card" data-dir="prev">
              <span className="vl-docs-pager-label">
                <ArrowLeft /> Previous
              </span>
              <span className="vl-docs-pager-title">{previous.name}</span>
              {previous.trail && <span className="vl-docs-pager-trail">{previous.trail}</span>}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={next.url} className="vl-docs-pager-card" data-dir="next">
              <span className="vl-docs-pager-label">
                Next <ArrowRight />
              </span>
              <span className="vl-docs-pager-title">{next.name}</span>
              {next.trail && <span className="vl-docs-pager-trail">{next.trail}</span>}
            </Link>
          )}
        </nav>
      )}

      {lastModified && <PageLastUpdate date={lastModified} className="vl-docs-updated" />}
    </footer>
  )
}
