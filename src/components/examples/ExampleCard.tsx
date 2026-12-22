import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import Link from 'next/link'
import { CodeWindow } from '@/components/products/CodeWindow'
import { highlight } from '@/components/products/highlight'
import type { Example } from '@/examples'
import { getIndexEntry, hrefFor } from '@/lib/products'
import { Heading, Lead } from '@/ui'
import { CopyCode } from './CopyCode'

/** The file that runs, exactly as shown. */
const sourceOf = (file: string) =>
  readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), 'src', 'examples', `${file}.tsx`), 'utf8').trim()

/** One live example next to its own source. */
export async function ExampleCard({ example }: { example: Example }) {
  const { id, title, text, uses, file, Component } = example
  const html = await highlight(sourceOf(file))
  return (
    <article id={id} className="vl-example" aria-labelledby={`${id}-title`}>
      <header className="vl-example-head">
        <Heading tag="h2" size="card" id={`${id}-title`}>
          <a href={`#${id}`}>{title}</a>
        </Heading>
        <Lead size="md">{text}</Lead>
        <ul className="vl-example-uses" aria-label="Packages used">
          {uses.map((p) => (
            <li key={p}>
              <Link href={hrefFor(p)}>{getIndexEntry(p)?.name ?? p}</Link>
            </li>
          ))}
        </ul>
      </header>
      <div className="vl-example-stage">
        <Component />
      </div>
      <div className="vl-example-code">
        <CodeWindow html={html} title={`${file}.tsx`} badge={<CopyCode name={`${file}.tsx`} />} />
      </div>
    </article>
  )
}
