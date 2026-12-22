'use client'

import { useTheme } from 'next-themes'
import { type ComponentProps, useEffect, useRef, useState } from 'react'
import { LiveEditor, LiveError, LivePreview, LiveProvider } from 'react-live'
import { darkPalette, lightPalette, type Palette } from './docs/shiki-themes'
import { liveScope } from './live-scope'

interface LiveCodeProps {
  code: string
  scope?: Record<string, unknown>
  noInline?: boolean
}

// The docs code theme for react-live's Prism tokens, so an editable block
// looks like the static ones around it.
const editorTheme = (p: Palette): ComponentProps<typeof LiveProvider>['theme'] => ({
  plain: { color: p.fg, backgroundColor: p.bg },
  styles: [
    { types: ['comment'], style: { color: p.cm, fontStyle: 'italic' } },
    { types: ['punctuation', 'operator'], style: { color: p.punct } },
    { types: ['keyword', 'boolean', 'interpolation-punctuation'], style: { color: p.kw } },
    { types: ['string', 'attr-value', 'url'], style: { color: p.str } },
    { types: ['number', 'constant', 'unit', 'color'], style: { color: p.num } },
    { types: ['function'], style: { color: p.fn } },
    { types: ['class-name', 'maybe-class-name', 'builtin'], style: { color: p.ty } },
    { types: ['tag', 'selector'], style: { color: p.tag } },
    { types: ['attr-name'], style: { color: p.attr, fontStyle: 'italic' } },
    { types: ['property'], style: { color: p.prop } },
  ],
})
const DARK = editorTheme(darkPalette)
const LIGHT = editorTheme(lightPalette)

export function LiveCode({ code, scope: extraScope, noInline }: LiveCodeProps) {
  const { resolvedTheme } = useTheme()
  // Avoid SSR/CSR theme flash — render with a deterministic fallback until
  // next-themes resolves the theme on the client.
  const [mounted, setMounted] = useState(false)
  const editor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    // react-live gives no access to its editable <pre>, which has no role or
    // name of its own.
    const pre = editor.current?.querySelector('pre')
    pre?.setAttribute('role', 'textbox')
    pre?.setAttribute('aria-multiline', 'true')
    pre?.setAttribute('aria-label', 'Example code, editable')
    pre?.setAttribute('tabindex', '0')
  }, [])

  return (
    <LiveProvider
      code={code.trim()}
      scope={{ ...liveScope, ...extraScope }}
      noInline={noInline}
      theme={mounted && resolvedTheme === 'dark' ? DARK : LIGHT}
    >
      <div className="not-prose my-6 overflow-hidden rounded-xl border border-fd-border">
        <div className="border-b border-fd-border bg-fd-card p-4">
          <LivePreview />
        </div>
        <div
          ref={editor}
          className="max-h-[300px] overflow-auto [font-family:var(--vl-font-mono)] text-[13px] has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-(--vl-accent-text) [&_pre]:!p-4 [&_.token-line]:leading-6"
        >
          {/* tabMode="focus": Tab leaves the editor instead of indenting, so
              keyboard users aren't stuck in it. */}
          <LiveEditor tabMode="focus" />
        </div>
        <LiveError className="border-t border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/30 dark:text-red-400" />
      </div>
    </LiveProvider>
  )
}
