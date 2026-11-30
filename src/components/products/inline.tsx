import { Fragment, type ReactNode } from 'react'

// Tiny inline formatter for product copy: `code` and **strong** only.
// Content is our own JSON, but nothing here renders raw HTML anyway.
const TOKEN = /(`[^`]+`|\*\*[^*]+\*\*)/g

export function Inline({ text }: { text: string }): ReactNode {
  const parts = text.split(TOKEN)
  return parts.map((part, i) => {
    const key = `${i}-${part.length}`
    if (part.startsWith('`') && part.endsWith('`') && part.length > 1)
      return <code key={key}>{part.slice(1, -1)}</code>
    if (part.startsWith('**') && part.endsWith('**') && part.length > 3)
      return <strong key={key}>{part.slice(2, -2)}</strong>
    return <Fragment key={key}>{part}</Fragment>
  })
}

/** Title with its accent substring wrapped in <em> (italic lime via Heading). */
export function Accented({ title, accent }: { title: string; accent?: string }): ReactNode {
  if (!accent) return title
  const at = title.lastIndexOf(accent)
  if (at < 0) return title
  return (
    <>
      {title.slice(0, at)}
      <em>{accent}</em>
      {title.slice(at + accent.length)}
    </>
  )
}

/** Plain-text version of a formatted string (metadata, llms.txt). */
export const plain = (text: string) => text.replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1')
