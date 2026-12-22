'use client'

import './init'
import { Element } from '@vitus-labs/elements'
import { Provider, rocketstyle } from '@vitus-labs/rocketstyle'
import { makeItResponsive, styles } from '@vitus-labs/unistyle'
import { useState } from 'react'

const Card = rocketstyle()({ name: 'Card', component: Element })
  .attrs({ tag: 'article', block: true })
  .theme((_theme, mode) => ({
    gap: 6,
    padding: 20,
    borderRadius: 16,
    border: '1px solid',
    borderColor: mode('#d9d5c8', '#2e3138'),
    backgroundColor: mode('#fdfbf5', '#14161a'),
    color: mode('#0a0b0d', '#f1efe7'),
    transition: 'background-color 200ms, color 200ms, border-color 200ms',
  }))
  .styles((css) => css`
    ${({ $rocketstyle }: any) => makeItResponsive({ theme: $rocketstyle, styles, css })};
  `)

// The same card, always in the opposite mode of whatever surrounds it.
const InvertedCard = Card.config({ inversed: true })

export function LightDark() {
  const [mode, setMode] = useState<'light' | 'dark'>('dark')

  return (
    <Provider mode={mode}>
      <Element block contentAlignX="block" css="gap: 12px;">
        <label>
          <input
            type="checkbox"
            checked={mode === 'dark'}
            onChange={(e) => setMode(e.target.checked ? 'dark' : 'light')}
            style={{ accentColor: 'var(--vl-accent)' }}
          />{' '}
          Dark mode
        </label>
        <Card>
          <strong>Card</strong>
          <span>follows the mode: {mode}</span>
        </Card>
        <InvertedCard>
          <strong>InvertedCard</strong>
          <span>one line of config: inversed: true</span>
        </InvertedCard>
      </Element>
    </Provider>
  )
}
