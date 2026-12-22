import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import * as kineticPresets from '@vitus-labs/kinetic-presets'

// Site facts derived at build time from the installed @vitus-labs packages,
// so the landing page, metadata, OG images and llms.txt can't drift from the
// released code. Bump the deps → numbers update on the next build.

// Read from the installed copy (builds run from the repo root); a dynamic
// require.resolve() can't be traced by Turbopack.
const readPkgFile = (pkg: string, file: string) =>
  readFileSync(join(process.cwd(), 'node_modules', pkg, file), 'utf8')

const pkgVersion = (pkg: string): string =>
  JSON.parse(readPkgFile(pkg, 'package.json')).version

// The README headline is the canonical min+gz figure (React external),
// re-measured on every styler release.
const stylerKb = (): number => {
  const match = readPkgFile('@vitus-labs/styler', 'README.md').match(
    /\*\*([\d.]+) KB\*\* gzipped/,
  )
  if (!match) throw new Error('facts: styler size headline not found in README')
  return Number(match[1])
}

// Benchmark and size tables from the styler README, re-measured there on
// styler releases. Parsed instead of copied, so a changed table changes the
// page and a removed one fails the build.
const readmeRow = (label: string): string[] => {
  const line = readPkgFile('@vitus-labs/styler', 'README.md')
    .split('\n')
    .find((l) => l.startsWith('|') && l.replaceAll('*', '').startsWith(`| ${label} `))
  if (!line) throw new Error(`facts: no "${label}" row in the styler README`)
  return line.replaceAll('*', '').split('|').slice(2, -1).map((c) => c.trim())
}
const num = (cell: string): number => {
  const n = Number.parseFloat(cell.replaceAll(',', ''))
  if (Number.isNaN(n)) throw new Error(`facts: "${cell}" is not a number`)
  return n
}
/** min+gz KB, React external: second numeric column of the size table. */
const gzKb = (label: string) => num(readmeRow(label)[1])
/** ops/s for styler, styled-components and Emotion. */
const benchRow = (label: string) => {
  const [styler, sc, emotion] = readmeRow(label).map(num)
  return { styler, sc, emotion }
}

/** All 15 published UI-system packages (fixed Changesets version group). */
export const UI_PACKAGES = [
  'core',
  'styler',
  'attrs',
  'elements',
  'rocketstyle',
  'unistyle',
  'coolgrid',
  'hooks',
  'kinetic',
  'kinetic-presets',
  'rocketstories',
  'connector-styler',
  'connector-emotion',
  'connector-styled-components',
  'connector-native',
] as const

// Counted from the published type declarations rather than by importing the
// runtime: @vitus-labs/hooks imports @vitus-labs/core, which calls
// createContext at module scope and so can't load in the react-server graph
// (server components, route handlers, OG images).
const hookCount = (): number => {
  const dts = readPkgFile('@vitus-labs/hooks', 'lib/index.d.ts')
  const names = new Set(dts.match(/\bdeclare const (use[A-Z]\w*)/g))
  if (!names.size) throw new Error('facts: no hooks found in @vitus-labs/hooks types')
  return names.size
}

// Runtime `dependencies` that aren't ours, across the installed packages.
const thirdPartyDeps = () =>
  new Set(
    UI_PACKAGES.flatMap((name) => {
      const file = join(process.cwd(), 'node_modules', '@vitus-labs', name, 'package.json')
      if (!existsSync(file)) return []
      return Object.keys(JSON.parse(readFileSync(file, 'utf8')).dependencies ?? {})
    }).filter((dep) => !dep.startsWith('@vitus-labs/')),
  ).size

export const sizes = {
  goober: gzKb('goober'),
  styledComponents: gzKb('styled-components'),
  emotion: gzKb('@emotion/react + styled'),
}

export const bench = {
  ssrStatic: benchRow('SSR static (`renderToString`)'),
  ssrDynamic: benchRow('SSR dynamic (fn interpolation)'),
  ssrThemed: benchRow('SSR themed (via Provider)'),
  csrMount: benchRow('CSR mount (×100)'),
  csrUpdate: benchRow('CSR update (×100)'),
}

export const facts = {
  version: pkgVersion('@vitus-labs/core'),
  packages: UI_PACKAGES.length,
  stylerKb: stylerKb(),
  hooks: hookCount(),
  presets: Object.keys(kineticPresets.presets).length,
  // distinct CSS properties in unistyle's propertyMap (257 descriptors), floored
  cssProps: 250,
  primitives: 5,
  thirdPartyDeps: thirdPartyDeps(),
} as const

export type Facts = typeof facts
