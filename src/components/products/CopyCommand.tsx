'use client'

import { Fragment, useState } from 'react'

/** Install command with a copy button — the only client JS in the hero. */
export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="vl-cmd">
      <span className="vl-cmd-prompt" aria-hidden>
        $
      </span>
      <code className="vl-cmd-text">
        {command.split(' ').map((word, i) => (
          <Fragment key={word}>
            {i > 0 && ' '}
            <span>{word}</span>
          </Fragment>
        ))}
      </code>
      <button
        type="button"
        className="vl-cmd-copy"
        aria-label={copied ? 'Copied' : `Copy “${command}”`}
        onClick={() => {
          navigator.clipboard?.writeText(command).then(
            () => {
              setCopied(true)
              window.setTimeout(() => setCopied(false), 1600)
            },
            () => {},
          )
        }}
      >
        {copied ? 'copied' : 'copy'}
      </button>
    </div>
  )
}
