'use client'

import './init'
import { Element } from '@vitus-labs/elements'
import { styled } from '@vitus-labs/styler'
import { useState } from 'react'

const Bar = styled('div')`
  position: relative;
  margin-top: 16px;
  padding: 10px 12px;
  border: 1px solid var(--vl-border);
  border-radius: 12px;
  background: var(--vl-surface-2);
  font-size: 14px;

  /* Marks the real middle. */
  &::before {
    content: '';
    position: absolute;
    inset: -8px auto -8px 50%;
    border-left: 1px dashed var(--vl-accent-text);
  }
`

export function CentredTitle() {
  const [equal, setEqual] = useState(false)

  return (
    <div style={{ width: '100%' }}>
      <label>
        <input
          type="checkbox"
          checked={equal}
          onChange={(e) => setEqual(e.target.checked)}
          style={{ accentColor: 'var(--vl-accent)' }}
        />{' '}
        equalBeforeAfter
      </label>
      <Bar>
        <Element
          // A new key starts from a clean layout when the prop is switched.
          key={String(equal)}
          block
          equalBeforeAfter={equal}
          beforeContent="Back"
          afterContent="Share · Edit"
          contentAlignX="center"
          afterContentAlignX="right"
        >
          <strong>Trip</strong>
        </Element>
      </Bar>
    </div>
  )
}
