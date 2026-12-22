import type { ReactNode } from 'react'

// Colours for the small panes that show live CSS and HTML. The input is
// what `rules.ts` and the DOM print, so a few patterns are enough, and the
// browser doesn't have to download a highlighter.

type Rule = readonly [className: string, pattern: RegExp]

const paint = (text: string, rules: readonly Rule[]): ReactNode[] => {
  // one group per rule, so the group that matched says which class it gets
  const all = new RegExp(rules.map(([, pattern]) => `(${pattern.source})`).join('|'), 'gim')
  const out: ReactNode[] = []
  let at = 0
  for (const match of text.matchAll(all)) {
    const rule = rules[match.slice(1).findIndex((group) => group !== undefined)]
    out.push(
      text.slice(at, match.index),
      <span key={match.index} className={rule[0]}>
        {match[0]}
      </span>,
    )
    at = match.index + match[0].length
  }
  return [...out, text.slice(at)]
}

const CSS: Rule[] = [
  ['cm', /\/\*[\s\S]*?\*\//],
  ['kw', /@[-\w]+/],
  ['fn', /[.#&:[][^{};\n]*(?=\s*\{)/], // selectors: ours start with a class
  ['str', /"[^"]*"|'[^']*'/],
  ['str', /#[\da-f]{3,8}\b|(?<![-\w])-?\d*\.?\d+(?:%|[a-z]+)?/],
  ['fn', /[-\w]+(?=\()/],
  ['ty', /[-\w]+(?=:\s)/],
]

const HTML: Rule[] = [
  ['cm', /<!--[\s\S]*?-->/],
  ['kw', /(?<=<\/?)[a-z][-\w]*/],
  ['str', /"[^"]*"/],
  ['ty', /[-\w]+(?==")/],
]

export const Css = ({ children }: { children: string }) => paint(children, CSS)
export const Html = ({ children }: { children: string }) => paint(children, HTML)
