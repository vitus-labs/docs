# Product pages — content guide

`/products` and `/products/<id>` are generated from the JSON files in this
folder. `src/lib/products.ts` loads and validates them **at build time**: a
missing field, an unknown related id, an API name the package doesn't export,
a link to a docs page that doesn't exist, or a source that can't be found
fails `bun run build`. Exemplars: `styler.json`, `rocketstyle.json`.

## Files

| File | Purpose |
| --- | --- |
| `_index.json` | Categories (fixed six: `styling`, `layout`, `motion`, `hooks`, `engines`, `tooling`) and **every** planned product: `id`, `name`, `package[]`, `category`, `docs`, `pitch`. The `/products` index lists all of them; entries without a `<id>.json` link to their docs. |
| `<id>.json` | A written product. The file name must equal `id`, and the id must be in `_index.json` with the same `category`. Writing the file is all it takes to publish the page, add it to the sitemap and llms.txt, and point the landing's package card at it. |

`package`, `pitch` and the docs link come from `_index.json` — don't repeat
them in the product file.

## Schema (`<id>.json`)

Types: `Product` in `src/lib/products.ts`. Text fields accept inline
`` `code` `` and `**strong**`; nothing else is parsed.

| Field | Rules |
| --- | --- |
| `id`, `name`, `category` | `id` = file name; `category` = the `_index.json` one. |
| `links` | `docs` (internal `/docs/...`, must exist), `github`, `npm`. |
| `seo` | `title` (no "\| Vitus Labs" — added), `description` (~160 chars). |
| `hero` | `title`, `accent` (exact substring of `title`, rendered italic lime — use the last phrase), `lede` (2–3 sentences), `install` (one command). |
| `stats` | 2–4 `{ value, label }` for the spec card. Short values. |
| `why` | `title`, optional `accent`, **3–4** `items { title, text }`. |
| `difference` | `title`, `accent?`, `text?`, `before` / `after`: `{ label, caption, code, lang?, file? }`. Before = the common alternative (another library or hand-rolled code), after = ours. Same task on both sides. |
| `demo` | `{ title, accent?, text, component }` or `null`. `component` must be a registered island (`DEMO_COMPONENTS` in products.ts → `src/components/products/demos/`). Islands read their output from the real DOM/stylesheet; don't fake results. |
| `features` | `title`, `accent?`, ≥3 `items { name, text }`. `name` is mono (an API or short label), `text` a lowercase fragment. |
| `api` | `title`, `accent?`, `groups[{ name, from?, items[{ name, href, type? }] }]`. Plain names are checked against the exports of `from` (default: the product's first package) in `node_modules/<pkg>/lib/index.d.ts`; names starting with `.` are chain methods and skip that check. `href` → a docs anchor; a missing page fails the build, a missing heading warns. |
| `limits` | `title`, `accent?`, ≥2 `items { title, text }` — when **not** to use it and what to use instead. |
| `recipes` | ≥1 `{ title, text, code, lang?, file? }`. Real, runnable-looking code. |
| `faq` | ≥2 `{ q, a }`. |
| `related` | 1–4 ids from `_index.json` (not itself). Unwritten ones link to their docs. |
| `end` | `title`, `accent?`, `cta { label, href }`. |
| `sources` | ≥1 `{ claim, path, match? }` — see below. Rendered as a collapsed "Sources" list at the bottom of the page. |

`lang` is one of `tsx` (default), `ts`, `bash`, `css`, `json`. Code is
highlighted at build time with Shiki (fumadocs' copy) using the brand's
`--vl-code-*` CSS variables, so it follows light/dark with zero client JS.

### Numbers: use fact placeholders

Never hard-code a number that `src/lib/facts.ts` derives from the installed
packages. Write `{{stylerKb}}`, `{{version}}`, `{{packages}}`, `{{hooks}}`,
`{{presets}}`, `{{cssProps}}`, `{{primitives}}` anywhere in a string; an
unknown placeholder fails the build.

## Sources — no claim without one

Every factual statement on the page (sizes, counts, behaviour, defaults,
limits, comparisons, "this site uses it") needs a `sources[]` entry:

```json
{ "claim": "Lookup caches capped at 10,000 entries", "path": "ui-system:packages/styler/src/sheet.ts", "match": "const DEFAULT_MAX_CACHE_SIZE = 10000" }
```

`path` is `<scheme>:<path>`:

| Scheme | Resolves to | Checked |
| --- | --- | --- |
| `npm:<pkg>/<file>` | the installed package, e.g. `npm:@vitus-labs/styler/README.md`, `.../lib/index.d.ts` | always |
| `ui-system:<path>` | `vitus-labs/ui-system` at the released tag (links to `blob/v<version>`) | when a checkout exists |
| `tools:<path>` | `vitus-labs/tools` | when a checkout exists |
| `site:<path>` | this repo | always |

Repo checkouts default to siblings of this repo (`../ui-system`, `../tools`);
override with `VL_UI_SYSTEM_DIR` / `VL_TOOLS_DIR`. Without a checkout,
repo paths are skipped with one warning; set `VL_PRODUCTS_STRICT=1` (do this
in CI) to make that an error. **Make sure the checkout is at the released tag**
(`git -C ../ui-system checkout v<version>`), or you'll be verifying unreleased code.

`match` (optional, recommended) is literal text that must occur in the file —
the build fails if it doesn't, so a claim can't silently outlive the code that
backed it. Keep matches short and on one line.

Author-run benchmarks must say so in the copy ("in the author's benchmark").
If a README and the source disagree, the source wins (e.g. an older styler
README said `forwardRef`; the code uses React 19 ref-as-prop).

## Writing rules

- **Tone**: plain, specific, confident without hype. Short sentences. Say what
  it does, then why that matters. No "blazing", "revolutionary", "simply".
- **Headings**: big statement + an `accent` phrase at the end (italic lime).
  Keep titles to ~6 words.
- **Honest limits**: at least two real reasons not to use it, each with the
  alternative. Pull them from the source (peer ranges, type gaps, dev-only
  checks, SSR caveats), not from imagination.
- **Comparisons**: name the alternative only in `difference` and where a
  measured comparison exists (with a source). Be fair to it.
- **Code**: matches the released API — check the `.d.ts`. Imports included.
- **Punctuation**: no em dashes in body copy (the mono eyebrows use "—" as
  a marker; that's the only place). British/American: American.
- Don't import `@vitus-labs/*` runtime into anything server-side; product
  data stays JSON.

## Adding a live demo

1. Add `src/components/products/demos/<Name>Demo.tsx` (`'use client'`,
   `import '@/ui/init'`), taking `{ sourceHtml }`.
2. Register it in `demos/index.tsx` (lazy `next/dynamic`), its displayed
   source in `demos/sources.ts`, and its id in `DEMO_COMPONENTS`.
3. Use only packages the landing already ships, unless the page needs more.

## Checklist

- [ ] `<id>.json` validates (`bun run build`)
- [ ] every number via `{{fact}}` or backed by a source
- [ ] every claim in `sources[]`, with `match` where possible
- [ ] API names exist; anchors open the right heading
- [ ] screenshots at 1440 and 390, light and dark; no horizontal scroll
