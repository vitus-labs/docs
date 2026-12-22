'use client'

import './init'
import { Overlay } from '@vitus-labs/elements'
import { styled } from '@vitus-labs/styler'
import { useState } from 'react'

const Button = styled('button')`
  padding: 10px 16px;
  border: 1px solid ${({ $main }) => ($main ? 'transparent' : 'var(--vl-border)')};
  border-radius: 10px;
  background: ${({ $main }) => ($main ? 'var(--vl-accent)' : 'transparent')};
  color: ${({ $main }) => ($main ? '#0a0b0d' : 'var(--vl-fg)')};
  font: inherit;
  cursor: pointer;
  &:focus-visible { outline: 2px solid var(--vl-accent-text); outline-offset: 2px; }
`

const Dialog = styled('div')`
  z-index: 60;
  width: min(92vw, 380px);
  padding: 24px;
  border: 1px solid var(--vl-border);
  border-radius: 18px;
  background: var(--vl-surface);
  color: var(--vl-fg);
  box-shadow: 0 0 0 100vmax rgb(0 0 0 / 0.55);
  & h3 { margin: 0 0 8px; font-size: 19px; }
  & p { margin: 0 0 16px; font-size: 14px; line-height: 1.55; color: var(--vl-fg-muted); }
  & input {
    width: 100%;
    margin-bottom: 16px;
    padding: 10px 12px;
    border: 1px solid var(--vl-border);
    border-radius: 10px;
    background: var(--vl-bg);
    color: inherit;
    font: inherit;
  }
  & footer { display: flex; justify-content: flex-end; gap: 8px; }
`

export function ModalDialog() {
  const [name, setName] = useState('My project')
  const [draft, setDraft] = useState(name)

  return (
    <div>
      {/* type="modal" adds focus handling, the scroll lock and role="dialog". */}
      <Overlay
        type="modal"
        alignX="center"
        alignY="center"
        closeOn="clickOutsideContent"
        onOpen={() => setDraft(name)}
        trigger={<Button type="button" $main>Rename project</Button>}
      >
        {({ ref, id, role, 'aria-modal': modal, hideContent }: any) => (
          <Dialog ref={ref} id={id} role={role} aria-modal={modal} aria-labelledby="rename-title">
            <h3 id="rename-title">Rename project</h3>
            <p>Focus is already in the field. Escape or a click outside closes this.</p>
            <input aria-label="Project name" value={draft} onChange={(e) => setDraft(e.target.value)} />
            <footer>
              <Button type="button" onClick={hideContent}>Cancel</Button>
              <Button type="button" $main onClick={() => { setName(draft); hideContent() }}>Save</Button>
            </footer>
          </Dialog>
        )}
      </Overlay>
      <p>Current name: {name}</p>
    </div>
  )
}
