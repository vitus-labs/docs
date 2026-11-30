import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { facts } from '@/lib/facts'
import { source } from '@/lib/source'

// Product pages (/products, /products/[id]) are driven by
// content/products/<id>.json. This module is the single, build-time gate for
// that content: every file is parsed, validated and fact-interpolated here,
// and the build fails on anything malformed — a missing field, an unknown
// related id, an API name the package doesn't export, a link to a docs page
// that doesn't exist, or a `sources[]` entry that can't be found.
//
// Server-only (node:fs). Schema, writing rules and the sources contract:
// content/products/README.md.

// ---------------------------------------------------------------------------
// Schema
// ---------------------------------------------------------------------------

export const CATEGORY_IDS = [
  'styling',
  'layout',
  'motion',
  'hooks',
  'engines',
  'tooling',
] as const
export type CategoryId = (typeof CATEGORY_IDS)[number]

export type Category = { id: CategoryId; name: string; blurb: string }

/** One row of content/products/_index.json — planned or written. */
export type IndexEntry = {
  id: string
  name: string
  package: string[]
  category: CategoryId
  docs: string
  pitch: string
}

export type Code = {
  /** Shown above the code (e.g. "styled-components", "styler"). */
  label: string
  /** One sentence under the code. */
  caption: string
  code: string
  /** Shiki language id; defaults to `tsx`. */
  lang?: 'tsx' | 'ts' | 'bash' | 'css' | 'json'
  /** Window title (file name) — optional. */
  file?: string
}

export type Link = { label: string; href: string }

export type Source = {
  /** The claim, in plain words, as it appears (or is implied) on the page. */
  claim: string
  /**
   * Where it's verifiable — `<scheme>:<path>`:
   *  npm:<package>/<file>   installed package (node_modules), always checked
   *  ui-system:<repo path>  vitus-labs/ui-system at the released tag
   *  tools:<repo path>      vitus-labs/tools at the released tag
   *  site:<path>            this docs repo (e.g. "this page is built with it")
   * Repo paths are checked when a local checkout is found (see README).
   */
  path: string
  /** Optional literal text that must appear in that file. */
  match?: string
}

export type Product = {
  id: string
  name: string
  package: string[]
  category: CategoryId
  /** Short line for cards, the index and llms.txt. */
  pitch: string
  links: { docs: string; github: string; npm: string }
  seo: { title: string; description: string }
  hero: {
    title: string
    /** Exact substring of `title` rendered as the italic lime accent. */
    accent: string
    lede: string
    install: string
  }
  /** Stats row under the hero (2–4). Use {{fact}} placeholders for numbers. */
  stats: { value: string; label: string }[]
  why: { title: string; accent?: string; items: { title: string; text: string }[] }
  difference: { title: string; accent?: string; text?: string; before: Code; after: Code }
  /** Live island id (see src/components/products/demos) or null. */
  demo: { title: string; accent?: string; text: string; component: string } | null
  features: { title: string; accent?: string; items: { name: string; text: string }[] }
  api: {
    title: string
    accent?: string
    groups: {
      name: string
      /** Package the names are exported from; defaults to package[0]. */
      from?: string
      items: { name: string; href: string; type?: boolean }[]
    }[]
  }
  limits: { title: string; accent?: string; items: { title: string; text: string }[] }
  recipes: { title: string; text: string; code: string; lang?: Code['lang']; file?: string }[]
  faq: { q: string; a: string }[]
  related: string[]
  end: { title: string; accent?: string; cta: Link }
  sources: Source[]
}

/** Live demo islands that exist (keep in sync with demos/index.tsx). */
export const DEMO_COMPONENTS = ['styler', 'rocketstyle', 'kinetic', 'hooks', 'elements', 'coolgrid'] as const

const DIR = join(/*turbopackIgnore: true*/ process.cwd(), 'content', 'products')
const GITHUB = 'https://github.com/vitus-labs/ui-system'

// ---------------------------------------------------------------------------
// Validation helpers — every failure names the file and the field.
// ---------------------------------------------------------------------------

class ProductError extends Error {
  constructor(file: string, msg: string) {
    super(`[products] ${file}: ${msg}`)
  }
}

type Json = Record<string, unknown>

const isObj = (v: unknown): v is Json =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

function str(file: string, obj: Json, key: string, path: string, optional = false) {
  const v = obj[key]
  if (v === undefined && optional) return undefined
  if (typeof v !== 'string' || !v.trim())
    throw new ProductError(file, `\`${path}.${key}\` must be a non-empty string`)
  return v
}

function obj(file: string, parent: Json, key: string, path: string): Json {
  const v = parent[key]
  if (!isObj(v)) throw new ProductError(file, `\`${path}.${key}\` must be an object`)
  return v
}

function arr(
  file: string,
  parent: Json,
  key: string,
  path: string,
  min = 1,
  max = Infinity,
): Json[] {
  const v = parent[key]
  if (!Array.isArray(v)) throw new ProductError(file, `\`${path}.${key}\` must be an array`)
  if (v.length < min || v.length > max)
    throw new ProductError(
      file,
      `\`${path}.${key}\` needs ${max === Infinity ? `at least ${min}` : `${min}–${max}`} items (has ${v.length})`,
    )
  return v as Json[]
}

function accentOf(file: string, o: Json, path: string) {
  const title = str(file, o, 'title', path) as string
  const accent = str(file, o, 'accent', path, true)
  if (accent && !title.includes(accent))
    throw new ProductError(file, `\`${path}.accent\` "${accent}" is not part of the title`)
  return accent
}

function code(file: string, o: Json, path: string): Code {
  return {
    label: str(file, o, 'label', path) as string,
    caption: str(file, o, 'caption', path) as string,
    code: str(file, o, 'code', path) as string,
    lang: (str(file, o, 'lang', path, true) as Code['lang']) ?? 'tsx',
    file: str(file, o, 'file', path, true),
  }
}

// {{fact}} placeholders → build-time facts (numbers never drift from the
// released packages). Unknown keys fail the build.
const FACTS = facts as unknown as Record<string, string | number>

function interpolate(file: string, value: unknown): unknown {
  if (typeof value === 'string')
    return value.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
      if (!(key in FACTS))
        throw new ProductError(file, `unknown fact placeholder {{${key}}}`)
      return String(FACTS[key])
    })
  if (Array.isArray(value)) return value.map((v) => interpolate(file, v))
  if (isObj(value))
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, interpolate(file, v)]),
    )
  return value
}

// --- exported names of an installed package (from its published types) ----

const exportCache = new Map<string, Set<string> | null>()

function exportsOf(pkg: string): Set<string> | null {
  if (exportCache.has(pkg)) return exportCache.get(pkg) ?? null
  const dts = join(/*turbopackIgnore: true*/ process.cwd(), 'node_modules', pkg, 'lib', 'index.d.ts')
  if (!existsSync(/*turbopackIgnore: true*/ dts)) {
    exportCache.set(pkg, null)
    return null
  }
  const text = readFileSync(/*turbopackIgnore: true*/ dts, 'utf8')
  const names = new Set<string>()
  for (const m of text.matchAll(
    /export\s+declare\s+(?:const|function|class|let|type|interface)\s+([A-Za-z_$][\w$]*)/g,
  ))
    names.add(m[1])
  for (const m of text.matchAll(/export\s+(?:type\s+)?\{([^}]*)\}/g))
    for (const part of m[1].split(',')) {
      const name = part.trim().replace(/^type\s+/, '').split(/\s+as\s+/).pop()
      if (name) names.add(name)
    }
  exportCache.set(pkg, names)
  return names
}

// --- sources ----------------------------------------------------------------

/**
 * Local checkouts used to verify repo paths. Override with env vars in CI;
 * default to sibling checkouts (…/vitus-labs/{docs,ui-system,tools}).
 */
const REPOS: Record<string, string> = {
  'ui-system': resolve(
    /*turbopackIgnore: true*/ process.env.VL_UI_SYSTEM_DIR ?? join(/*turbopackIgnore: true*/ process.cwd(), '..', 'ui-system'),
  ),
  tools: resolve(
    /*turbopackIgnore: true*/ process.env.VL_TOOLS_DIR ?? join(/*turbopackIgnore: true*/ process.cwd(), '..', 'tools'),
  ),
}
// VL_PRODUCTS_STRICT=1 → a missing checkout fails the build instead of
// skipping repo-path checks (npm: paths are always checked).
const STRICT = process.env.VL_PRODUCTS_STRICT === '1'
const warned = new Set<string>()

function checkSource(file: string, s: Source, i: number) {
  const at = `sources[${i}] (${s.path})`
  const sep = s.path.indexOf(':')
  if (sep < 1) throw new ProductError(file, `${at}: path must be "<scheme>:<path>"`)
  const scheme = s.path.slice(0, sep)
  const rel = s.path.slice(sep + 1)
  let abs: string
  if (scheme === 'npm' || scheme === 'site') {
    abs = join(/*turbopackIgnore: true*/ process.cwd(), scheme === 'npm' ? 'node_modules' : '', rel)
    if (!existsSync(/*turbopackIgnore: true*/ abs))
      throw new ProductError(
        file,
        `${at}: not found ${scheme === 'npm' ? 'in the installed package' : 'in this repo'}`,
      )
  } else if (scheme in REPOS) {
    const root = REPOS[scheme]
    if (!existsSync(/*turbopackIgnore: true*/ join(/*turbopackIgnore: true*/ root, 'package.json'))) {
      if (STRICT)
        throw new ProductError(file, `${at}: ${scheme} checkout not found at ${root}`)
      if (!warned.has(scheme)) {
        warned.add(scheme)
        console.warn(
          `[products] ${scheme} checkout not found at ${root} — skipping ${scheme}: source checks (set VL_${scheme === 'tools' ? 'TOOLS' : 'UI_SYSTEM'}_DIR)`,
        )
      }
      return
    }
    abs = join(/*turbopackIgnore: true*/ root, rel)
    if (!existsSync(/*turbopackIgnore: true*/ abs)) throw new ProductError(file, `${at}: path does not exist`)
  } else {
    throw new ProductError(file, `${at}: unknown scheme "${scheme}" (npm | ui-system | tools | site)`)
  }
  if (s.match && !readFileSync(/*turbopackIgnore: true*/ abs, 'utf8').includes(s.match))
    throw new ProductError(file, `${at}: text "${s.match}" not found in file`)
}

// --- internal links ---------------------------------------------------------

function checkHref(file: string, href: string, field: string) {
  if (!href.startsWith('/docs')) return
  const [path, hash] = href.split('#')
  const slugs = path.replace(/^\/docs\/?/, '').split('/').filter(Boolean)
  const page = source.getPage(slugs)
  if (!page) throw new ProductError(file, `${field}: docs page ${path} does not exist`)
  if (hash) {
    const toc = (page.data as { toc?: { url: string }[] }).toc ?? []
    if (!toc.some((t) => t.url === `#${hash}`))
      // Docs are edited independently — a renamed heading is a warning,
      // not a broken build.
      console.warn(`[products] ${file}: ${field}: no heading #${hash} on ${path}`)
  }
}

// ---------------------------------------------------------------------------
// Loading
// ---------------------------------------------------------------------------

function readJson(name: string): Json {
  try {
    return JSON.parse(readFileSync(/*turbopackIgnore: true*/ join(/*turbopackIgnore: true*/ DIR, name), 'utf8'))
  } catch (err) {
    throw new ProductError(name, `invalid JSON — ${(err as Error).message}`)
  }
}

function loadIndex(): { categories: Category[]; entries: IndexEntry[] } {
  const file = '_index.json'
  const raw = interpolate(file, readJson(file)) as Json
  const categories = arr(file, raw, 'categories', '', CATEGORY_IDS.length, CATEGORY_IDS.length).map(
    (c, i) => {
      const id = str(file, c, 'id', `categories[${i}]`) as CategoryId
      if (!CATEGORY_IDS.includes(id)) throw new ProductError(file, `unknown category "${id}"`)
      return { id, name: str(file, c, 'name', `categories[${i}]`) as string, blurb: str(file, c, 'blurb', `categories[${i}]`) as string }
    },
  )
  const ids = new Set<string>()
  const entries = arr(file, raw, 'products', '').map((p, i) => {
    const at = `products[${i}]`
    const id = str(file, p, 'id', at) as string
    if (ids.has(id)) throw new ProductError(file, `duplicate id "${id}"`)
    ids.add(id)
    const category = str(file, p, 'category', at) as CategoryId
    if (!CATEGORY_IDS.includes(category))
      throw new ProductError(file, `${at}: unknown category "${category}"`)
    const pkg = p.package
    if (!Array.isArray(pkg) || !pkg.length || pkg.some((x) => typeof x !== 'string'))
      throw new ProductError(file, `${at}.package must be a non-empty string array`)
    const docs = str(file, p, 'docs', at) as string
    checkHref(file, docs, `${at}.docs`)
    return {
      id,
      name: str(file, p, 'name', at) as string,
      package: pkg as string[],
      category,
      docs,
      pitch: str(file, p, 'pitch', at) as string,
    }
  })
  return { categories, entries }
}

function parseProduct(file: string, raw: Json, index: Map<string, IndexEntry>): Product {
  const id = str(file, raw, 'id', '') as string
  if (`${id}.json` !== file) throw new ProductError(file, `id "${id}" must match the file name`)
  const entry = index.get(id)
  if (!entry) throw new ProductError(file, `"${id}" is not listed in _index.json`)
  const category = str(file, raw, 'category', '') as CategoryId
  if (category !== entry.category)
    throw new ProductError(file, `category "${category}" differs from _index.json ("${entry.category}")`)

  const links = obj(file, raw, 'links', '')
  const seo = obj(file, raw, 'seo', '')
  const hero = obj(file, raw, 'hero', '')
  if (!(hero.title as string)?.includes(hero.accent as string))
    throw new ProductError(file, '`hero.accent` must be part of `hero.title`')
  const why = obj(file, raw, 'why', '')
  const diff = obj(file, raw, 'difference', '')
  const features = obj(file, raw, 'features', '')
  const api = obj(file, raw, 'api', '')
  const limits = obj(file, raw, 'limits', '')
  const end = obj(file, raw, 'end', '')
  const cta = obj(file, end, 'cta', 'end')

  const product: Product = {
    id,
    name: str(file, raw, 'name', '') as string,
    package: entry.package,
    category,
    pitch: entry.pitch,
    links: {
      docs: str(file, links, 'docs', 'links') as string,
      github: str(file, links, 'github', 'links') as string,
      npm: str(file, links, 'npm', 'links') as string,
    },
    seo: {
      title: str(file, seo, 'title', 'seo') as string,
      description: str(file, seo, 'description', 'seo') as string,
    },
    hero: {
      title: str(file, hero, 'title', 'hero') as string,
      accent: str(file, hero, 'accent', 'hero') as string,
      lede: str(file, hero, 'lede', 'hero') as string,
      install: str(file, hero, 'install', 'hero') as string,
    },
    stats: arr(file, raw, 'stats', '', 2, 4).map((s, i) => ({
      value: str(file, s, 'value', `stats[${i}]`) as string,
      label: str(file, s, 'label', `stats[${i}]`) as string,
    })),
    why: {
      title: str(file, why, 'title', 'why') as string,
      accent: accentOf(file, why, 'why'),
      items: arr(file, why, 'items', 'why', 3, 4).map((it, i) => ({
        title: str(file, it, 'title', `why.items[${i}]`) as string,
        text: str(file, it, 'text', `why.items[${i}]`) as string,
      })),
    },
    difference: {
      title: str(file, diff, 'title', 'difference') as string,
      accent: accentOf(file, diff, 'difference'),
      text: str(file, diff, 'text', 'difference', true),
      before: code(file, obj(file, diff, 'before', 'difference'), 'difference.before'),
      after: code(file, obj(file, diff, 'after', 'difference'), 'difference.after'),
    },
    demo: null,
    features: {
      title: str(file, features, 'title', 'features') as string,
      accent: accentOf(file, features, 'features'),
      items: arr(file, features, 'items', 'features', 3).map((it, i) => ({
        name: str(file, it, 'name', `features.items[${i}]`) as string,
        text: str(file, it, 'text', `features.items[${i}]`) as string,
      })),
    },
    api: {
      title: str(file, api, 'title', 'api') as string,
      accent: accentOf(file, api, 'api'),
      groups: arr(file, api, 'groups', 'api').map((g, gi) => ({
        name: str(file, g, 'name', `api.groups[${gi}]`) as string,
        from: str(file, g, 'from', `api.groups[${gi}]`, true),
        items: arr(file, g, 'items', `api.groups[${gi}]`).map((it, ii) => ({
          name: str(file, it, 'name', `api.groups[${gi}].items[${ii}]`) as string,
          href: str(file, it, 'href', `api.groups[${gi}].items[${ii}]`) as string,
          type: it.type === true,
        })),
      })),
    },
    limits: {
      title: str(file, limits, 'title', 'limits') as string,
      accent: accentOf(file, limits, 'limits'),
      items: arr(file, limits, 'items', 'limits', 2).map((it, i) => ({
        title: str(file, it, 'title', `limits.items[${i}]`) as string,
        text: str(file, it, 'text', `limits.items[${i}]`) as string,
      })),
    },
    recipes: arr(file, raw, 'recipes', '', 1).map((r, i) => ({
      title: str(file, r, 'title', `recipes[${i}]`) as string,
      text: str(file, r, 'text', `recipes[${i}]`) as string,
      code: str(file, r, 'code', `recipes[${i}]`) as string,
      lang: (str(file, r, 'lang', `recipes[${i}]`, true) as Code['lang']) ?? 'tsx',
      file: str(file, r, 'file', `recipes[${i}]`, true),
    })),
    faq: arr(file, raw, 'faq', '', 2).map((f, i) => ({
      q: str(file, f, 'q', `faq[${i}]`) as string,
      a: str(file, f, 'a', `faq[${i}]`) as string,
    })),
    related: [],
    end: {
      title: str(file, end, 'title', 'end') as string,
      accent: accentOf(file, end, 'end'),
      cta: {
        label: str(file, cta, 'label', 'end.cta') as string,
        href: str(file, cta, 'href', 'end.cta') as string,
      },
    },
    sources: arr(file, raw, 'sources', '', 1).map((s, i) => ({
      claim: str(file, s, 'claim', `sources[${i}]`) as string,
      path: str(file, s, 'path', `sources[${i}]`) as string,
      match: str(file, s, 'match', `sources[${i}]`, true),
    })),
  }

  // demo
  if (raw.demo !== null) {
    const d = obj(file, raw, 'demo', '')
    const component = str(file, d, 'component', 'demo') as string
    if (!(DEMO_COMPONENTS as readonly string[]).includes(component))
      throw new ProductError(file, `demo.component "${component}" has no island (${DEMO_COMPONENTS.join(', ')})`)
    product.demo = {
      title: str(file, d, 'title', 'demo') as string,
      accent: accentOf(file, d, 'demo'),
      text: str(file, d, 'text', 'demo') as string,
      component,
    }
  }

  // related ids must exist in the index (written or planned), never self
  const related = raw.related
  if (!Array.isArray(related) || related.length < 1 || related.length > 4)
    throw new ProductError(file, '`related` needs 1–4 product ids')
  for (const r of related) {
    if (typeof r !== 'string' || !index.has(r))
      throw new ProductError(file, `related id "${String(r)}" is not in _index.json`)
    if (r === id) throw new ProductError(file, '`related` must not list the product itself')
  }
  product.related = related as string[]

  // API names must be real exports of the (installed) package
  for (const g of product.api.groups) {
    const pkg = g.from ?? product.package[0]
    const names = exportsOf(pkg)
    for (const it of g.items) {
      const base = it.name.replace(/^\./, '').replace(/\(.*$/, '')
      // `.method()` entries are chain methods, not exports.
      if (names && !it.name.startsWith('.') && !names.has(base))
        throw new ProductError(file, `api "${it.name}" is not exported by ${pkg}`)
      checkHref(file, it.href, `api ${g.name}/${it.name}`)
    }
  }

  for (const href of [product.links.docs, product.end.cta.href])
    checkHref(file, href, 'link')
  product.sources.forEach((s, i) => checkSource(file, s, i))
  return product
}

type Catalog = {
  categories: Category[]
  entries: IndexEntry[]
  products: Map<string, Product>
}

let catalog: Catalog | null = null

function load(): Catalog {
  if (catalog) return catalog
  const { categories, entries } = loadIndex()
  const index = new Map(entries.map((e) => [e.id, e]))
  const products = new Map<string, Product>()
  const files = readdirSync(/*turbopackIgnore: true*/ DIR).filter((f) => f.endsWith('.json') && !f.startsWith('_'))
  for (const file of files) {
    const raw = interpolate(file, readJson(file)) as Json
    const p = parseProduct(file, raw, index)
    products.set(p.id, p)
  }
  catalog = { categories, entries, products }
  return catalog
}

// ---------------------------------------------------------------------------
// Public API (server components, sitemap, llms.txt)
// ---------------------------------------------------------------------------

/** Written products in _index.json order. */
export function getProducts(): Product[] {
  const { entries, products } = load()
  return entries.flatMap((e) => products.get(e.id) ?? [])
}

export function getProduct(id: string): Product | undefined {
  return load().products.get(id)
}

/** Every _index.json entry (planned too), with whether a page exists. */
export function getCatalog() {
  const { categories, entries, products } = load()
  return categories.map((c) => ({
    ...c,
    entries: entries
      .filter((e) => e.category === c.id)
      .map((e) => ({ ...e, hasPage: products.has(e.id) })),
  }))
}

export function getIndexEntry(id: string): IndexEntry | undefined {
  return load().entries.find((e) => e.id === id)
}

export const productHref = (id: string) => `/products/${id}`

/** href for a product id: its page if written, else its docs. */
export function hrefFor(id: string): string {
  const { products, entries } = load()
  if (products.has(id)) return productHref(id)
  return entries.find((e) => e.id === id)?.docs ?? '/docs'
}

export const UI_GITHUB = GITHUB

/** "@vitus-labs/kinetic +1" — first package plus a count, for cards. */
export const pkgShort = (pkgs: string[]) =>
  pkgs.length > 1 ? `${pkgs[0]} +${pkgs.length - 1}` : (pkgs[0] ?? '')
