'use client'

import '@/ui/init'
import {
  useColorScheme,
  useCopyToClipboard,
  useDebouncedValue,
  useElementSize,
  useLocalStorage,
  useMediaQuery,
  useOnlineStatus,
  usePageVisibility,
  useReducedMotion,
  useWindowScroll,
} from '@vitus-labs/hooks'
import { styled } from '@vitus-labs/styler'
import { useState } from 'react'
import { Button, Card, Mono } from '@/ui'

// Ten real @vitus-labs/hooks calls; every value on the right is what the
// hook returned on this render. Server HTML holds the hydration-safe
// server values (false, the initial value); the browser replaces them
// right after hydration. Source shown beside it: demos/sources.ts.

const Fields = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 22px;
  min-width: 0;
`

const Field = styled('label')`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  & input {
    width: 100%;
    padding: 10px 14px;
    border-radius: 12px;
    border: 1px solid var(--vl-border);
    background: transparent;
    color: var(--vl-fg);
    font: 13px var(--vl-font-mono);
  }
  & input:focus-visible { outline: 2px solid var(--vl-accent-text); outline-offset: 2px; }
`

const Resizable = styled('div')`
  display: grid;
  place-items: center;
  width: 100%;
  max-width: 100%;
  min-width: 120px;
  height: 96px;
  min-height: 60px;
  resize: both;
  overflow: hidden;
  border-radius: 12px;
  border: 1px dashed var(--vl-border);
  font: 13px var(--vl-font-mono);
  color: var(--vl-fg-muted);
`

const Out = styled('pre')`
  & > span { display: flex; justify-content: space-between; gap: 16px; }
  & .k { color: var(--vl-fg-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  & .v { color: var(--vl-fg); flex: none; }
`

// Strings are quoted like JS literals; `{ raw }` is printed as-is.
const fmt = (v: unknown) =>
  typeof v === 'string' ? `'${v}'` : v && typeof v === 'object' && 'raw' in v ? String(v.raw) : String(v)

export function HooksDemo({ sourceHtml }: { sourceHtml: string }) {
  const scheme = useColorScheme()
  const reduced = useReducedMotion()
  const wide = useMediaQuery('(min-width: 1000px)')
  const visible = usePageVisibility()
  const online = useOnlineStatus()
  const { y } = useWindowScroll()
  const [query, setQuery] = useState('')
  const debounced = useDebouncedValue(query, 400)
  const [clicks, setClicks, resetClicks] = useLocalStorage('vl-demo-clicks', 0)
  const [boxRef, size] = useElementSize()
  const [copied, copy] = useCopyToClipboard()

  const rows: [string, unknown][] = [
    ['useColorScheme()', scheme],
    ['useReducedMotion()', reduced],
    ["useMediaQuery('(min-width: 1000px)')", wide],
    ['usePageVisibility()', visible],
    ['useOnlineStatus()', online],
    ['useWindowScroll().y', Math.round(y)],
    ['useDebouncedValue(query, 400)', debounced],
    ["useLocalStorage('vl-demo-clicks', 0)", clicks],
    ['useElementSize()', { raw: `{ width: ${Math.round(size.width)}, height: ${Math.round(size.height)} }` }],
    ['useCopyToClipboard()', copied],
  ]

  return (
    <div className="vl-demo">
      <Card variant="panel" css="gap: 20px; justify-content: space-between;">
        <Fields>
          <Field>
            <Mono state="muted">type, then pause</Mono>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="debounced by 400 ms"
              spellCheck={false}
            />
          </Field>
          <Field as="div">
            <Mono state="muted">stored in localStorage · survives reload</Mono>
            <div className="vl-demo-toggle">
              <Button size="sm" state="primary" variant="mono" onClick={() => setClicks((c) => c + 1)}>
                {`clicks: ${clicks}`}
              </Button>
              <Button size="sm" state="ghost" variant="mono" onClick={resetClicks}>
                remove
              </Button>
              <Button
                size="sm"
                state="ghost"
                variant="mono"
                onClick={() => copy('npm i @vitus-labs/hooks @vitus-labs/core')}
              >
                {copied ? 'copied' : 'copy install'}
              </Button>
            </div>
          </Field>
          <Field as="div">
            <Mono state="muted">drag the corner · measured by ResizeObserver</Mono>
            <Resizable ref={boxRef}>
              {Math.round(size.width)} × {Math.round(size.height)}
            </Resizable>
          </Field>
        </Fields>
      </Card>

      <div className="vl-demo-code">
        <Card variant="terminal">
          <div className="vl-window-head">
            <span className="dots" aria-hidden>
              <span />
              <span />
              <span />
            </span>
            <span>Panel.tsx</span>
          </div>
          {/* biome-ignore lint/security/noDangerouslySetInnerHtml: build-time Shiki output of our own source string */}
          <div className="vl-shiki" dangerouslySetInnerHTML={{ __html: sourceHtml }} />
        </Card>
        <Card variant="terminal">
          <div className="vl-window-head">
            <span className="dots" aria-hidden>
              <span />
              <span />
              <span />
            </span>
            <span>return values</span>
            <span className="live">live</span>
          </div>
          <Out className="vl-code vl-shell vl-demo-css" tabIndex={0} role="group" aria-label="Hook return values">
            {rows.map(([k, v]) => (
              <span key={k}>
                <span className="k">{k}</span>
                <span className="v">{fmt(v)}</span>
                {'\n'}
              </span>
            ))}
          </Out>
        </Card>
      </div>
    </div>
  )
}
