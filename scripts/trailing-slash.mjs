// Runs after `next build` (static export). GitHub Pages serves /docs from
// docs.html, but answers 404 for /docs/. For every exported page this adds a
// tiny <page>/index.html that sends visitors on to the address without the slash.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const OUT = 'out'
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vitus-labs.com'
const SKIP = new Set(['index', '404', '_not-found'])

const pages = readdirSync(OUT, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && f.name.endsWith('.html'))
  .map((f) => relative(OUT, join(f.parentPath, f.name)).slice(0, -'.html'.length))
  .filter((p) => !SKIP.has(p))

let added = 0
for (const page of pages) {
  const file = join(OUT, page, 'index.html')
  if (existsSync(file)) continue
  mkdirSync(join(OUT, page), { recursive: true })
  writeFileSync(
    file,
    `<!doctype html><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}/${page}"><meta http-equiv="refresh" content="0; url=/${page}"><script>location.replace('/${page}'+location.search+location.hash)</script><a href="/${page}">Continue</a>\n`,
  )
  added++
}
console.log(`trailing-slash: ${added} redirects for ${pages.length} pages`)
