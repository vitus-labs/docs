'use client'

import './init'
import { kinetic } from '@vitus-labs/kinetic'
import { styled } from '@vitus-labs/styler'
import { useId, useState } from 'react'

const QUESTIONS = [
  { q: 'Do I need all the packages?', a: 'No. Every package installs on its own. This accordion uses two: styler and kinetic.' },
  { q: 'What happens if I click mid-animation?', a: 'The panel turns around from the height it has reached. It does not jump to the start.' },
  { q: 'And with reduced motion?', a: 'The panel opens at once. The lifecycle callbacks still run.' },
]

const Item = styled('div')`
  border-bottom: 1px solid var(--vl-border);
`

const Question = styled('button')`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  padding: 16px 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  & span { color: var(--vl-accent-text); transition: rotate 250ms ease; }
  &[aria-expanded='true'] span { rotate: 45deg; }
  &:focus-visible { outline: 2px solid var(--vl-accent-text); outline-offset: 2px; }
`

const Answer = styled('p')`
  margin: 0;
  padding: 0 32px 16px 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vl-fg-muted);
`

// Measures its content, animates the height, then sets it to `auto`.
const Panel = kinetic('div').collapse({ transition: 'height 250ms ease' })

export function Accordion() {
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()

  return (
    <div style={{ width: '100%', minHeight: 270 }}>
      {QUESTIONS.map(({ q, a }, i) => (
        <Item key={q}>
          <Question
            id={`${id}-q${i}`}
            aria-expanded={open === i}
            aria-controls={`${id}-a${i}`}
            onClick={() => setOpen(open === i ? null : i)}
          >
            {q} <span aria-hidden>+</span>
          </Question>
          <Panel show={open === i} id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`}>
            <Answer>{a}</Answer>
          </Panel>
        </Item>
      ))}
    </div>
  )
}
