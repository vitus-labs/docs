'use client'

import '@/ui/init'
import { Col, Container, Row } from '@vitus-labs/coolgrid'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Mono } from '@/ui'
import { Css } from '../tokens'
import { rulesFor, vlClasses } from './rules'

// Real coolgrid components on the site's theme (12 columns, from the
// unistyle Provider in the (home) layout). Columns and gap are set once on
// the Container and reach every Row and Col through context; the rules on
// the right are read from the live stylesheet. Source: demos/sources.ts.

const COLUMNS = [12, 24] as const
const SPANS = [3, 6, 8, 9] as const
const GAPS = [0, 16, 32] as const

const cell = {
  width: '100%',
  padding: '14px 10px',
  borderRadius: 10,
  border: '1px dashed var(--vl-border)',
  background: 'var(--vl-surface-2)',
  color: 'var(--vl-fg)',
  font: '500 12.5px/1.2 var(--vl-font-mono)',
  textAlign: 'center' as const,
  boxSizing: 'border-box' as const,
}

function Toggle<T extends number>({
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
          {String(o)}
        </Button>
      ))}
    </div>
  )
}

/** Rules of the engine classes on an element, de-duplicated. */
const rulesOf = (el: Element | null | undefined) =>
  Array.from(new Set(vlClasses(el).flatMap((c) => rulesFor(c))))

export function CoolgridDemo({ sourceHtml }: { sourceHtml: string }) {
  const [columns, setColumns] = useState<(typeof COLUMNS)[number]>(12)
  const [span, setSpan] = useState<(typeof SPANS)[number]>(8)
  const [gap, setGap] = useState<(typeof GAPS)[number]>(16)
  const host = useRef<HTMLDivElement>(null)
  const [css, setCss] = useState('')

  // After insertion: the first Row and its first Col → their live rules.
  useEffect(() => {
    const col = host.current?.querySelector('[data-demo-col]')
    const row = col?.parentElement
    setCss([...rulesOf(row), ...rulesOf(col)].join('\n'))
  }, [columns, span, gap])

  const side = columns - span

  return (
    <div className="vl-demo">
      <Card variant="panel" css="gap: 24px; justify-content: space-between;">
        <div
          className="vl-demo-stage vl-demo-stage-pad"
          ref={host}
          style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', overflow: 'hidden' }}
        >
          <Container columns={columns} gap={gap}>
            <Row>
              <Col size={span} data-demo-col="">
                <div style={cell}>size={span}</div>
              </Col>
              <Col size={side}>
                <div style={cell}>size={side}</div>
              </Col>
            </Row>
            <Row>
              <Col>
                <div style={cell}>auto</div>
              </Col>
              <Col>
                <div style={cell}>auto</div>
              </Col>
              <Col>
                <div style={cell}>auto</div>
              </Col>
            </Row>
          </Container>
        </div>
        <div className="vl-demo-controls">
          <Toggle label="columns" options={COLUMNS} value={columns} onChange={setColumns} />
          <Toggle label="size" options={SPANS} value={span} onChange={setSpan} />
          <Toggle label="gap" options={GAPS} value={gap} onChange={setGap} />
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
            <span>Layout.tsx</span>
          </div>
          {/* biome-ignore lint/security/noDangerouslySetInnerHtml: build-time Shiki output of our own source string */}
          <div className="vl-shiki" dangerouslySetInnerHTML={{ __html: sourceHtml }} />
          <pre className="vl-code vl-demo-jsx" tabIndex={0} role="group" aria-label="JSX for this state">
            <span className="vl-code-line on">
              {'<'}
              <span className="ty">Container</span> columns={'{'}
              <span className="str">{columns}</span>
              {'}'} gap={'{'}
              <span className="str">{gap}</span>
              {'}'}
              {'> … <'}
              <span className="ty">Col</span> size={'{'}
              <span className="str">{span}</span>
              {'}'} {'/>'}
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
            <span>Row + Col rules</span>
            <span className="live">live</span>
          </div>
          <pre className="vl-code vl-shell vl-demo-css" tabIndex={0} role="group" aria-label="Row and Col CSS rules">
            {css ? <Css>{css}</Css> : 'reading the stylesheet…'}
          </pre>
        </Card>
      </div>
    </div>
  )
}
