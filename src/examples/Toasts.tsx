'use client'

import './init'
import { kinetic, slideUp } from '@vitus-labs/kinetic'
import { styled } from '@vitus-labs/styler'
import { useCallback, useEffect, useRef, useState } from 'react'

const MESSAGES = ['Saved', 'Link copied', 'Invite sent', 'Build finished']

const Stack = styled('ol')`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 176px;
  margin: 0;
  padding: 0;
  list-style: none;
`

const Toast = styled('li')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 6px 6px 14px;
  border: 1px solid var(--vl-border);
  border-radius: 12px;
  background: var(--vl-surface-2);
  font-size: 14px;
`

const Button = styled('button')`
  padding: 8px 14px;
  border: 1px solid var(--vl-border);
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  &:hover { border-color: var(--vl-accent); }
  &:focus-visible { outline: 2px solid var(--vl-accent-text); outline-offset: 2px; }
`

// New keys animate in, removed keys animate out and then unmount.
const ToastList = kinetic(Stack).preset(slideUp).group()

export function Toasts() {
  const [toasts, setToasts] = useState([{ id: 0, text: 'Add a few more' }])
  const nextId = useRef(1)
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>())

  const dismiss = useCallback((id: number) => {
    setToasts((all) => all.filter((toast) => toast.id !== id))
  }, [])

  const notify = () => {
    const id = nextId.current++
    setToasts((all) => [...all.slice(-2), { id, text: MESSAGES[id % MESSAGES.length] }])
    const timer = setTimeout(() => {
      timers.current.delete(timer)
      dismiss(id)
    }, 4000)
    timers.current.add(timer)
  }

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  return (
    <div style={{ width: 'min(100%, 320px)' }}>
      <ToastList aria-live="polite">
        {toasts.map((toast) => (
          <Toast key={toast.id}>
            {toast.text}
            <Button onClick={() => dismiss(toast.id)} aria-label={`Dismiss: ${toast.text}`}>
              ✕
            </Button>
          </Toast>
        ))}
      </ToastList>
      <Button onClick={notify} style={{ marginTop: 12 }}>
        Show a toast
      </Button>
    </div>
  )
}
