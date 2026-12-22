<p align="center">
  <a href="https://vitus-labs.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./public/brand/vitus-labs-mark-dark.svg">
      <img src="./public/brand/vitus-labs-mark-light.svg" alt="Vitus Labs" width="96" height="96">
    </picture>
  </a>
</p>

# vitus-labs.com

The website of [Vitus Labs](https://github.com/vitus-labs): home page, products, documentation, examples and blog. It's a static Next.js export on GitHub Pages, and its own interface is built with [`@vitus-labs/*`](https://github.com/vitus-labs/ui-system).

## Run it

You need [Bun](https://bun.sh) and Node 24 or newer.

```bash
bun install
bun run dev        # http://localhost:3000
bun run build      # static site in out/
```

## Where things are

| To change | Edit |
| --- | --- |
| A documentation page | `content/docs/**/*.mdx` |
| A blog post | `content/blog/*.mdx`; read [the writing rules](./content/blog/README.md) first |
| A product page | `content/products/*.json` |
| A live example | `src/examples/*.tsx`; the page shows the file itself |
| Benchmark numbers | `content/benchmarks.json`, the only place they're written for the home page and the blog |
| The logo, the marks or the brand colours | `src/lib/brand.ts`, then `bun run brand` to draw the icon files again |
| The components the site is made of | `src/ui` |

Versions, sizes and package counts are read from the installed packages during the build.

## Checks

```bash
bun run check:blog    # type-checks the code in every post
bunx tsc --noEmit
```

The build stops when a product page or a post links to a page that doesn't exist, or when a claim's source is gone from the package it refers to.

## Deploy

Every merge to `main` builds the site and publishes it. So does a dispatch from a release in `ui-system` or `tools`.
