import { highlight } from 'fumadocs-core/highlight'
import { type ComponentProps, isValidElement } from 'react'
import { vitusDark, vitusLight } from './shiki-themes'

/** A code block of a changelog, in the colours of the docs. */
export async function ReleaseCode({ children, ...props }: ComponentProps<'pre'>) {
  const code = isValidElement<{ className?: string; children?: unknown }>(children) ? children.props : {}
  const lang = /language-(\w+)/.exec(code.className ?? '')?.[1] ?? 'text'
  // Changesets turns #123 into a link everywhere, but code can't have links.
  const text = String(code.children ?? '').replace(/\[(#\d+)\]\(https?:[^)]+\)/g, '$1').trimEnd()

  return highlight(text, {
    lang,
    themes: { light: vitusLight, dark: vitusDark },
    defaultColor: false,
    components: {
      pre: ({ className, ...shiki }) => (
        <pre
          {...props}
          {...shiki}
          tabIndex={0}
          className={`${className} not-prose my-3 rounded-lg border border-fd-border bg-fd-card px-4 py-3 font-mono leading-relaxed overflow-x-auto`}
        />
      ),
    },
  })
}
