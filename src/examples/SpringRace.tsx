'use client'

import './init'
import { useReducedMotion } from '@vitus-labs/hooks'
import { spring } from '@vitus-labs/kinetic-presets'
import { styled } from '@vitus-labs/styler'
import { useId, useState } from 'react'

const Track = styled('div')`
  margin-bottom: 18px;
  font-size: 13px;
  color: var(--vl-fg-muted);
  & > div {
    margin-top: 6px;
    padding: 6px 48px 6px 6px;
    border: 1px solid var(--vl-border);
    border-radius: 999px;
    background: var(--vl-surface-2);
  }
  & > div > div { width: 100%; }
  & span {
    display: block;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--vl-accent);
  }
`

const Button = styled('button')`
  padding: 10px 18px;
  border: 0;
  border-radius: 8px;
  background: var(--vl-fg);
  color: var(--vl-bg);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  &:focus-visible { outline: 2px solid var(--vl-accent-text); outline-offset: 2px; }
`

export function SpringRace() {
  const [away, setAway] = useState(false)
  const [bounce, setBounce] = useState(0.4)
  const reduced = useReducedMotion()
  const id = useId()

  // Plain CSS: a duration and an easing. No JavaScript runs per frame.
  const { duration, easing } = spring({ bounce })
  const lanes = [
    { name: 'ease-out', transition: 'transform 577ms ease-out' },
    { name: `spring, bounce ${bounce.toFixed(1)}`, transition: `transform ${duration}ms ${easing}` },
  ]

  return (
    <div style={{ width: 'min(100%, 360px)' }}>
      {lanes.map(({ name, transition }) => (
        <Track key={name.split(',')[0]}>
          {name}
          <div>
            <div
              style={{
                transform: `translateX(${away ? '100%' : '0'})`,
                marginRight: 0,
                width: 'calc(100% - 36px)',
                transition: reduced ? 'none' : transition,
              }}
            >
              <span />
            </div>
          </div>
        </Track>
      ))}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
        <Button onClick={() => setAway((a) => !a)}>Move</Button>
        <label htmlFor={id} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
          Bounce
          <input
            id={id}
            type="range"
            min={0}
            max={0.9}
            step={0.1}
            value={bounce}
            onChange={(e) => setBounce(Number(e.target.value))}
            style={{ accentColor: 'var(--vl-accent-text)' }}
          />
        </label>
      </div>
    </div>
  )
}
