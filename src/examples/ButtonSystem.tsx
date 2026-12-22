'use client'

import './init'
import { Element } from '@vitus-labs/elements'
import { rocketstyle } from '@vitus-labs/rocketstyle'
import { makeItResponsive, styles } from '@vitus-labs/unistyle'
import { useState } from 'react'

const Button = rocketstyle()({ name: 'Button', component: Element })
  .attrs<{ onClick?: () => void }>({ tag: 'button' })
  .theme({
    fontWeight: 600,
    lineHeight: 1,
    borderRadius: 10,
    border: '1px solid transparent',
    cursor: 'pointer',
    transition: 'filter 150ms, transform 150ms',
  })
  .states({
    primary: { backgroundColor: 'var(--vl-accent)', color: '#0a0b0d' },
    neutral: { backgroundColor: 'var(--vl-surface-2)', color: 'var(--vl-fg)', borderColor: 'var(--vl-border)' },
    danger: { backgroundColor: '#d93a14', color: '#fff' },
  })
  .sizes({
    sm: { fontSize: 13, paddingX: 12, paddingY: 8 },
    md: { fontSize: 15, paddingX: 18, paddingY: 12 },
    lg: { fontSize: 17, paddingX: 24, paddingY: 16 },
  })
  .styles(
    (css) => css`
      ${({ $rocketstyle }) => makeItResponsive({ theme: $rocketstyle, styles, css })};
      &:hover { filter: brightness(1.08); }
      &:active { transform: scale(0.98); }
      &:focus-visible { outline: 2px solid var(--vl-accent-text); outline-offset: 2px; }
    `,
  )

const STATES = ['primary', 'neutral', 'danger'] as const
const SIZES = ['sm', 'md', 'lg'] as const

export function ButtonSystem() {
  const [last, setLast] = useState('nothing yet')

  return (
    <Element css="gap: 16px;">
      {STATES.map((state) => (
        <Element key={state} contentDirection="inline" css="gap: 10px; flex-wrap: wrap;">
          {SIZES.map((size) => (
            <Button key={size} state={state} size={size} onClick={() => setLast(`${state} ${size}`)}>
              {state}
            </Button>
          ))}
        </Element>
      ))}
      <small aria-live="polite">Clicked: {last}</small>
    </Element>
  )
}
