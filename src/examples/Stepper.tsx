'use client'

import './init'
import { useControllableState } from '@vitus-labs/hooks'
import { styled } from '@vitus-labs/styler'
import { useState } from 'react'

const Row = styled('div')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 0;
  border-bottom: 1px solid var(--vl-border);
  font-size: 14px;
  & span { display: flex; align-items: center; gap: 12px; }
  & output { min-width: 2ch; text-align: center; font-variant-numeric: tabular-nums; }
`

const Button = styled('button')`
  width: 36px;
  height: 36px;
  border: 1px solid var(--vl-border);
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  &:hover { border-color: var(--vl-accent); }
  &:focus-visible { outline: 2px solid var(--vl-accent-text); outline-offset: 2px; }
`

type Props = {
  label: string
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
}

// Give it a `value` and the parent decides. Leave it out and it counts alone.
function Counter({ label, value, defaultValue = 1, onChange }: Props) {
  const [count, setCount] = useControllableState({ value, defaultValue, onChange })

  return (
    <Row role="group" aria-label={label}>
      {label}
      <span>
        <Button aria-label={`Less: ${label}`} onClick={() => setCount((n) => n - 1)}>
          −
        </Button>
        <output>{count}</output>
        <Button aria-label={`More: ${label}`} onClick={() => setCount((n) => n + 1)}>
          +
        </Button>
      </span>
    </Row>
  )
}

export function Stepper() {
  const [tickets, setTickets] = useState(1)

  return (
    <div style={{ width: 'min(100%, 340px)' }}>
      <Counter label="On its own" />
      <Counter
        label="Tickets, 1 to 4"
        value={tickets}
        onChange={(n) => setTickets(Math.min(4, Math.max(1, n)))}
      />
    </div>
  )
}
