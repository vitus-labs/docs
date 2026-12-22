'use client'

import '@/ui/init'
import { styled } from '@vitus-labs/styler'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Mono } from '@/ui'
import { Css } from '../tokens'
import { rulesFor, vlClasses } from './rules'

// The component under test — a real styled() with two function
// interpolations, so every distinct (radius, hue) pair resolves to its own
// CSS string → hash → class. Its source is shown next to it (highlighted at
// build time and passed in as `sourceHtml`).
const Swatch = styled('div')`
  width: 100%;
  height: 168px;
  border-radius: ${({ $radius }) => $radius}px;
  background: ${({ $hue }) => $hue};
  transition: border-radius 0.3s, background-color 0.3s;
`

const RADII = [0, 12, 28, 84] as const
const HUES = [
  { name: 'acid', value: '#c8ff3a' },
  { name: 'cobalt', value: '#2f4dff' },
  { name: 'signal', value: '#ff5630' },
] as const

function Toggle<T extends string | number>({
  label,
  options,
  value,
  onChange,
  name = String,
}: {
  label: string
  options: readonly T[]
  value: T
  onChange: (v: T) => void
  name?: (v: T) => string
}) {
  return (
    <div className="vl-demo-toggle" role="radiogroup" aria-label={label}>
      <Mono state="muted">{label}</Mono>
      {options.map((o) => (
        <Button
          key={String(o)}
          size="sm"
          state={o === value ? 'primary' : 'ghost'}
          role="radio"
          aria-checked={o === value}
          onClick={() => onChange(o)}
          variant="mono"
        >
          {name(o)}
        </Button>
      ))}
    </div>
  )
}

export function StylerDemo({ sourceHtml }: { sourceHtml: string }) {
  const [radius, setRadius] = useState<(typeof RADII)[number]>(12)
  const [hue, setHue] = useState<string>(HUES[0].value)
  const host = useRef<HTMLDivElement>(null)
  const seen = useRef(new Set<string>())
  const [out, setOut] = useState<{ cls: string; css: string; reused: boolean; total: number }>({
    cls: '',
    css: '',
    reused: false,
    total: 0,
  })

  // After styler's insertion effect has run, read back the class and the
  // rule it inserted. Same CSS → same hash → same class, inserted once.
  useEffect(() => {
    const el = host.current?.firstElementChild
    const cls = vlClasses(el)[0] ?? ''
    const reused = seen.current.has(cls)
    seen.current.add(cls)
    setOut({
      cls,
      css: cls ? rulesFor(cls).join('\n') : '',
      reused,
      total: seen.current.size,
    })
  }, [radius, hue])

  const hueName = HUES.find((h) => h.value === hue)?.name ?? hue

  return (
    <div className="vl-demo">
      <Card variant="panel" css="gap: 24px; justify-content: space-between;">
        <div className="vl-demo-stage vl-demo-stage-pad" ref={host}>
          <Swatch $radius={radius} $hue={hue} />
        </div>
        <div className="vl-demo-controls">
          <Toggle
            label="radius"
            options={RADII}
            value={radius}
            onChange={setRadius}
          />
          <Toggle
            label="hue"
            options={HUES.map((h) => h.value)}
            value={hue}
            onChange={setHue}
            name={(v) => HUES.find((h) => h.value === v)?.name ?? v}
          />
        </div>
        <p className="vl-demo-status" aria-live="polite">
          <span className={out.reused ? 'tag reused' : 'tag new'}>
            {out.cls ? (out.reused ? 'reused' : 'inserted') : '—'}
          </span>
          <code>{out.cls || '…'}</code>
          <span className="count">
            {out.total} distinct {out.total === 1 ? 'class' : 'classes'} this session
          </span>
        </p>
      </Card>

      <div className="vl-demo-code">
        <Card variant="terminal">
          <div className="vl-window-head">
            <span className="dots" aria-hidden>
              <span />
              <span />
              <span />
            </span>
            <span>Swatch.tsx</span>
          </div>
          {/* biome-ignore lint/security/noDangerouslySetInnerHtml: build-time Shiki output of our own source string */}
          <div className="vl-shiki" dangerouslySetInnerHTML={{ __html: sourceHtml }} />
          <pre className="vl-code vl-demo-jsx" tabIndex={0} role="group" aria-label="JSX for this state">
            <span className="vl-code-line on">
              {'<'}
              <span className="ty">Swatch</span> $radius={'{'}
              <span className="str">{radius}</span>
              {'}'} $hue=<span className="str">"{hue}"</span> {'/>'}
              <span className="cm">{`  // ${hueName}`}</span>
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
            <span>document.styleSheets</span>
            <span className="live">live</span>
          </div>
          <pre className="vl-code vl-shell vl-demo-css" tabIndex={0} role="group" aria-label="Inserted CSS rule">
            {out.css ? <Css>{out.css}</Css> : 'reading the stylesheet…'}
          </pre>
        </Card>
      </div>
    </div>
  )
}
