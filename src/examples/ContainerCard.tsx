'use client'

import './init'
import { styled } from '@vitus-labs/styler'
import { useState } from 'react'

const Box = styled('div')`
  container-type: inline-size;
  margin-top: 16px;
`

const Card = styled('article')`
  display: grid;
  gap: 14px;
  padding: 16px;
  border: 1px solid var(--vl-border);
  border-radius: 16px;
  background: var(--vl-surface-2);
  font-size: 14px;

  /* The width of the box, not of the window. */
  @container (min-width: 260px) {
    grid-template-columns: 84px 1fr;
    align-items: center;
  }
`

const Picture = styled('div')`
  height: 84px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--vl-accent), var(--vl-border));
`

export function ContainerCard() {
  const [width, setWidth] = useState(100)

  return (
    <div style={{ width: 'min(100%, 420px)', minHeight: 268 }}>
      <label style={{ display: 'grid', gap: 8 }}>
        Width of the box: {width}%
        <input
          type="range"
          min={50}
          max={100}
          value={width}
          onChange={(e) => setWidth(Number(e.target.value))}
          style={{ accentColor: 'var(--vl-accent)' }}
        />
      </label>
      <Box style={{ width: `${width}%` }}>
        <Card>
          <Picture />
          <div>
            <strong>Same card</strong>
            <br />
            The window never changed.
          </div>
        </Card>
      </Box>
    </div>
  )
}
