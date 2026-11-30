// Read the CSS rules the engine actually inserted for a class, straight from
// the live stylesheets (SSR `<style precedence>` elements or styler's client
// sheet), and pretty-print them. Used by the product demo islands so what
// they show is the real output, not a re-creation of it.

const collect = (rules: CSSRuleList, cls: string, out: string[], wrap = '') => {
  for (const rule of Array.from(rules)) {
    if (rule instanceof CSSStyleRule) {
      if (rule.selectorText.includes(`.${cls}`))
        out.push(wrap ? `${wrap} {\n${indent(format(rule.cssText))}\n}` : format(rule.cssText))
    } else if ('cssRules' in rule && (rule as CSSGroupingRule).cssRules) {
      const g = rule as CSSGroupingRule & { conditionText?: string; media?: MediaList }
      const head = rule.cssText.slice(0, rule.cssText.indexOf('{')).trim()
      collect(g.cssRules, cls, out, head)
    }
  }
}

const indent = (s: string) =>
  s
    .split('\n')
    .map((l) => `  ${l}`)
    .join('\n')

/** `.a { b: c; d: e; }` → one declaration per line. */
export function format(cssText: string): string {
  const open = cssText.indexOf('{')
  const close = cssText.lastIndexOf('}')
  if (open < 0 || close < 0) return cssText
  const selector = cssText.slice(0, open).trim()
  const body = cssText
    .slice(open + 1, close)
    .split(';')
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => `  ${d};`)
    .join('\n')
  return `${selector} {\n${body}\n}`
}

export function rulesFor(cls: string): string[] {
  const out: string[] = []
  if (typeof document === 'undefined') return out
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList
    try {
      rules = sheet.cssRules
    } catch {
      continue // cross-origin sheet
    }
    collect(rules, cls, out)
  }
  // SSR <style precedence> + client sheet can both hold the same rule
  return Array.from(new Set(out))
}

/** Engine classes on an element (`vl-…`, not keyframes). */
export const vlClasses = (el: Element | null | undefined): string[] =>
  el ? Array.from(el.classList).filter((c) => c.startsWith('vl-') && !c.startsWith('vl-kf-')) : []
