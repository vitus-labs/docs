import './init'
import { rocketstyle } from '@vitus-labs/rocketstyle'
import { makeItResponsive, styles } from '@vitus-labs/unistyle'

/** Shared rocketstyle factory — boolean shorthands on (`<Button primary lg>`). */
export const rs = rocketstyle({ useBooleans: true })

type CssFn = (...args: any[]) => any

/**
 * Turn the computed `$rocketstyle` theme into CSS via unistyle's property
 * map, with `hover` / `focus` sub-objects mapped to real CSS pseudo
 * selectors (no JS hover tracking → no re-render on pointer moves).
 */
export const themeToCss = (css: CssFn) => css`
  ${({ $rocketstyle }: { $rocketstyle: Record<string, any> }) => {
    const { hover, focus, ...base } = $rocketstyle
    return css`
      ${makeItResponsive({ theme: base, styles, css })};
      ${hover ? css`&:hover { ${makeItResponsive({ theme: hover, styles, css })}; }` : ''};
      ${focus ? css`&:focus-visible { ${makeItResponsive({ theme: focus, styles, css })}; }` : ''};
    `
  }};
`

/**
 * unistyle's theme types only accept literal CSS values (no `var(--x)`,
 * `clamp()`, `14ch`), but every colour here is a brand CSS variable. Theme
 * objects pass through this to opt out of that check — runtime is unaffected.
 */
export const css$ = <T extends object>(theme: T) => theme as any

/** Props shared by every src/ui component (forwarded to Element/Text). */
export type UIBaseProps = Omit<
  import('react').AllHTMLAttributes<HTMLElement>,
  'size' | 'label' | 'content'
> & {
  tag?: string
  /** Extra CSS appended via the elements `css` extension prop. */
  css?: string
  children?: import('react').ReactNode
  ref?: import('react').Ref<HTMLElement>
}

/**
 * Chain return types can't be expressed at the impl level (see ui-system
 * Type System Notes), so each component declares its public props once.
 */
export type UI<D> = import('react').FC<UIBaseProps & D>
