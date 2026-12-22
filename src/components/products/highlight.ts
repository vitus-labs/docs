import { getHighlighter } from 'fumadocs-core/highlight'
import { cssInCalls, cssInJs, cssTopLevel } from '../docs/grammars'

// Build-time syntax highlighting for product pages (server only — nothing
// here reaches the browser). Shiki comes from fumadocs-core, which already
// ships it for the docs.
//
// One theme whose colours are the brand's syntax CSS variables
// (--vl-code-* in global.css). The token colours are therefore resolved by
// the browser, and the `.dark` class switches light/dark with no second
// copy of the markup and no client highlighter.

const v = (name: string) => `var(--vl-code-${name})`

const VL_THEME = {
  name: 'vl-css-vars',
  type: 'dark' as const,
  colors: {
    'editor.foreground': v('fg'),
    'editor.background': 'transparent',
  },
  fg: v('fg'),
  bg: 'transparent',
  settings: [
    { settings: { foreground: v('fg'), background: 'transparent' } },
    {
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: { foreground: v('cm'), fontStyle: 'italic' },
    },
    {
      scope: [
        'keyword',
        'storage',
        'storage.type',
        'storage.modifier',
        'keyword.operator.new',
        'keyword.control',
        'keyword.operator.expression',
        'variable.language.this',
      ],
      settings: { foreground: v('kw') },
    },
    {
      scope: ['string', 'string.template', 'punctuation.definition.string', 'markup.inline.raw'],
      settings: { foreground: v('str') },
    },
    {
      // `${…}` and CSS inside template strings read as code, not string
      scope: ['meta.template.expression', 'meta.embedded.css-in-js', 'variable.other', 'variable.parameter'],
      settings: { foreground: v('fg') },
    },
    {
      scope: [
        'constant.numeric',
        'constant.language',
        'constant.character',
        'constant.other',
        'support.constant',
        'keyword.other.unit',
        'punctuation.definition.constant',
      ],
      settings: { foreground: v('num') },
    },
    {
      scope: ['entity.name.function', 'support.function', 'meta.function-call entity.name.function'],
      settings: { foreground: v('fn') },
    },
    {
      scope: [
        'entity.name.type',
        'entity.name.class',
        'support.class',
        'support.type',
        'entity.name.tag',
        'support.class.component',
        'entity.other.inherited-class',
      ],
      settings: { foreground: v('ty') },
    },
    {
      scope: ['entity.other.attribute-name', 'support.type.property-name', 'meta.object-literal.key'],
      settings: { foreground: v('fg') },
    },
    {
      scope: [
        'punctuation',
        'meta.brace',
        'keyword.operator',
        'punctuation.definition.tag',
        'punctuation.definition.template-expression',
        'punctuation.section.embedded',
      ],
      settings: { foreground: v('punct') },
    },
  ],
}

const LANGS = ['tsx', 'ts', 'bash', 'css', 'json'] as const
export type Lang = (typeof LANGS)[number]

let hl: ReturnType<typeof getHighlighter> | null = null
const highlighter = () => {
  hl ??= getHighlighter('oniguruma', {
    langs: [...LANGS, 'jsx', 'js', cssInJs, cssInCalls, cssTopLevel],
    themes: [VL_THEME as never],
  })
  return hl
}

/** Shiki HTML (`<pre class="shiki">…`) coloured with brand CSS variables. */
export async function highlight(code: string, lang: Lang = 'tsx'): Promise<string> {
  const h = await highlighter()
  return h.codeToHtml(code, { lang, theme: VL_THEME.name })
}
