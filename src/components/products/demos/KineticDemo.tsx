'use client'

import '@/ui/init'
import { useReducedMotion } from '@vitus-labs/hooks'
import { fade, kinetic, scaleIn, slideLeft, slideUp } from '@vitus-labs/kinetic'
import { styled } from '@vitus-labs/styler'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Button, Card, Mono } from '@/ui'

// Real kinetic components, one per (mode, preset). Only kinetic's six
// built-in presets are used, so this island doesn't pull in
// @vitus-labs/kinetic-presets. Source shown beside it: demos/sources.ts.
// The lifecycle log is written by kinetic's own callbacks, timed with
// performance.now() from the click; "in DOM" is read from the document.

const Tile = styled('div')`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
  width: min(100%, 280px);
  padding: 20px;
  border-radius: 18px;
  background: var(--vl-accent);
  color: var(--vl-ink-0);
  font-family: var(--vl-font-mono);
  font-size: 13px;
  box-shadow: 0 18px 40px -18px rgb(0 0 0 / 0.45);
  & b { font-size: 22px; letter-spacing: -0.02em; }
`

const Stack = styled('ul')`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(100%, 280px);
  margin: 0;
  padding: 0;
  list-style: none;
`

const Row = styled('li')`
  display: flex;
  justify-content: space-between;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid var(--vl-border);
  background: var(--vl-bg-elev, rgb(127 127 127 / 0.08));
  font-family: var(--vl-font-mono);
  font-size: 12.5px;
  color: var(--vl-fg);
  & span:last-child { color: var(--vl-fg-muted); }
`

const Body = styled('div')`
  padding: 18px 20px;
  border-radius: 16px;
  border: 1px solid var(--vl-border);
  font-size: 14px;
  line-height: 1.55;
  color: var(--vl-fg);
  & p { margin: 0 0 10px; }
  & p:last-child { margin: 0; }
`

const PRESET_NAMES = ['fade', 'scaleIn', 'slideUp', 'slideLeft'] as const
type PresetName = (typeof PRESET_NAMES)[number]
const MODES = ['transition', 'stagger', 'collapse'] as const
type Mode = (typeof MODES)[number]

const Cards = {
  fade: kinetic(Tile).preset(fade),
  scaleIn: kinetic(Tile).preset(scaleIn),
  slideUp: kinetic(Tile).preset(slideUp),
  slideLeft: kinetic(Tile).preset(slideLeft),
}
const Lists = {
  fade: kinetic(Stack).preset(fade).stagger({ interval: 70 }),
  scaleIn: kinetic(Stack).preset(scaleIn).stagger({ interval: 70 }),
  slideUp: kinetic(Stack).preset(slideUp).stagger({ interval: 70 }),
  slideLeft: kinetic(Stack).preset(slideLeft).stagger({ interval: 70 }),
}
// The collapse wrapper's height animates to 0, so it stays unstyled; the
// bordered body lives inside it.
const Panel = kinetic('div').collapse({ transition: 'height 320ms ease' })

const ITEMS = ['enter', 'enterTo', 'transition', 'leave', 'leaveTo']

type Entry = { name: string; ms: number }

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

export function KineticDemo({ sourceHtml }: { sourceHtml: string }) {
  const [mode, setMode] = useState<Mode>('transition')
  const [preset, setPreset] = useState<PresetName>('slideUp')
  const [show, setShow] = useState(true)
  const [log, setLog] = useState<Entry[]>([])
  const [inDom, setInDom] = useState(true)
  const reduced = useReducedMotion()
  const t0 = useRef(0)
  const host = useRef<HTMLDivElement>(null)

  const push = useCallback((name: string) => {
    const ms = Math.round(performance.now() - t0.current)
    setLog((l) => [...l, { name, ms }].slice(-6))
  }, [])

  // After every lifecycle step, check whether kinetic left the element in
  // the document (transition mode unmounts on leave by default).
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-read after each log entry / mode switch
  useEffect(() => {
    setInDom(!!host.current?.querySelector('[data-k]'))
  }, [log, mode, preset])

  const toggle = () => {
    t0.current = performance.now()
    setLog([])
    setShow((s) => !s)
  }

  const callbacks = {
    onEnter: () => push('onEnter'),
    onAfterEnter: () => push('onAfterEnter'),
    onLeave: () => push('onLeave'),
    onAfterLeave: () => push('onAfterLeave'),
  }

  const Card_ = Cards[preset]
  const List = Lists[preset]
  const name = mode === 'collapse' ? 'Panel' : mode === 'stagger' ? 'List' : 'Card'

  return (
    <div className="vl-demo">
      <Card variant="panel" css="gap: 24px; justify-content: space-between;">
        <div
          className="vl-demo-stage vl-demo-stage-pad"
          ref={host}
          style={{ minHeight: 300, alignContent: mode === 'collapse' ? 'start' : undefined }}
        >
          {mode === 'transition' && (
            <Card_ key={preset} show={show} data-k="" {...callbacks}>
              <span style={{ opacity: 0.8 }}>kinetic(Tile)</span>
              <b>.preset({preset})</b>
            </Card_>
          )}
          {mode === 'stagger' && (
            <List key={preset} show={show} {...callbacks}>
              {ITEMS.map((it, i) => (
                <Row key={it} data-k="">
                  <span>{it}</span>
                  <span>+{i * 70}ms</span>
                </Row>
              ))}
            </List>
          )}
          {mode === 'collapse' && (
            <div style={{ width: 'min(100%, 340px)' }}>
              <Panel show={show} {...callbacks}>
                <Body data-k="">
                  <p>
                    <code>.collapse()</code> animates height from 0 to the content&apos;s measured
                    height, then sets it to <code>auto</code>.
                  </p>
                  <p>Toggle mid-way and it reverses from the height it has reached.</p>
                </Body>
              </Panel>
            </div>
          )}
        </div>
        <div className="vl-demo-controls">
          <Toggle
            label="mode"
            options={MODES}
            value={mode}
            onChange={(m) => {
              setLog([])
              setShow(true)
              setMode(m)
            }}
          />
          {mode !== 'collapse' && (
            <Toggle
              label="preset"
              options={PRESET_NAMES}
              value={preset}
              onChange={(p) => {
                setLog([])
                setShow(true)
                setPreset(p)
              }}
            />
          )}
          <div className="vl-demo-toggle">
            <Mono state="muted">show</Mono>
            <Button size="sm" state="outline" variant="mono" onClick={toggle} aria-pressed={show}>
              {show ? 'hide it' : 'show it'}
            </Button>
          </div>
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
            <span>Reveal.tsx</span>
          </div>
          {/* biome-ignore lint/security/noDangerouslySetInnerHtml: build-time Shiki output of our own source string */}
          <div className="vl-shiki" dangerouslySetInnerHTML={{ __html: sourceHtml }} />
          <pre className="vl-code vl-demo-jsx" tabIndex={0} role="group" aria-label="JSX for this state">
            <span className="vl-code-line on">
              {'<'}
              <span className="ty">{name}</span> show={'{'}
              <span className="str">{String(show)}</span>
              {'}'} {'/>'}
              <span className="cm">{`  // ${mode === 'collapse' ? 'height' : preset}`}</span>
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
            <span>lifecycle callbacks</span>
            <span className="live">live</span>
          </div>
          <pre className="vl-code vl-shell vl-demo-css" tabIndex={0} role="log" aria-label="Lifecycle log">
            {log.length
              ? log.map((e) => `${e.name.padEnd(14)} +${e.ms} ms`).join('\n')
              : `press "${show ? 'hide it' : 'show it'}" to run a phase`}
          </pre>
          <p className="vl-demo-status" style={{ padding: '0 16px 14px' }}>
            <span className={inDom ? 'tag new' : 'tag'}>{inDom ? 'in DOM' : 'unmounted'}</span>
            <span className="count">reduced motion: {reduced ? 'on, phases complete at once' : 'off'}</span>
          </p>
        </Card>
      </div>
    </div>
  )
}
