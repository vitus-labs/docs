'use client'

import { Element } from '@vitus-labs/elements'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { css$, rs, themeToCss, type UI } from './rocket'
import { t } from './tokens'

export type ButtonState = 'primary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

/**
 * Brand button — rocketstyle on Element.
 * Dimensions: state (primary | outline | ghost) × size (sm | md | lg).
 */
export const Button = rs({ name: 'Button', component: Element })
  .attrs({
    tag: 'button',
    direction: 'inline',
    contentDirection: 'inline',
    alignY: 'center',
    contentAlignY: 'center',
    gap: 8,
  })
  .theme(
    css$({
      fontFamily: t.display,
      fontWeight: 500,
      lineHeight: 1,
      borderRadius: 999,
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: t.border,
      backgroundColor: 'transparent',
      color: t.fg,
      cursor: 'pointer',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
      gap: 8,
      transition: `background-color .18s ease, border-color .18s ease, transform .18s ${t.ease}`,
      hover: { backgroundColor: t.surface2, transform: 'translateY(-1px)' },
      focus: { outline: `2px solid ${t.accentText}`, outlineOffset: 2 },
    }),
  )
  .states(
    css$({
      primary: {
        backgroundColor: t.accent,
        borderColor: t.accent,
        color: t.ink,
        hover: { backgroundColor: t.accentHover },
      },
      outline: {},
      ghost: {
        borderColor: 'transparent',
        hover: { backgroundColor: t.surface },
      },
    }),
  )
  .sizes(
    css$({
      sm: { fontSize: 13, paddingX: 14, paddingY: 9 },
      md: { fontSize: 15, paddingX: 22, paddingY: 14 },
      lg: { fontSize: 17, paddingX: 28, paddingY: 17 },
    }),
  )
  .variants(css$({ mono: { fontFamily: t.mono } }))
  .styles(themeToCss) as unknown as UI<{
  state?: ButtonState
  size?: ButtonSize
  variant?: 'mono'
  href?: string
}>

/** Button rendered as a link — next/link for internal routes, <a> otherwise. */
export function ButtonLink({
  href,
  children,
  state = 'outline',
  size = 'md',
  mono,
}: {
  href: string
  children: ReactNode
  state?: ButtonState
  size?: ButtonSize
  mono?: boolean
}) {
  const internal = href.startsWith('/') && !href.endsWith('.txt')
  return (
    <Button
      tag={(internal ? Link : 'a') as unknown as string}
      href={href}
      state={state}
      size={size}
      variant={mono ? 'mono' : undefined}
    >
      {children}
    </Button>
  )
}
