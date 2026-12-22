'use client'

import { Element } from '@vitus-labs/elements'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { css$, rs, themeToCss, type UI } from './rocket'
import { t } from './tokens'

export type CardVariant = 'feature' | 'package' | 'product' | 'terminal' | 'panel'

/**
 * Card — rocketstyle on Element, one `variant` dimension:
 *  feature  — tile inside the hairline features grid
 *  package  — ecosystem link card with hover lift
 *  product  — catalog card: icon, pitch, one number
 *  terminal — window chrome for code / shell output
 *  panel    — large surface (install CTA, demo stage, proof strip)
 */
export const Card = rs({ name: 'Card', component: Element })
  .attrs({
    block: true,
    direction: 'rows',
    contentDirection: 'rows',
    alignX: 'block',
    contentAlignX: 'block',
    alignY: 'top',
    contentAlignY: 'top',
  })
  .theme(
    css$({
      position: 'relative',
      overflow: 'hidden',
      color: t.fg,
      backgroundColor: t.surface,
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: t.border,
      borderRadius: t.rMd,
      textDecoration: 'none',
    }),
  )
  .variants(
    css$({
      feature: {
        height: '100%',
        gap: 16,
        padding: 40,
        borderWidth: 0,
        borderRadius: 0,
        backgroundColor: t.bg,
        transition: 'background-color .3s',
        hover: { backgroundColor: t.surface },
      },
      package: {
        height: '100%',
        gap: 6,
        padding: 20,
        cursor: 'pointer',
        transition: `border-color .2s, background-color .2s, transform .2s ${t.ease}`,
        hover: {
          borderColor: t.accent,
          backgroundColor: t.surface2,
          transform: 'translateY(-2px)',
        },
        focus: { outline: `2px solid ${t.accentText}`, outlineOffset: 2 },
      },
      product: {
        height: '100%',
        gap: 16,
        padding: 28,
        borderRadius: t.rLg,
        cursor: 'pointer',
        transition: `border-color .2s, background-color .2s, transform .2s ${t.ease}`,
        hover: {
          borderColor: t.accent,
          backgroundColor: t.surface2,
          transform: 'translateY(-2px)',
        },
        focus: { outline: `2px solid ${t.accentText}`, outlineOffset: 2 },
      },
      terminal: {
        backgroundColor: t.bg,
        fontFamily: t.mono,
        fontSize: 13,
        minWidth: 0,
      },
      panel: {
        padding: { xs: 24, md: 48, lg: 64 },
        borderRadius: t.rXl,
      },
    }),
  )
  .styles(themeToCss) as unknown as UI<{ variant?: CardVariant; href?: string }>

/** Card rendered as a link — next/link for internal routes. */
export function CardLink({
  href,
  children,
  variant = 'package',
}: {
  href: string
  children: ReactNode
  variant?: CardVariant
}) {
  const internal = href.startsWith('/')
  return (
    <Card
      tag={(internal ? Link : 'a') as unknown as string}
      href={href}
      variant={variant}
      className="vl-card-link"
    >
      {children}
    </Card>
  )
}
