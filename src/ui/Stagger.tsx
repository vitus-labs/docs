'use client'

import './init'
import { config } from '@vitus-labs/core'
import { useReducedMotion } from '@vitus-labs/hooks'
import { kinetic, slideUp } from '@vitus-labs/kinetic'
import {
  Children,
  isValidElement,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react'
import { t } from './tokens'

/** catalog: 3-col cards, `wide` ones span two · features: 3-col hairline grid · packages: 4-col cards · tiles: 4-col hairline grid · cards: 3-col cards · pairs: 2-col cards */
type Layout = 'catalog' | 'features' | 'packages' | 'tiles' | 'cards' | 'pairs'

// Engine-agnostic styled (core's lazy delegate → styler).
const GridBox = config.styled('div')`
  display: grid;
  & > [data-stagger-item] { display: flex; flex-direction: column; min-width: 0; }
  ${({ $layout }: { $layout: Layout }) =>
    $layout === 'tiles'
      ? `
    grid-template-columns: 1fr;
    gap: 1px;
    background: ${t.border};
    border: 1px solid ${t.border};
    border-radius: ${t.rXl};
    overflow: hidden;
    @media (min-width: 560px) { grid-template-columns: repeat(2, 1fr); }
    @media (min-width: 1100px) { grid-template-columns: repeat(4, 1fr); }
  `
      : $layout === 'catalog'
        ? `
    grid-template-columns: 1fr;
    gap: 12px;
    @media (min-width: 640px) { grid-template-columns: repeat(2, 1fr); }
    @media (min-width: 1000px) {
      grid-template-columns: repeat(3, 1fr);
      & > [data-wide] { grid-column: span 2; }
    }
  `
      : $layout === 'pairs'
        ? `
    grid-template-columns: 1fr;
    gap: 12px;
    @media (min-width: 560px) { grid-template-columns: repeat(2, 1fr); }
  `
      : $layout === 'cards'
        ? `
    grid-template-columns: 1fr;
    gap: 12px;
    @media (min-width: 560px) { grid-template-columns: repeat(2, 1fr); }
    @media (min-width: 1100px) { grid-template-columns: repeat(3, 1fr); }
  `
        : $layout === 'features'
      ? `
    grid-template-columns: 1fr;
    gap: 1px;
    background: ${t.border};
    border: 1px solid ${t.border};
    border-radius: ${t.rXl};
    overflow: hidden;
    @media (min-width: 900px) { grid-template-columns: repeat(3, 1fr); }
  `
      : `
    grid-template-columns: 1fr;
    gap: 12px;
    @media (min-width: 560px) { grid-template-columns: repeat(2, 1fr); }
    @media (min-width: 900px) { grid-template-columns: repeat(4, 1fr); }
  `}
`

// kinetic stagger over the styled grid. kinetic's built-in `slideUp` (fade +
// rise, opacity/transform only) keeps kinetic-presets out of the landing
// bundle — Turbopack can't tree-shake a single-file package.
const StaggerGrid = kinetic(GridBox).preset(slideUp).stagger({ interval: 60 })

type Phase = 'static' | 'armed' | 'play'

/**
 * Scroll-triggered stagger reveal (kinetic + its built-in `slideUp` preset).
 *
 * Progressive: server HTML and the first client render are the plain,
 * visible grid (`show`, no `appear`). Only after hydration — and only when
 * the block starts below the fold and motion is allowed — is it armed
 * (items hidden by `.vl-stagger-armed`), then remounted with `appear`
 * once it scrolls into view so kinetic plays the staggered enter.
 */
export function Stagger({
  children,
  layout,
  interval = 60,
  wide,
}: {
  children: ReactNode
  layout: Layout
  interval?: number
  /** Per child: span two columns (`catalog` layout, desktop only). */
  wide?: boolean[]
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('static')

  useEffect(() => {
    const el = ref.current
    if (!el || reduced || typeof IntersectionObserver === 'undefined') return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    setPhase('armed')
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPhase('play')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    // Safety net: never leave content hidden.
    const fallback = window.setTimeout(() => setPhase('play'), 6000)
    return () => {
      io.disconnect()
      window.clearTimeout(fallback)
    }
  }, [reduced])

  const items = Children.toArray(children)
    .filter(isValidElement)
    .map((child, i) => (
      <div key={child.key ?? i} data-stagger-item="" data-wide={wide?.[i] ? '' : undefined}>
        {child}
      </div>
    ))

  return (
    <div ref={ref} className={phase === 'armed' ? 'vl-stagger-armed' : undefined}>
      <StaggerGrid
        key={phase === 'play' ? 'play' : 'static'}
        show
        appear={phase === 'play'}
        interval={interval}
        $layout={layout}
      >
        {items}
      </StaggerGrid>
    </div>
  )
}
