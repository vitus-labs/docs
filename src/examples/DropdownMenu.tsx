'use client'

import './init'
import { Overlay } from '@vitus-labs/elements'
import { styled } from '@vitus-labs/styler'
import { type KeyboardEvent, useEffect, useRef, useState } from 'react'

const ACTIONS = ['Rename', 'Duplicate', 'Move to…', 'Archive']

const Trigger = styled('button')`
  padding: 10px 16px;
  border: 1px solid var(--vl-border);
  border-radius: 10px;
  background: var(--vl-surface-2);
  color: var(--vl-fg);
  font: inherit;
  cursor: pointer;
  &:focus-visible { outline: 2px solid var(--vl-accent-text); outline-offset: 2px; }
`

const Panel = styled('div')`
  z-index: 50;
  min-width: 190px;
  padding: 6px;
  border: 1px solid var(--vl-border);
  border-radius: 12px;
  background: var(--vl-surface-2);
  color: var(--vl-fg);
  box-shadow: 0 16px 40px -12px rgb(0 0 0 / 0.5);
  & button {
    display: block;
    width: 100%;
    padding: 9px 12px;
    border: 0;
    border-radius: 8px;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 14px;
    text-align: left;
    cursor: pointer;
  }
  & button:hover, & button:focus { outline: 0; background: var(--vl-accent); color: #0a0b0d; }
`

function Items({ onPick }: { onPick: (action: string) => void }) {
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => list.current?.querySelector('button')?.focus({ preventScroll: true }), [])

  const move = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (!step || !list.current) return
    event.preventDefault()
    const items = [...list.current.querySelectorAll('button')]
    const at = items.indexOf(document.activeElement as HTMLButtonElement)
    items[(at + step + items.length) % items.length].focus()
  }

  return (
    <div ref={list} onKeyDown={move}>
      {ACTIONS.map((action) => (
        <button key={action} type="button" role="menuitem" tabIndex={-1} onClick={() => onPick(action)}>
          {action}
        </button>
      ))}
    </div>
  )
}

export function DropdownMenu() {
  const [picked, setPicked] = useState('')

  return (
    <div>
      {/* Position, edge flipping, Escape, ARIA and focus return come from Overlay. */}
      <Overlay offsetY={8} trigger={<Trigger type="button">Actions ▾</Trigger>}>
        <Panel role="menu">
          <Items onPick={setPicked} />
        </Panel>
      </Overlay>
      <p aria-live="polite">{picked ? `Picked: ${picked}` : 'Click it, or press Enter and use the arrow keys.'}</p>
    </div>
  )
}
