# Blog

One `.mdx` file per post; the file name is the address (`/blog/<name>`). The
schema is in `source.config.ts`, the checks in `src/lib/blog.ts`. A post that
breaks them stops the build.

## Frontmatter

| Field | Rules |
| --- | --- |
| `title` | Up to 70 characters. Says what the reader gets. |
| `accent` | A part of the title, set in the accent style. |
| `description` | 60 to 170 characters. Shown in cards, search results and shares. |
| `date` | The day it is published. Never backdate. |
| `topic` | An id from `src/lib/topics.ts`. |
| `mark` | A product id from `src/lib/brand.ts`: its mark signs the cover and the share image. |
| `figure` | The idea in up to 10 characters, large on the cover: `0 → auto`. Every post has its own. |
| `order` | Order between posts of one day, lower first. |
| `cta` | The next step for the reader: `label` and an internal `href`. |

## Writing

- One idea per post. Start with the reader's problem, not with the package.
- Short sentences, plain words. Write "you".
- Every number has a source: our code, our docs, or `content/benchmarks.json`.
- Say where something doesn't help. It is why people believe the rest.
- Describe other libraries as they are today, and check on the day you write.
- Show it running where you can: `<Demo id="…" />` renders one of `src/examples`.

`bun run check:blog` type-checks every `tsx` and `ts` block against the
installed packages. Every block needs a language (`tree` for file trees and diagrams, `text` for plain text), or the build fails. Mark a block that can't stand alone with ` ```tsx nocheck `.

## Components

- `<Demo id="toasts">Caption.</Demo>`: a live example with a link to its source
- `<PageTime />`, `<BrowserTime />`, `<BundleSize />`: charts from `content/benchmarks.json`
- `<CommitsPerYear />`: a chart from `content/history.json`
- `<Note>…</Note>`: a limit or a requirement
