import { UI_PACKAGES } from '@/lib/facts'

// Release timeline built at build time from the 15 package CHANGELOGs
// (Changesets, fixed version group → one shared version line) plus publish
// dates from the npm registry. CHANGELOGs aren't in the npm tarballs, so they
// are read from the repo's main branch.

const RAW = 'https://raw.githubusercontent.com/vitus-labs/ui-system/main/packages'
const LEVELS = ['Major', 'Minor', 'Patch'] as const
type Level = (typeof LEVELS)[number]

export interface ReleaseEntry {
  pr?: { number: string; url: string }
  packages: string[]
  body: string
}

export interface Release {
  version: string
  date?: string
  level: Level
  entries: ReleaseEntry[]
}

const ENTRY_PREFIX =
  /^\[#(\d+)\]\(([^)]+)\)\s*(?:\[`[0-9a-f]+`\]\([^)]+\)\s*)?(?:Thanks \[@[^\]]+\]\([^)]+\)!\s*)?-\s*/

// Top-level "- " bullets; continuation lines are indented by two spaces.
const splitEntries = (block: string) =>
  block
    .split(/^- /m)
    .slice(1)
    .map((e) => e.replace(/\n {2}/g, '\n').trim())

function parseChangelog(pkg: string, md: string, into: Map<string, Release>) {
  for (const section of md.split(/^## /m).slice(1)) {
    const version = section.slice(0, section.indexOf('\n')).trim()
    if (!/^\d+\.\d+\.\d+$/.test(version)) continue
    const release = into.get(version) ?? { version, level: 'Patch', entries: [] }

    for (const levelBlock of section.split(/^### /m).slice(1)) {
      const level = LEVELS.find((l) => levelBlock.startsWith(`${l} Changes`))
      if (!level) continue
      if (LEVELS.indexOf(level) < LEVELS.indexOf(release.level)) release.level = level

      for (const raw of splitEntries(levelBlock)) {
        if (raw.startsWith('Updated dependencies')) continue
        const m = raw.match(ENTRY_PREFIX)
        const body = m ? raw.slice(m[0].length).trim() : raw
        const existing = release.entries.find((e) => e.body === body)
        if (existing) existing.packages.push(pkg)
        else
          release.entries.push({
            pr: m ? { number: m[1], url: m[2] } : undefined,
            packages: [pkg],
            body,
          })
      }
    }
    if (release.entries.length) into.set(version, release)
  }
}

// Changelogs sometimes link to files relative to the repo. Those addresses mean
// nothing on this site, so keep the text and drop the link.
export const dropRelativeLinks = (md: string) =>
  md.replace(/\[([^\]]+)\]\((?!https?:|#|\/|mailto:)[^)]+\)/g, '$1')

const compareVersions = (a: string, b: string) => {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  return pb[0] - pa[0] || pb[1] - pa[1] || pb[2] - pa[2]
}

async function fetchText(url: string) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url} → ${res.status}`)
  return res.text()
}

export async function getReleases(): Promise<Release[] | null> {
  try {
    const releases = new Map<string, Release>()
    const [changelogs, registry] = await Promise.all([
      Promise.all(
        UI_PACKAGES.map(async (pkg) => [pkg, await fetchText(`${RAW}/${pkg}/CHANGELOG.md`)] as const),
      ),
      fetchText('https://registry.npmjs.org/@vitus-labs/core').then(
        (t) => JSON.parse(t).time as Record<string, string>,
      ),
    ])
    for (const [pkg, md] of changelogs) parseChangelog(pkg, md, releases)

    return [...releases.values()]
      .map((r) => ({ ...r, date: registry[r.version] }))
      .sort((a, b) => compareVersions(a.version, b.version))
  } catch (error) {
    // A deploy must never ship an empty changelog; local builds degrade.
    if (process.env.CI) throw error
    console.warn('[releases] could not load changelogs:', error)
    return null
  }
}
