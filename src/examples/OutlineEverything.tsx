'use client'

import './init'
import { createGlobalStyle } from '@vitus-labs/styler'
import { useState } from 'react'

// Global on purpose. The rule is in the page while <Outlines /> is mounted,
// and gone when it unmounts.
const Outlines = createGlobalStyle`
  * { outline: 1px solid color-mix(in srgb, var(--vl-accent-text) 40%, transparent); }
`

export function OutlineEverything() {
  const [on, setOn] = useState(false)

  return (
    <label>
      <input
        type="checkbox"
        checked={on}
        onChange={(e) => setOn(e.target.checked)}
        style={{ accentColor: 'var(--vl-accent)' }}
      />{' '}
      Outline every element on this page
      {on && <Outlines />}
    </label>
  )
}
