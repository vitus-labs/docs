import { GlyphShapes } from '@/components/brand/Glyph'
import { COLORS, type Glyph, MARK } from '@/lib/brand'
import { facts } from '@/lib/facts'

// Share cards (1200 × 630), drawn by next/og at build time: dark, because most
// feeds are white, with a headline that can be read at phone size.

const SURFACE = '#14161a'
const MUTED = '#a8a69c'
const BORDER = '#2e3138'

const ACCENT = { acid: COLORS.acid, cobalt: '#5b74ff', signal: COLORS.signal, none: COLORS.paper } as const

function Drawing({ glyph, size }: { glyph: Glyph; size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 100 100">
      {GlyphShapes({ glyph, fg: COLORS.paper, accent: ACCENT[glyph.accent] })}
    </svg>
  )
}

const row = { display: 'flex', alignItems: 'center' } as const
const mono = { fontFamily: 'monospace', letterSpacing: '0.08em' } as const

/** Headline split on `accent`, word by word so long titles wrap. Called as a function: next/og can't draw a component that returns a list. */
function words(title: string, accent?: string) {
  const at = accent ? title.lastIndexOf(accent) : -1
  const end = at + (accent?.length ?? 0)
  let position = 0
  return title.split(' ').map((word) => {
    const start = position
    position += word.length + 1
    const on = at >= 0 && start >= at && start < end
    return (
      <span key={start} style={{ display: 'flex', marginRight: '0.24em', color: on ? COLORS.acid : COLORS.paper }}>
        {word}
      </span>
    )
  })
}

export type ShareProps = {
  eyebrow: string
  title: string
  accent?: string
  glyph?: Glyph
  /** Small facts under the headline. */
  pills?: string[]
}

export function ShareCard({ eyebrow, title, accent, glyph = MARK, pills }: ShareProps) {
  const fontSize = title.length > 52 ? 64 : title.length > 34 ? 74 : 92
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '56px 72px',
        background: COLORS.ink,
        color: COLORS.paper,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -260,
          right: -260,
          width: 900,
          height: 900,
          borderRadius: '50%',
          background: `radial-gradient(circle at 30% 30%, ${COLORS.acid} 0%, transparent 55%), radial-gradient(circle at 70% 60%, ${COLORS.cobalt} 0%, transparent 50%)`,
          opacity: 0.2,
          filter: 'blur(48px)',
          display: 'flex',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(to right, ${BORDER} 1px, transparent 1px), linear-gradient(to bottom, ${BORDER} 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
          opacity: 0.3,
          display: 'flex',
          maskImage: 'radial-gradient(ellipse 90% 80% at 90% 10%, black 0%, transparent 70%)',
        }}
      />

      <div style={{ ...row, justifyContent: 'space-between' }}>
        <div style={{ ...row, gap: 14 }}>
          <Drawing glyph={MARK} size={48} />
          <div style={{ ...row, fontSize: 28 }}>
            vitus<span style={{ color: COLORS.acid, margin: '0 3px', display: 'flex' }}>·</span>labs
          </div>
        </div>
        <div style={{ ...row, ...mono, fontSize: 18, color: MUTED }}>{eyebrow.toUpperCase()}</div>
      </div>

      <div style={{ ...row, justifyContent: 'space-between', gap: 48 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32, width: 730 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', fontSize, lineHeight: 1.04, letterSpacing: '-0.04em' }}>
            {words(title, accent)}
          </div>
          {pills && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {pills.map((pill) => (
                <div
                  key={pill}
                  style={{
                    ...row,
                    padding: '12px 20px',
                    borderRadius: 999,
                    border: `1px solid ${BORDER}`,
                    background: SURFACE,
                    fontSize: 22,
                  }}
                >
                  {pill}
                </div>
              ))}
            </div>
          )}
        </div>
        <div
          style={{
            ...row,
            justifyContent: 'center',
            width: 268,
            height: 268,
            flexShrink: 0,
            borderRadius: 48,
            border: `1px solid ${BORDER}`,
            background: SURFACE,
          }}
        >
          <Drawing glyph={glyph} size={188} />
        </div>
      </div>

      <div
        style={{
          ...row,
          ...mono,
          justifyContent: 'space-between',
          fontSize: 18,
          color: MUTED,
          paddingTop: 24,
          borderTop: `1px solid ${BORDER}`,
        }}
      >
        <span style={{ display: 'flex' }}>vitus-labs.com</span>
        <span style={{ display: 'flex' }}>OPEN SOURCE · MIT · v{facts.version}</span>
      </div>
    </div>
  )
}
