import dynamic from 'next/dynamic'
import type { ComponentType } from 'react'

// Live islands, one chunk each: a product page only loads the demo it
// renders. Still server-rendered (no layout shift); hydrated on load.
export const DEMOS: Record<string, ComponentType<{ sourceHtml: string }>> = {
  styler: dynamic(() => import('./StylerDemo').then((m) => m.StylerDemo)),
  rocketstyle: dynamic(() => import('./RocketstyleDemo').then((m) => m.RocketstyleDemo)),
  kinetic: dynamic(() => import('./KineticDemo').then((m) => m.KineticDemo)),
  hooks: dynamic(() => import('./HooksDemo').then((m) => m.HooksDemo)),
  elements: dynamic(() => import('./ElementsDemo').then((m) => m.ElementsDemo)),
  coolgrid: dynamic(() => import('./CoolgridDemo').then((m) => m.CoolgridDemo)),
}
