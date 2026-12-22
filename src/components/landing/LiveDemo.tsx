'use client'

import { useState } from 'react'
import { Button, Card, Mono } from '@/ui'

const STATES = ['primary', 'outline', 'ghost'] as const
const SIZES = ['sm', 'md', 'lg'] as const
type State = (typeof STATES)[number]
type Size = (typeof SIZES)[number]

// Abbreviated source of src/ui/Button.tsx — the component rendered on the left.
const STATE_LINES: Record<State, string> = {
  primary: "primary: { backgroundColor: t.accent, color: t.ink },",
  outline: 'outline: {},',
  ghost: "ghost: { borderColor: 'transparent' },",
}
const SIZE_LINES: Record<Size, string> = {
  sm: 'sm: { fontSize: 13, paddingX: 14, paddingY: 9 },',
  md: 'md: { fontSize: 15, paddingX: 22, paddingY: 14 },',
  lg: 'lg: { fontSize: 17, paddingX: 28, paddingY: 17 },',
}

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

const Line = ({ on, children }: { on?: boolean; children: React.ReactNode }) => (
  <span className={on ? 'vl-code-line on' : 'vl-code-line'}>{children}</span>
)

/** Interactive island: a real rocketstyle Button next to its definition. */
export function LiveDemo() {
  const [state, setState] = useState<State>('primary')
  const [size, setSize] = useState<Size>('md')

  return (
    <div className="vl-demo">
      <Card variant="panel" css="gap: 28px; justify-content: space-between;">
        <div className="vl-demo-stage">
          <Button state={state} size={size}>
            Ship it <span aria-hidden>→</span>
          </Button>
        </div>
        <div className="vl-demo-controls">
          <Toggle label="state" options={STATES} value={state} onChange={setState} />
          <Toggle label="size" options={SIZES} value={size} onChange={setSize} />
        </div>
      </Card>

      <Card variant="terminal">
        <div className="vl-window-head">
          <span className="dots" aria-hidden>
            <span />
            <span />
            <span />
          </span>
          <span>src/ui/Button.tsx</span>
          <span className="live">live</span>
        </div>
        <pre className="vl-code" tabIndex={0} role="group" aria-label="Button source">
          <Line>
            <span className="kw">export const</span> <span className="ty">Button</span> ={' '}
            <span className="fn">rocketstyle</span>()({'{'} component: <span className="ty">Element</span> {'}'})
          </Line>
          <Line>
            {'  '}.<span className="fn">attrs</span>({'{'} tag: <span className="str">'button'</span> {'}'})
          </Line>
          <Line>
            {'  '}.<span className="fn">states</span>({'{'}
          </Line>
          {STATES.map((s) => (
            <Line key={s} on={s === state}>
              {'    '}
              {STATE_LINES[s]}
            </Line>
          ))}
          <Line>{'  }'})</Line>
          <Line>
            {'  '}.<span className="fn">sizes</span>({'{'}
          </Line>
          {SIZES.map((s) => (
            <Line key={s} on={s === size}>
              {'    '}
              {SIZE_LINES[s]}
            </Line>
          ))}
          <Line>{'  }'})</Line>
          <Line> </Line>
          <Line on>
            {'<'}
            <span className="ty">Button</span> state=<span className="str">"{state}"</span> size=
            <span className="str">"{size}"</span>
            {'>Ship it →</'}
            <span className="ty">Button</span>
            {'>'}
          </Line>
        </pre>
      </Card>
    </div>
  )
}
