'use client'

import { Element } from '@vitus-labs/elements'
import { css$, rs, themeToCss, type UI } from './rocket'
import { t } from './tokens'

/** Horizontal size bar for the proof strip; width comes in via `style`. */
export const Bar = rs({ name: 'Bar', component: Element })
  .attrs({ block: true })
  .theme(
    css$({
      height: 10,
      borderRadius: 999,
      backgroundColor: t.border,
    }),
  )
  .states(
    css$({
      self: {
        backgroundColor: t.accent,
        boxShadow: `0 0 24px color-mix(in srgb, ${t.accent} 45%, transparent)`,
      },
      other: {},
    }),
  )
  .styles(themeToCss) as unknown as UI<{ state?: 'self' | 'other' }>
