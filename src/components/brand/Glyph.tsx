import { type Accent, type Glyph, glyphOf } from '@/lib/brand'

const ACCENT: Record<Accent, string> = {
  acid: 'var(--vl-accent)',
  cobalt: 'var(--vl-cobalt-mark)',
  signal: 'var(--vl-signal)',
  none: 'currentColor',
}

/** Draws a brand glyph. Colours can be fixed for share images, which have no CSS variables. */
export function GlyphShapes({ glyph, fg = 'currentColor', accent }: { glyph: Glyph; fg?: string; accent?: string }) {
  return glyph.shapes.map((s, i) => {
    const color = s.a ? (accent ?? ACCENT[glyph.accent]) : fg
    const key = `${i}`
    if ('path' in s) return <path key={key} d={s.path} fill={color} />
    if ('rect' in s) {
      const [x, y, width, height, r = 3] = s.rect
      return <rect key={key} x={x} y={y} width={width} height={height} rx={r} fill={color} />
    }
    if ('circle' in s) return <circle key={key} cx={s.circle[0]} cy={s.circle[1]} r={s.circle[2]} fill={color} />
    if ('ring' in s)
      return <circle key={key} cx={s.ring[0]} cy={s.ring[1]} r={s.ring[2]} fill="none" stroke={color} strokeWidth={s.ring[3]} />
    if ('stroke' in s)
      return <path key={key} d={s.stroke} fill="none" stroke={color} strokeWidth={s.width} strokeLinecap="square" />
    return <rect key={key} x={22} y={22} width={56} height={56} rx={12} fill="none" stroke={color} strokeWidth={6} />
  })
}

/** The official mark of a product, by product id. */
export function PackageMark({ id, size = 24 }: { id: string; size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
      <GlyphShapes glyph={glyphOf(id)} />
    </svg>
  )
}
