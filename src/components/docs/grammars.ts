import type { LanguageRegistration } from 'shiki'

// Grammars Shiki doesn't have. They run at build time only.

const css = (name: string) => ({ include: `source.css#${name}` })
// `${…}` is code, wherever it stands in the CSS
const code = { include: 'source.tsx#template-substitution-element' }
const lineComment = { match: '(?<![:\\w])//.*?(?=`|$)', name: 'comment.line.css' }

// Up to the `{` of a block. `${…}` may stand in a selector, and
// `color: ${({ theme }) => …}` must not be taken for one.
const SELECTOR = '(?=[^\\s@])(?=(?:[^;`{}$]|\\$(?!\\{)|\\$\\{(?:[^{}]|\\{[^{}]*\\})*\\})+\\{)'
// `&:hover,` with the rest of the selector on the next line
const SELECTOR_LIST = '(?=[^\\s@])(?=[^;:`{}$]*(?::[-\\w()]+)*,\\s*$)'

const LANGS = ['source.tsx', 'source.ts', 'source.js', 'source.js.jsx']
/** Same selector for every language the grammar goes into. */
const within = (rest: string) => LANGS.map((lang) => `L:${lang} ${rest}`).join(', ')

const START = { name: 'punctuation.definition.string.template.begin.ts' }
const END = { 0: { name: 'punctuation.definition.string.template.end.ts' } }
const FUNCTION = { name: 'entity.name.function.ts' }
const content = { contentName: 'meta.embedded.css-in-js', patterns: [{ include: '#rules' }] }

/** CSS inside styled.div`…`, css`…`, keyframes`…` and createGlobalStyle`…`. */
export const cssInJs: LanguageRegistration = {
  name: 'css-in-js',
  scopeName: 'inline.css-in-js',
  injectTo: LANGS,
  injectionSelector: `${within('-comment -string')}, ${within('meta.template.expression -comment -string.quoted')}`,
  embeddedLangs: ['tsx', 'css'],
  patterns: [
    {
      begin: '\\b(styled)(\\.)(\\w+)(`)',
      beginCaptures: { 1: FUNCTION, 2: { name: 'punctuation.accessor.ts' }, 3: FUNCTION, 4: START },
      end: '`',
      endCaptures: END,
      ...content,
    },
    {
      begin: '\\b(css|keyframes|createGlobalStyle)(`)',
      beginCaptures: { 1: FUNCTION, 2: START },
      end: '`',
      endCaptures: END,
      ...content,
    },
  ],
  repository: {
    rules: {
      patterns: [
        css('comment-block'),
        lineComment,
        {
          begin: '@[-\\w]+',
          beginCaptures: { 0: { name: 'keyword.control.at-rule.css' } },
          end: '(?=[{;`])',
          patterns: [
            code,
            { match: '[-\\w]+(?=\\s*:)', name: 'support.type.property-name.css' },
            { match: '\\b(?:and|or|not|only|to|from)\\b', name: 'keyword.operator.logical.css' },
            css('numeric-values'),
            css('functions'),
            css('string'),
          ],
        },
        {
          begin: SELECTOR,
          end: '(?=[{`])',
          patterns: [
            code,
            { match: '&|\\b(?:from|to)\\b|\\d+%', name: 'entity.name.tag.css' },
            css('selector-innards'),
          ],
        },
        { begin: SELECTOR_LIST, end: '(?=[{`])', patterns: [code, { match: '&', name: 'entity.name.tag.css' }, css('selector-innards')] },
        code,
        {
          begin: '(--[-\\w]+|-?[A-Za-z][-\\w]*)\\s*(:)',
          beginCaptures: {
            1: { name: 'support.type.property-name.css' },
            2: { name: 'punctuation.separator.key-value.css' },
          },
          end: '(;)|(?=[}`])',
          endCaptures: { 1: { name: 'punctuation.terminator.rule.css' } },
          patterns: [code, css('comment-block'), css('property-values')],
        },
        {
          begin: '\\{',
          beginCaptures: { 0: { name: 'punctuation.section.block.begin.css' } },
          end: '\\}|(?=`)',
          endCaptures: { 0: { name: 'punctuation.section.block.end.css' } },
          patterns: [{ include: '#rules' }],
        },
        { match: ';', name: 'punctuation.terminator.rule.css' },
      ],
    },
  },
}

/**
 * CSS inside styled(X)`…`, styled('a', { … })`…` and styled.div<Props>`…`.
 * Shiki has to open and close these strings itself: it is still inside the
 * call at the backtick, and would never leave it if we took the backtick.
 */
export const cssInCalls: LanguageRegistration = {
  name: 'css-in-calls',
  scopeName: 'inline.css-in-calls',
  injectTo: LANGS,
  injectionSelector: within('string.template -comment -meta.template.expression -meta.embedded.css-in-js'),
  embeddedLangs: ['css-in-js'],
  repository: {},
  patterns: [
    {
      begin: '(?<=[)>]`)(?!`)',
      end: '(?=`)',
      contentName: 'meta.embedded.css-in-js',
      patterns: [{ include: 'inline.css-in-js#rules' }],
    },
  ],
}

/** `padding: 0;` without a selector around it, in a ```css block. */
export const cssTopLevel: LanguageRegistration = {
  name: 'css-top-level',
  scopeName: 'inline.css-top-level',
  injectTo: ['source.css'],
  injectionSelector: 'L:source.css -comment -meta.property-list -meta.selector -meta.property-value',
  embeddedLangs: ['css'],
  repository: {},
  patterns: [
    {
      begin: '^\\s*(--[-\\w]+|-?[A-Za-z][-\\w]*)\\s*(:)(?=[^{}]*;)',
      beginCaptures: {
        1: { name: 'support.type.property-name.css' },
        2: { name: 'punctuation.separator.key-value.css' },
      },
      end: ';',
      endCaptures: { 0: { name: 'punctuation.terminator.rule.css' } },
      contentName: 'meta.property-value.css',
      patterns: [css('comment-block'), css('property-values')],
    },
  ],
}

/** File trees and flow diagrams: lines and notes step back, folders stand out. */
export const tree: LanguageRegistration = {
  name: 'tree',
  scopeName: 'text.tree',
  repository: {},
  patterns: [
    { match: '[│├└─┌┐┘▼▲→←↓↑]+', name: 'punctuation.tree' },
    { match: '(?<=\\s)(?:#|//|\\().*$', name: 'comment.line.tree' },
    // `file ← note`, but not the next state in `a ──→ b`
    { match: '(?<=[^─][←→] ).*$', name: 'comment.line.tree' },
    { match: '[-\\w@./]+/(?=\\s|$)', name: 'entity.name.function.tree' },
  ],
}
