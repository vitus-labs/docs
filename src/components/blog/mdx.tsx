import defaultComponents from 'fumadocs-ui/mdx'
import type { MDXComponents } from 'mdx/types'
import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { Bars } from '@/components/Bars'
import { CopyCode } from '@/components/examples/CopyCode'
import { EXAMPLES } from '@/examples'
import { benchmarks, stylerSizeKb } from '@/lib/facts'
import history from '../../../content/history.json'
import { Card } from '@/ui'

/** A code block: file name (```tsx title="…"), copy button, build-time highlighting. */
function Code({ title, children, icon: _icon, ...props }: ComponentProps<'pre'> & { icon?: string }) {
  return (
    <div className="vl-codewin vl-post-code">
      <Card variant="terminal">
        <div className="vl-window-head">
          <span className="dots" aria-hidden>
            <span />
            <span />
            <span />
          </span>
          {title && <span className="vl-codewin-title">{title}</span>}
          <span className="vl-codewin-badge">
            <CopyCode name={title ?? 'code'} />
          </span>
        </div>
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region must be reachable by keyboard */}
        <pre {...props} tabIndex={0}>
          {children}
        </pre>
      </Card>
    </div>
  )
}

/** A live example from src/examples, inside a post. */
function Demo({ id, children }: { id: string; children?: ReactNode }) {
  const example = EXAMPLES.find((e) => e.id === id)
  if (!example) throw new Error(`<Demo id="${id}">: no such example`)
  const { Component } = example
  return (
    <figure className="vl-post-demo">
      <div className="vl-example-stage not-prose">
        <Component />
      </div>
      <figcaption>
        {children} <Link href={`/examples#${id}`}>See the full source</Link>
      </figcaption>
    </figure>
  )
}

function Figure({ children, caption }: { children: ReactNode; caption: ReactNode }) {
  return (
    <figure className="vl-post-figure">
      {children}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

const setup = `${benchmarks.machine}, Node ${benchmarks.node}, React ${benchmarks.react}, production mode. styled-components ${benchmarks.versions['styled-components']}, Emotion ${benchmarks.versions.emotion}. Our own synthetic test: `

const BENCHMARKS_URL = 'https://github.com/vitus-labs/ui-system/tree/main/packages/styler/benchmarks'

/** Milliseconds to render one page on the server. */
function PageTime() {
  const { page } = benchmarks
  return (
    <Figure
      caption={
        <>
          Milliseconds per page, less is better. 1,000 elements from 40 styled components. {setup}
          <a href={BENCHMARKS_URL}>run it yourself</a>.
        </>
      }
    >
      <Bars
        unit="ms"
        digits={2}
        rows={[
          { name: 'React with no styles', value: page.plainReact },
          { name: 'Styler', value: page.styler, self: true },
          { name: 'styled-components', value: page.styledComponents },
          { name: 'Emotion', value: page.emotion },
        ]}
      />
    </Figure>
  )
}

/** Milliseconds to update the same page in a browser. */
function BrowserTime() {
  const { browser } = benchmarks
  return (
    <Figure
      caption={
        <>
          Milliseconds to update 1,000 elements, JavaScript only, less is better. {browser.engine},{' '}
          {benchmarks.machine}, React {benchmarks.react}, production mode. Our own synthetic test:{' '}
          <a href={BENCHMARKS_URL}>run it yourself</a>.
        </>
      }
    >
      <Bars
        unit="ms"
        digits={2}
        rows={[
          { name: 'React with no styles', value: browser.plainReact.update },
          { name: 'Styler', value: browser.styler.update, self: true },
          { name: 'styled-components', value: browser.styledComponents.update },
          { name: 'Emotion', value: browser.emotion.update },
        ]}
      />
    </Figure>
  )
}

/** Download size of each library. */
function BundleSize() {
  const { sizeKb } = benchmarks
  return (
    <Figure caption="Kilobytes, minified and gzipped, full API, production build, React not included.">
      <Bars
        unit="KB"
        digits={2}
        rows={[
          { name: 'goober', value: sizeKb.goober },
          { name: 'Styler', value: stylerSizeKb, self: true },
          { name: 'Emotion', value: sizeKb.emotion },
          { name: 'styled-components', value: sizeKb.styledComponents },
        ]}
      />
    </Figure>
  )
}

/** Commits on main in each year of the ui-system repository. */
function CommitsPerYear() {
  const busiest = Math.max(...history.commits.map((y) => y.count))
  return (
    <Figure
      caption={
        <>
          Commits on the main branch of{' '}
          <a href="https://github.com/vitus-labs/ui-system/commits/main">ui-system</a>, counted on{' '}
          {history.counted}.
        </>
      }
    >
      <Bars
        unit="commits"
        rows={history.commits.map((y) => ({
          name: String(y.year),
          value: y.count,
          self: y.count === busiest,
        }))}
      />
    </Figure>
  )
}

/** An aside that matters: a limit, a trap, a requirement. */
function Note({ children }: { children: ReactNode }) {
  return <aside className="vl-post-note">{children}</aside>
}

/** Links to files (/llms.txt) are plain links: the router would look for a page. */
function A(props: ComponentProps<'a'>) {
  const Page = defaultComponents.a
  return /^\/[^#?]*\.\w+$/.test(props.href ?? '') ? <a {...props} /> : <Page {...props} />
}

export const postComponents: MDXComponents = {
  a: A,
  pre: Code,
  table: (props: ComponentProps<'table'>) => (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region must be reachable by keyboard
    <section className="vl-post-table" tabIndex={0} aria-label="Table">
      <table {...props} />
    </section>
  ),
  Demo,
  PageTime,
  BrowserTime,
  BundleSize,
  CommitsPerYear,
  Note,
}
