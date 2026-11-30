'use client'

import './init'
import { Provider } from '@vitus-labs/unistyle'
import type { ReactNode } from 'react'
import { theme } from './theme'

/**
 * ui-system theme context (breakpoints, rootSize, grid) for the landing
 * routes. unistyle's Provider sorts breakpoints, builds media helpers and
 * hands off to core's Provider → styler's ThemeProvider.
 */
export function UIProvider({ children }: { children: ReactNode }) {
  return <Provider theme={theme}>{children}</Provider>
}
