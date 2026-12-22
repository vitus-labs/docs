import type { ThemeRegistrationRaw } from 'shiki'

// Brand syntax themes for docs code blocks, built from the landing's
// `--vl-code-*` palette (src/app/global.css): acid keywords, amber strings,
// cobalt functions, signal-red JSX tags. Applied at build time by shiki, so
// they cost nothing at runtime. The live editor (live-code.tsx) reuses the two
// palettes. Every colour except `bg` keeps 4.5:1 on `bg`.

export interface Palette {
  fg: string
  kw: string
  str: string
  fn: string
  ty: string
  tag: string
  attr: string
  num: string
  prop: string
  cm: string
  punct: string
  bg: string
}

const theme = (name: string, type: 'light' | 'dark', p: Palette): ThemeRegistrationRaw => ({
  name,
  type,
  colors: { 'editor.background': p.bg, 'editor.foreground': p.fg },
  settings: [
    { settings: { foreground: p.fg, background: p.bg } },
    { scope: ['comment', 'punctuation.definition.comment', 'string.comment'], settings: { foreground: p.cm, fontStyle: 'italic' } },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.operator.new', 'keyword.operator.expression', 'keyword.operator.logical', 'variable.language', 'constant.language.boolean', 'constant.language.null', 'constant.language.undefined'],
      settings: { foreground: p.kw },
    },
    { scope: ['string', 'string.template', 'punctuation.definition.string', 'string.quoted', 'markup.inline.raw'], settings: { foreground: p.str } },
    { scope: ['meta.embedded.css-in-js'], settings: { foreground: p.fg } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other', 'support.constant', 'keyword.other.unit', 'punctuation.definition.constant'], settings: { foreground: p.num } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call entity.name.function', 'variable.function'], settings: { foreground: p.fn } },
    {
      scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class', 'meta.type.annotation entity.name.type', 'entity.name.type.module'],
      settings: { foreground: p.ty, fontStyle: '' },
    },
    { scope: ['entity.name.tag', 'support.class.component', 'meta.tag.sgml', 'entity.name.tag.css'], settings: { foreground: p.tag } },
    { scope: ['entity.other.attribute-name', 'entity.other.attribute-name.class.css'], settings: { foreground: p.attr, fontStyle: 'italic' } },
    { scope: ['variable.other.property', 'meta.object-literal.key', 'support.type.property-name', 'variable.other.object.property'], settings: { foreground: p.prop } },
    { scope: ['punctuation', 'meta.brace', 'keyword.operator', 'meta.embedded punctuation', 'punctuation.definition.tag'], settings: { foreground: p.punct } },
    { scope: ['punctuation.definition.template-expression', 'punctuation.section.embedded'], settings: { foreground: p.kw } },
    { scope: ['markup.heading', 'entity.name.section'], settings: { foreground: p.fn, fontStyle: 'bold' } },
    { scope: ['markup.inserted'], settings: { foreground: p.kw } },
    { scope: ['markup.deleted'], settings: { foreground: p.tag } },
  ],
})

export const darkPalette: Palette = {
  bg: '#0e1013',
  fg: '#dcdad2',
  kw: '#c8ff3a',
  str: '#f3b05b',
  fn: '#7aa2ff',
  ty: '#f1efe7',
  tag: '#ff8a6b',
  attr: '#c9c6bc',
  num: '#f3b05b',
  prop: '#c9c6bc',
  cm: '#8d909b',
  punct: '#8d909b',
}

export const lightPalette: Palette = {
  bg: '#fcfbf6',
  fg: '#1f1d17',
  kw: '#4d6b00',
  str: '#94490f',
  fn: '#2f4dff',
  ty: '#0a0b0d',
  tag: '#b8330f',
  attr: '#5f5b51',
  num: '#94490f',
  prop: '#3d3a33',
  cm: '#676255',
  punct: '#676255',
}

export const vitusDark = theme('vitus-dark', 'dark', darkPalette)
export const vitusLight = theme('vitus-light', 'light', lightPalette)
