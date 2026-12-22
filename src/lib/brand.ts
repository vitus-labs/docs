// The one place for the logo and brand colours. The site header, the package
// marks, the share images, the app icons (scripts/brand-assets.mjs) and /brand
// all read from here. Glyph geometry is the same as in ui-system's
// scripts/generate-package-logos.mjs, which draws the README logos.

export const COLORS = {
  ink: '#0a0b0d',
  paper: '#f1efe7',
  acid: '#c8ff3a',
  /** Acid on a light background. */
  acidDeep: '#8fb81e',
  cobalt: '#2f4dff',
  signal: '#ff5630',
} as const

/** One shape on a 100 × 100 grid. `a` paints it in the accent colour. */
export type Shape = { a?: true } & (
  | { path: string }
  | { rect: [x: number, y: number, w: number, h: number, r?: number] }
  | { circle: [cx: number, cy: number, r: number] }
  | { ring: [cx: number, cy: number, r: number, width: number] }
  | { stroke: string; width: number }
  | { frame: true }
)

export type Accent = 'acid' | 'cobalt' | 'signal' | 'none'
export type Glyph = { accent: Accent; shapes: Shape[] }

/** The Vitus Labs mark: three layers that narrow to one point. */
export const MARK: Glyph = {
  accent: 'acid',
  shapes: [
    { path: 'M8 18 L92 18 L74 44 L26 44 Z' },
    { path: 'M26 50 L74 50 L60 72 L40 72 Z' },
    { path: 'M40 78 L60 78 L50 94 Z', a: true },
  ],
}

/** Product id (content/products) → mark. */
export const GLYPHS: Record<string, Glyph> = {
  'ui-system': MARK,
  styler: {
    accent: 'cobalt',
    shapes: [
      { path: 'M22 40 L51 40 L43 64 L22 64 Z' },
      { path: 'M59 40 L80 40 L80 64 L51 64 Z' },
      { path: 'M54 36 L59 36 L49 68 L44 68 Z', a: true },
    ],
  },
  core: {
    accent: 'cobalt',
    shapes: [{ rect: [22, 38, 56, 15] }, { path: 'M30 59 L70 59 L62 74 L38 74 Z' }, { rect: [42, 80, 16, 7], a: true }],
  },
  connectors: { accent: 'cobalt', shapes: [{ frame: true }, { path: 'M43 42 L57 42 L50 58 Z', a: true }] },
  attrs: { accent: 'none', shapes: [{ rect: [25, 35, 37, 15, 5] }, { rect: [48, 51, 37, 15, 5] }] },
  elements: {
    accent: 'none',
    shapes: [
      { rect: [26, 26, 20, 20] },
      { path: 'M56 26 L76 26 L66 46 Z' },
      { circle: [36, 64, 10] },
      { rect: [56, 56, 20, 16] },
    ],
  },
  unistyle: { accent: 'none', shapes: [{ ring: [50, 50, 28, 6] }, { rect: [38, 44, 24, 5, 2] }, { rect: [38, 52, 24, 5, 2] }] },
  coolgrid: {
    accent: 'none',
    shapes: [{ rect: [22, 28, 3, 44, 1] }, { rect: [31, 28, 46, 14] }, { rect: [31, 46, 34, 14] }, { rect: [31, 64, 22, 14] }],
  },
  hooks: { accent: 'none', shapes: [{ rect: [27, 42, 12, 16] }, { rect: [44, 42, 12, 16] }, { rect: [61, 42, 12, 16] }] },
  kinetic: {
    accent: 'signal',
    shapes: [
      { path: 'M38 44 L74 44 L66 60 L30 60 Z' },
      { path: 'M27 44 L33 44 L25 60 L19 60 Z', a: true },
      { path: 'M16 44 L20 44 L12 60 L8 60 Z', a: true },
    ],
  },
  rocketstyle: {
    accent: 'acid',
    shapes: [
      { path: 'M50 16 L63 38 L37 38 Z', a: true },
      { path: 'M40 44 L60 44 L67 64 L33 64 Z' },
      { path: 'M27 70 L73 70 L82 90 L18 90 Z' },
    ],
  },
  rocketstories: {
    accent: 'acid',
    shapes: [
      { path: 'M50 30 L60 46 L40 46 Z', a: true },
      { path: 'M42 50 L58 50 L63 66 L37 66 Z' },
      { stroke: 'M20 33 L20 20 L33 20', width: 5 },
      { stroke: 'M80 33 L80 20 L67 20', width: 5 },
      { stroke: 'M20 67 L20 80 L33 80', width: 5 },
      { stroke: 'M80 67 L80 80 L67 80', width: 5 },
    ],
  },
  // Developer tools: drawn for the site in the same geometry.
  'tools-rolldown': {
    accent: 'acid',
    shapes: [
      { rect: [22, 22, 14, 14] },
      { rect: [43, 22, 14, 14] },
      { rect: [64, 22, 14, 14] },
      { path: 'M22 42 L78 42 L62 62 L38 62 Z' },
      { rect: [38, 68, 24, 10], a: true },
    ],
  },
  'tools-vitest': { accent: 'acid', shapes: [{ path: 'M20 50 L32 38 L46 52 L68 26 L80 38 L46 76 Z' }, { circle: [74, 68, 7], a: true }] },
  'tools-storybook': { accent: 'acid', shapes: [{ rect: [26, 20, 48, 60, 4] }, { path: 'M54 20 L66 20 L66 46 L60 40 L54 46 Z', a: true }] },
  'tools-atlas': {
    accent: 'acid',
    shapes: [
      { stroke: 'M50 30 L28 70', width: 5 },
      { stroke: 'M50 30 L72 70', width: 5 },
      { circle: [50, 28, 11] },
      { circle: [27, 72, 11] },
      { circle: [73, 72, 11], a: true },
    ],
  },
  'tools-mcp': {
    accent: 'acid',
    shapes: [{ rect: [36, 16, 7, 16, 2] }, { rect: [57, 16, 7, 16, 2] }, { path: 'M24 36 L76 36 L68 60 L32 60 Z' }, { rect: [46, 64, 8, 20, 2], a: true }],
  },
}

export const glyphOf = (id: string): Glyph => GLYPHS[id] ?? MARK

/** Shapes → SVG markup, for files (the app icons, the logo downloads). */
export const glyphSvg = ({ shapes }: Glyph, fg: string, accent: string): string =>
  shapes
    .map((s) => {
      const color = s.a ? accent : fg
      if ('path' in s) return `<path d="${s.path}" fill="${color}"/>`
      if ('rect' in s) return `<rect x="${s.rect[0]}" y="${s.rect[1]}" width="${s.rect[2]}" height="${s.rect[3]}" rx="${s.rect[4] ?? 3}" fill="${color}"/>`
      if ('circle' in s) return `<circle cx="${s.circle[0]}" cy="${s.circle[1]}" r="${s.circle[2]}" fill="${color}"/>`
      if ('ring' in s) return `<circle cx="${s.ring[0]}" cy="${s.ring[1]}" r="${s.ring[2]}" fill="none" stroke="${color}" stroke-width="${s.ring[3]}"/>`
      if ('stroke' in s) return `<path d="${s.stroke}" fill="none" stroke="${color}" stroke-width="${s.width}" stroke-linecap="square"/>`
      return `<rect x="22" y="22" width="56" height="56" rx="12" fill="none" stroke="${color}" stroke-width="6"/>`
    })
    .join('')
