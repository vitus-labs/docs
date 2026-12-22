import { GlyphShapes } from '@/components/brand/Glyph'
import { glyphOf } from '@/lib/brand'

/** Post artwork: its idea in a few characters, signed with the mark of the package it is about. */
export function Cover({ mark, figure, className = '' }: { mark: string; figure?: string; className?: string }) {
  return (
    <span className={`vl-cover ${figure ? 'has-figure' : ''} ${className}`} aria-hidden>
      {figure && <span className="vl-cover-figure">{figure}</span>}
      <svg viewBox="0 0 100 100">
        <GlyphShapes glyph={glyphOf(mark)} />
      </svg>
    </span>
  )
}
