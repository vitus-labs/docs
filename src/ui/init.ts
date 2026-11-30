import * as connector from '@vitus-labs/connector-styler'
import { init } from '@vitus-labs/core'

// Wire the ui-system to its own CSS engine (styler). Every module in src/ui
// imports this for its side effect, so whichever module graph renders a
// ui-system component (SSR or browser) has the engine configured first.
// init() is idempotent; core's lazy delegates make module-level
// `const { css, styled } = config` safe even before this runs.
init({ ...connector, component: 'div', textComponent: 'span' })
