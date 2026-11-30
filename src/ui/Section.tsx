'use client'

import type { ReactNode } from 'react'
import { Container } from './Grid'

const GUTTER = 'padding-left: clamp(16px, 4vw, 64px); padding-right: clamp(16px, 4vw, 64px);'

/** Page section — coolgrid Container (max 1440 @ xl) with brand gutters. */
export function Section({
  id,
  children,
  spacing = 'md',
}: {
  id?: string
  children: ReactNode
  spacing?: 'none' | 'md'
}) {
  return (
    <Container
      component={"section" as never}
      id={id}
      gap={24}
      css={`${GUTTER} position: relative; ${
        spacing === 'md' ? 'padding-top: 80px; padding-bottom: 80px;' : ''
      }`}
    >
      {children}
    </Container>
  )
}
