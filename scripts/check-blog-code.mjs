// Type-checks the ```tsx and ```ts blocks of the blog posts against the
// installed packages, so a post can't show code that doesn't compile.
//
// Blocks of one post are checked together. A block with title="src/ui/theme.ts"
// becomes that file, so the others can import it. Skip a block that can't
// stand alone with ```tsx nocheck.
//
// UI_SYSTEM_DIR=../ui-system checks against a built local checkout instead.
import { spawn } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import { dirname, join, resolve } from 'node:path'

const POSTS = 'content/blog'
const DIR = '.blog-check'
rmSync(DIR, { recursive: true, force: true })

/** Writes the blocks of a post into its folder and returns how many there are. */
const extract = (file) => {
  const dir = join(DIR, file.replace('.mdx', ''))
  const lines = readFileSync(join(POSTS, file), 'utf8').split('\n')
  let count = 0
  let block // { name, start } inside a checked block, null inside another one
  lines.forEach((line, i) => {
    if (block === undefined) {
      if (!line.startsWith('```')) return
      const [, lang, meta] = /^```(tsx?)\b(.*)/.exec(line) ?? []
      const name = /title="([^"]+)"/.exec(meta ?? '')?.[1] ?? `line-${i + 1}.${lang}`
      block = lang && !/\bnocheck\b/.test(meta) ? { name, start: i + 1 } : null
    } else if (line.startsWith('```')) {
      if (block) {
        // blank lines keep the post's line numbers in the errors
        const code = `${'\n'.repeat(block.start)}${lines.slice(block.start, i).join('\n')}\nexport {}\n`
        const path = join(dir, block.name)
        mkdirSync(dirname(path), { recursive: true })
        writeFileSync(path, code)
        count++
      }
      block = undefined
    }
  })
  return count && { dir, count }
}

const local = process.env.UI_SYSTEM_DIR
const compilerOptions = {
  incremental: false,
  noUnusedLocals: false,
  plugins: [],
  noImplicitAny: false,
  ...(local && { paths: { '@vitus-labs/*': [resolve(local, 'packages/*/lib/index.d.ts')] } }),
}
const check = ({ dir }) =>
  new Promise((done) => {
    writeFileSync(
      join(dir, 'tsconfig.json'),
      JSON.stringify({
        extends: '../../tsconfig.json',
        compilerOptions,
        include: ['**/*.ts', '**/*.tsx', '../../next-env.d.ts'],
        exclude: [],
      }),
    )
    const tsc = spawn('node_modules/.bin/tsc', ['-p', dir, '--pretty', 'false'])
    let output = ''
    for (const stream of [tsc.stdout, tsc.stderr]) stream.on('data', (d) => (output += d))
    tsc.on('close', (code) => done(code ? output || `${dir}: tsc failed` : ''))
  })

const posts = readdirSync(POSTS)
  .filter((f) => f.endsWith('.mdx'))
  .map(extract)
  .filter(Boolean)
const queue = [...posts]
const errors = []
await Promise.all(
  Array.from({ length: Math.min(4, availableParallelism()) }, async () => {
    for (let post = queue.shift(); post; post = queue.shift()) {
      const output = await check(post)
      if (output) errors.push(output)
    }
  }),
)
if (!process.env.KEEP) rmSync(DIR, { recursive: true, force: true })

const count = posts.reduce((n, p) => n + p.count, 0)
console.log(errors.length ? errors.join('\n') : `blog code: ${count} blocks in ${posts.length} posts compile`)
process.exitCode = errors.length ? 1 : 0
