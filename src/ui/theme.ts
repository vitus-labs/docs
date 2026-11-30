// Theme for the ui-system Provider. Colours are NOT here: every colour is a
// brand CSS custom property (see tokens.ts), so the fumadocs/next-themes
// `.dark` class stays the single light/dark switch and static HTML never
// has to know the visitor's mode.
export const theme = {
  rootSize: 16,
  breakpoints: { xs: 0, sm: 560, md: 900, lg: 1100, xl: 1440 },
  grid: {
    columns: 12,
    container: { xs: '100%', xl: 1440 },
  },
} as const
