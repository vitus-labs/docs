'use client'

import { Text as VLText } from '@vitus-labs/elements'
import { css$, rs, themeToCss, type UI } from './rocket'
import { t } from './tokens'

const emphasis = `
  & em { font-style: italic; font-weight: 300; color: ${t.accentTextLg}; }
  & strong { color: ${t.fg}; font-weight: 500; }
`
const withEmphasis = (css: (...a: any[]) => any) => css`
  ${themeToCss(css)};
  ${emphasis};
`

// Note: rocketstyle emits doubled-class selectors, so the elements `css`
// extension can't override a value set in a theme. Margins are therefore
// left out of the themes (reset by a zero-specificity :where() rule in
// global.css) so call-sites can space things with `css`.

/** Headings — `size` picks the scale; the tag is set per call-site. */
export const Heading = rs({ name: 'Heading', component: VLText })
  .attrs({ tag: 'h2' })
  .theme(
    css$({ fontFamily: t.display, fontWeight: 500, color: t.fg }),
  )
  .sizes(
    css$({
      section: {
        fontSize: 'clamp(36px, 4.5vw, 64px)',
        letterSpacing: '-0.035em',
        lineHeight: 1,
        maxWidth: '14ch',
      },
      display: {
        fontSize: 'clamp(48px, 6.5vw, 96px)',
        letterSpacing: '-0.04em',
        lineHeight: 0.94,
      },
      block: {
        fontSize: 'clamp(30px, 3.5vw, 48px)',
        letterSpacing: '-0.03em',
        lineHeight: 1.05,
      },
      card: { fontSize: 22, letterSpacing: '-0.015em', lineHeight: 1.2 },
      item: { fontSize: 15, lineHeight: 1.3 },
    }),
  )
  .styles(withEmphasis) as unknown as UI<{
  size?: 'section' | 'display' | 'block' | 'card' | 'item'
}>

/** Mono, uppercase kicker above headings. */
export const Eyebrow = rs({ name: 'Eyebrow', component: VLText })
  .attrs({ tag: 'p' })
  .theme(
    css$({
      fontFamily: t.mono,
      fontSize: 12,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: t.accentText,
    }),
  )
  .states(
    css$({
      accent: {},
      muted: { color: t.muted, fontSize: 11, letterSpacing: '0.14em' },
    }),
  )
  .styles(themeToCss) as unknown as UI<{ state?: 'accent' | 'muted' }>

/** Body copy. */
export const Lead = rs({ name: 'Lead', component: VLText })
  .attrs({ tag: 'p' })
  .theme(
    css$({ fontFamily: t.display, color: t.muted, lineHeight: 1.55 }),
  )
  .sizes(
    css$({
      md: { fontSize: 15 },
      xl: { fontSize: 20, lineHeight: 1.5, maxWidth: 580 },
      lg: { fontSize: 17, maxWidth: 480 },
      sm: { fontSize: 13, lineHeight: 1.45 },
    }),
  )
  .styles(withEmphasis) as unknown as UI<{ size?: 'xl' | 'lg' | 'md' | 'sm' }>

/** Inline mono label (package names, meta rows). */
export const Mono = rs({ name: 'Mono', component: VLText })
  .attrs({ tag: 'span' })
  .theme(css$({ fontFamily: t.mono, fontSize: 14, color: t.fg }))
  .states(
    css$({
      default: {},
      accent: { color: t.accentText },
      glyph: { color: t.accentTextLg, fontSize: 24, lineHeight: 1 },
      muted: {
        color: t.muted,
        fontSize: 11,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
      },
    }),
  )
  .styles(themeToCss) as unknown as UI<{ state?: 'default' | 'accent' | 'glyph' | 'muted' }>
