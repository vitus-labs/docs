// Brand tokens → CSS custom properties defined in src/app/global.css.
// Values flow through rocketstyle `.theme()` / unistyle untouched.
export const t = {
  bg: 'var(--vl-bg)',
  surface: 'var(--vl-surface)',
  surface2: 'var(--vl-surface-2)',
  fg: 'var(--vl-fg)',
  muted: 'var(--vl-fg-muted)',
  border: 'var(--vl-border)',
  accent: 'var(--vl-accent)',
  accentText: 'var(--vl-accent-text)',
  accentTextLg: 'var(--vl-accent-text-lg)',
  accentHover: 'var(--vl-acid-2)',
  ink: 'var(--vl-ink-0)',
  cobalt: 'var(--vl-cobalt)',
  display: 'var(--vl-font-display)',
  mono: 'var(--vl-font-mono)',
  rSm: 'var(--vl-r-sm)',
  rMd: 'var(--vl-r-md)',
  rLg: 'var(--vl-r-lg)',
  rXl: 'var(--vl-r-xl)',
  ease: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
} as const
