'use client'

import { type MouseEvent, useState } from 'react'

/** Copies the code block of the window it sits in (read from the DOM, so the source isn't sent twice). */
export function CopyCode({ name }: { name: string }) {
  const [copied, setCopied] = useState(false)
  const copy = (event: MouseEvent<HTMLButtonElement>) => {
    const code = event.currentTarget.closest('.vl-codewin')?.querySelector('pre')?.textContent
    if (!code) return
    navigator.clipboard?.writeText(code).then(
      () => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1600)
      },
      () => {},
    )
  }
  return (
    <button type="button" className="vl-cmd-copy" aria-label={copied ? 'Copied' : `Copy ${name}`} onClick={copy}>
      {copied ? 'copied' : 'copy'}
    </button>
  )
}
