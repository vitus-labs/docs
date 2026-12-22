'use client'

import '@/ui/init'
import { Element } from '@vitus-labs/elements'
import { Provider } from '@vitus-labs/rocketstyle'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Mono } from '@/ui'
import { css$, rs, themeToCss, type UI } from '@/ui/rocket'
import { Css } from '../tokens'
import { rulesFor, vlClasses } from './rules'

// A real rocketstyle component: three dimensions, mode-aware colours and a
// transform dimension (`modifiers`) that derives its values from the theme
// accumulated so far. Source shown next to it: demos/sources.ts.
const Badge = rs({ name: 'Badge', component: Element })
  .attrs({ tag: 'span' })
  .theme(
    css$({
      fontFamily: 'var(--vl-font-mono)',
      fontWeight: 500,
      lineHeight: 1,
      letterSpacing: '0.02em',
      borderRadius: 999,
      borderWidth: 1,
      borderStyle: 'solid',
    }),
  )
  .states((_t, mode) =>
    css$({
      info: { backgroundColor: mode('#2f4dff', '#7aa2ff'), color: mode('#fff', '#0a0b0d') },
      success: { backgroundColor: mode('#5e7f0c', '#c8ff3a'), color: mode('#fff', '#0a0b0d') },
      danger: { backgroundColor: mode('#d93a14', '#ff7a59'), color: mode('#fff', '#0a0b0d') },
    }),
  )
  .sizes(
    css$({
      sm: { fontSize: 11, paddingX: 10, paddingY: 6 },
      md: { fontSize: 13, paddingX: 14, paddingY: 8 },
      lg: { fontSize: 16, paddingX: 20, paddingY: 11 },
    }),
  )
  .modifiers(() =>
    css$({
      soft: (t: Record<string, string>) => ({
        color: t.backgroundColor,
        backgroundColor: `color-mix(in srgb, ${t.backgroundColor} 16%, transparent)`,
        borderColor: 'transparent',
      }),
      outline: (t: Record<string, string>) => ({
        color: t.backgroundColor,
        borderColor: t.backgroundColor,
        backgroundColor: 'transparent',
      }),
    }),
  )
  .styles(themeToCss) as unknown as UI<{
  state?: State
  size?: Size
  modifier?: Modifier[]
}>

const STATES = ['info', 'success', 'danger'] as const
const SIZES = ['sm', 'md', 'lg'] as const
const MODIFIERS = ['solid', 'soft', 'outline'] as const
const MODES = ['light', 'dark'] as const
type State = (typeof STATES)[number]
type Size = (typeof SIZES)[number]
type Modifier = Exclude<(typeof MODIFIERS)[number], 'solid'>
type Mode = (typeof MODES)[number]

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

export function RocketstyleDemo({ sourceHtml }: { sourceHtml: string }) {
  const [state, setState] = useState<State>('success')
  const [size, setSize] = useState<Size>('md')
  const [look, setLook] = useState<(typeof MODIFIERS)[number]>('solid')
  const [mode, setMode] = useState<Mode>('dark')
  const host = useRef<HTMLDivElement>(null)
  const [css, setCss] = useState('')

  // Read back the boosted rule (`.vl-x.vl-x`) rocketstyle's styled layer
  // inserted for the current dimension values.
  useEffect(() => {
    const el =
      host.current?.querySelector('[data-demo-badge]') ?? host.current?.firstElementChild
    const rules = vlClasses(el).flatMap((c) =>
      rulesFor(c).filter((r) => r.startsWith(`.${c}.${c}`)),
    )
    setCss(rules.join('\n') || '')
  }, [state, size, look, mode])

  const jsx = [state, size, look === 'solid' ? null : look].filter(Boolean).join(' ')

  return (
    <div className="vl-demo">
      <Card variant="panel" css="gap: 24px; justify-content: space-between;">
        <div className="vl-demo-stage vl-demo-stage-mode" data-mode={mode} ref={host}>
          <Provider mode={mode}>
            <Badge
              data-demo-badge=""
              state={state}
              size={size}
              modifier={look === 'solid' ? undefined : [look]}
            >
              v2 shipped
            </Badge>
          </Provider>
        </div>
        <div className="vl-demo-controls">
          <Toggle label="state" options={STATES} value={state} onChange={setState} />
          <Toggle label="size" options={SIZES} value={size} onChange={setSize} />
          <Toggle label="modifier" options={MODIFIERS} value={look} onChange={setLook} />
          <Toggle label="mode" options={MODES} value={mode} onChange={setMode} />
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
            <span>Badge.tsx</span>
          </div>
          {/* biome-ignore lint/security/noDangerouslySetInnerHtml: build-time Shiki output of our own source string */}
          <div className="vl-shiki" dangerouslySetInnerHTML={{ __html: sourceHtml }} />
          <pre className="vl-code vl-demo-jsx" tabIndex={0} role="group" aria-label="JSX for this state">
            <span className="vl-code-line on">
              {'<'}
              <span className="ty">Provider</span> mode=<span className="str">"{mode}"</span>
              {'><'}
              <span className="ty">Badge</span> <span className="str">{jsx}</span> {'/>'}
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
            <span>$rocketstyle → CSS</span>
            <span className="live">live</span>
          </div>
          <pre className="vl-code vl-shell vl-demo-css" tabIndex={0} role="group" aria-label="Generated CSS rule">
            {css ? <Css>{css}</Css> : 'reading the stylesheet…'}
          </pre>
        </Card>
      </div>
    </div>
  )
}
