import type { ReactNode } from 'react'
import { Card } from '@/ui'

/**
 * Window-chrome code card. `html` is Shiki output produced at build time
 * (highlight.ts) — static markup, zero client JS.
 */
export function CodeWindow({
  html,
  title,
  badge,
  tone = 'default',
}: {
  html: string
  title?: ReactNode
  badge?: ReactNode
  tone?: 'default' | 'muted' | 'accent'
}) {
  return (
    <div className={`vl-codewin vl-codewin-${tone}`}>
      <Card variant="terminal">
        <div className="vl-window-head">
          <span className="dots" aria-hidden>
            <span />
            <span />
            <span />
          </span>
          {title && <span className="vl-codewin-title">{title}</span>}
          {badge && <span className="vl-codewin-badge">{badge}</span>}
        </div>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: build-time Shiki output of our own content */}
        <div className="vl-shiki" dangerouslySetInnerHTML={{ __html: html }} />
      </Card>
    </div>
  )
}
