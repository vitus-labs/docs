'use client'

import '@/ui/init'
import { Element } from '@vitus-labs/elements'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Mono } from '@/ui'
import { Css, Html } from '../tokens'
import { rulesFor, vlClasses } from './rules'

// A real Element with before / after slots. The tree and the rule on the
// right are read back from the rendered node and the live stylesheet, so
// switching the tag shows what Element actually does with it: `div` keeps
// div slots, `a` turns them into spans, `button` adds the two-layer flex fix.
// Source shown next to it: demos/sources.ts.

const TAGS = ['div', 'a', 'button'] as const
const DIRECTIONS = ['inline', 'rows'] as const
const ALIGNS = ['left', 'center', 'right'] as const
type Tag = (typeof TAGS)[number]
type Direction = (typeof DIRECTIONS)[number]
type Align = (typeof ALIGNS)[number]

const LOOK = `
  padding: 14px 20px;
  border: 1px solid var(--vl-border);
  border-radius: 14px;
  background: var(--vl-surface-2);
  color: var(--vl-fg);
  font: 500 15px/1.2 var(--vl-font-display);
  text-decoration: none;
  cursor: pointer;
  align-self: center;
`

function Toggle<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly T[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div className="vl-demo-toggle" role="radiogroup" aria-label={label}>
      <Mono state="muted">{label}</Mono>
      {options.map((o) => (
        <Button
          key={o}
          size="sm"
          state={o === value ? 'primary' : 'ghost'}
          role="radio"
          aria-checked={o === value}
          onClick={() => onChange(o)}
          variant="mono"
        >
          {o}
        </Button>
      ))}
    </div>
  )
}

/** Compact, indented view of a rendered subtree: tags, engine classes, text. */
function tree(el: Element, depth = 0): string[] {
  const pad = '  '.repeat(depth)
  const tag = el.tagName.toLowerCase()
  const cls = vlClasses(el)
  const attrs = cls.length ? ` class="${cls.join(' ')}"` : ''
  const kids = Array.from(el.children)
  if (!kids.length) {
    const text = (el.textContent ?? '').trim()
    return [`${pad}<${tag}${attrs}>${text}</${tag}>`]
  }
  const lines = [`${pad}<${tag}${attrs}>`]
  for (const node of Array.from(el.childNodes)) {
    if (node.nodeType === 1) lines.push(...tree(node as Element, depth + 1))
    else if (node.nodeType === 3 && node.textContent?.trim())
      lines.push(`${pad}  ${node.textContent.trim()}`)
  }
  lines.push(`${pad}</${tag}>`)
  return lines
}

export function ElementsDemo({ sourceHtml }: { sourceHtml: string }) {
  const [tag, setTag] = useState<Tag>('button')
  const [direction, setDirection] = useState<Direction>('inline')
  const [alignX, setAlignX] = useState<Align>('center')
  const host = useRef<HTMLDivElement>(null)
  const [out, setOut] = useState({ dom: '', css: '' })

  // After the engine's insertion effect: serialize the rendered subtree and
  // read the root wrapper's rules from the stylesheet.
  useEffect(() => {
    const el = host.current?.firstElementChild
    if (!el) return
    setOut({
      dom: tree(el).join('\n'),
      css: vlClasses(el)
        .flatMap((c) => rulesFor(c))
        .join('\n'),
    })
  }, [tag, direction, alignX])

  return (
    <div className="vl-demo">
      <Card variant="panel" css="gap: 24px; justify-content: space-between;">
        <div className="vl-demo-stage vl-demo-stage-pad" ref={host}>
          <Element
            tag={tag}
            {...(tag === 'button' ? { type: 'button' } : {})}
            {...(tag === 'a' ? { href: '#demo' } : {})}
            block
            direction={direction}
            alignX={alignX}
            alignY="center"
            gap={12}
            beforeContent={<span style={{ color: 'var(--vl-accent-text)' }}>◆</span>}
            afterContent={<span style={{ color: 'var(--vl-fg-muted)' }}>→</span>}
            css={LOOK}
          >
            Deploy
          </Element>
        </div>
        <div className="vl-demo-controls">
          <Toggle label="tag" options={TAGS} value={tag} onChange={setTag} />
          <Toggle label="direction" options={DIRECTIONS} value={direction} onChange={setDirection} />
          <Toggle label="alignX" options={ALIGNS} value={alignX} onChange={setAlignX} />
        </div>
      </Card>

      <div className="vl-demo-code">
        <Card variant="terminal">
          <div className="vl-window-head">
            <span className="dots" aria-hidden>
              <span />
              <span />
              <span />
            </span>
            <span>DeployButton.tsx</span>
          </div>
          {/* biome-ignore lint/security/noDangerouslySetInnerHtml: build-time Shiki output of our own source string */}
          <div className="vl-shiki" dangerouslySetInnerHTML={{ __html: sourceHtml }} />
          <pre className="vl-code vl-demo-jsx" tabIndex={0} role="group" aria-label="JSX for this state">
            <span className="vl-code-line on">
              {'<'}
              <span className="ty">Element</span> tag=<span className="str">"{tag}"</span>{' '}
              direction=<span className="str">"{direction}"</span> alignX=
              <span className="str">"{alignX}"</span> {'…/>'}
            </span>
          </pre>
        </Card>
        <Card variant="terminal">
          <div className="vl-window-head">
            <span className="dots" aria-hidden>
              <span />
              <span />
              <span />
            </span>
            <span>rendered DOM</span>
            <span className="live">live</span>
          </div>
          <pre className="vl-code vl-shell vl-demo-css" tabIndex={0} role="group" aria-label="Rendered DOM tree">
            {out.dom ? <Html>{out.dom}</Html> : 'reading the DOM…'}
          </pre>
        </Card>
        <Card variant="terminal">
          <div className="vl-window-head">
            <span className="dots" aria-hidden>
              <span />
              <span />
              <span />
            </span>
            <span>wrapper rule</span>
            <span className="live">live</span>
          </div>
          <pre className="vl-code vl-shell vl-demo-css" tabIndex={0} role="group" aria-label="Wrapper CSS rule">
            {out.css ? <Css>{out.css}</Css> : 'reading the stylesheet…'}
          </pre>
        </Card>
      </div>
    </div>
  )
}
