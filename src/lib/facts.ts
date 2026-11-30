import { readFileSync } from 'node:fs'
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

export const facts = {
  version: pkgVersion('@vitus-labs/core'),
  packages: UI_PACKAGES.length,
  stylerKb: stylerKb(),
  hooks: hookCount(),
  presets: Object.keys(kineticPresets.presets).length,
  // distinct CSS properties in unistyle's propertyMap (257 descriptors), floored
  cssProps: 250,
  primitives: 5,
} as const

export type Facts = typeof facts
