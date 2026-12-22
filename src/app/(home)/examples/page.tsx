import type { Metadata } from 'next'
import Link from 'next/link'
import { ExampleCard } from '@/components/examples/ExampleCard'
import { Footer } from '@/components/landing/Footer'
import { EXAMPLES } from '@/examples'
import { ButtonLink, Col, Eyebrow, Heading, Lead, Row, Section } from '@/ui'

const TITLE = 'Examples'
const DESCRIPTION =
  'Live examples built with the Vitus Labs ui-system: buttons, pricing cards, toasts, an accordion, a menu, a modal, search and dark mode, each with its full source.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/examples' },
  openGraph: { title: 'Examples | Vitus Labs', description: DESCRIPTION, url: '/examples' },
  twitter: { card: 'summary_large_image', title: 'Examples | Vitus Labs', description: DESCRIPTION },
}

export default function ExamplesPage() {
  return (
    <main className="vl-landing vl-product">
      <section className="vl-product-hero is-index" aria-labelledby="examples-title">
        <div className="vl-hero-bg" aria-hidden>
          <div className="aurora" />
          <div className="grid" />
          <div className="vignette" />
        </div>
        <Section spacing="none">
          <Row gap={{ xs: 32, md: 48 }} css="align-items: flex-end; position: relative; z-index: 1;">
            <Col size={{ xs: 12, lg: 8 }} css="gap: 0;">
              <Eyebrow css="margin-bottom: 24px;">— {EXAMPLES.length} live examples</Eyebrow>
              <Heading tag="h1" size="display" id="examples-title" css="margin-bottom: 28px;">
                Use it here.
                <br />
                <em>Copy it there.</em>
              </Heading>
              <Lead size="xl" css="margin-bottom: 32px;">
                Every example runs on this page, and the code beside it is the file that runs.
                They need the one-time setup from <Link href="/docs/getting-started">Getting Started</Link>.
                Colours are CSS variables, so swap in your own.
              </Lead>
              <div className="vl-hero-ctas">
                <ButtonLink href="/docs/getting-started" state="primary">
                  Set it up <span aria-hidden>→</span>
                </ButtonLink>
                <ButtonLink href="/products">All products</ButtonLink>
              </div>
            </Col>
            <Col size={{ xs: 12, lg: 4 }}>
              <nav className="vl-cat-nav" aria-label="Examples">
                {EXAMPLES.map((e) => (
                  <a key={e.id} href={`#${e.id}`}>
                    <span>{e.title}</span>
                  </a>
                ))}
              </nav>
            </Col>
          </Row>
        </Section>
      </section>
      <Section>
        <div className="vl-examples">
          {EXAMPLES.map((e) => (
            <ExampleCard key={e.id} example={e} />
          ))}
        </div>
      </Section>
      <Footer />
    </main>
  )
}
