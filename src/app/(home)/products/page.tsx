import type { Metadata } from 'next'
import { Footer } from '@/components/landing/Footer'
import { facts } from '@/lib/facts'
import { getCatalog, hrefFor, pkgShort } from '@/lib/products'
import { CardLink, Col, Eyebrow, Heading, Lead, Mono, Row, Section, Stagger } from '@/ui'

const TITLE = 'Products'
const DESCRIPTION = `The Vitus Labs ui-system, product by product: styling, layout, motion, hooks, CSS engines and tooling. ${facts.packages} packages, released together at v${facts.version}.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/products' },
  openGraph: { title: 'Products | Vitus Labs', description: DESCRIPTION, url: '/products' },
  twitter: { card: 'summary_large_image', title: 'Products | Vitus Labs', description: DESCRIPTION },
}

// Server component: catalog from content/products (_index.json + written
// product files). Entries without a product page yet link to their docs.
export default function ProductsIndex() {
  const catalog = getCatalog()

  return (
    <main className="vl-landing vl-product vl-product-index">
      <section className="vl-product-hero is-index" aria-labelledby="products-title">
        <div className="vl-hero-bg" aria-hidden>
          <div className="aurora" />
          <div className="grid" />
          <div className="vignette" />
        </div>
        <Section spacing="none">
          <Row gap={{ xs: 32, md: 48 }} css="align-items: flex-end; position: relative; z-index: 1;">
            <Col size={{ xs: 12, lg: 8 }} css="gap: 0;">
              <Eyebrow css="margin-bottom: 24px;">
                — {facts.packages} packages · v{facts.version}
              </Eyebrow>
              <Heading tag="h1" size="display" id="products-title" css="margin-bottom: 28px;">
                One system,
                <br />
                <em>every layer.</em>
              </Heading>
              <Lead size="xl">
                From the {facts.stylerKb}&nbsp;KB CSS engine up to the grid, motion and
                hooks. Each piece works on its own and composes with the rest.
              </Lead>
            </Col>
            <Col size={{ xs: 12, lg: 4 }}>
              <nav className="vl-cat-nav" aria-label="Categories">
                {catalog.map((c) => (
                  <a key={c.id} href={`#${c.id}`}>
                    <span>{c.name}</span>
                    <small>{c.entries.length}</small>
                  </a>
                ))}
              </nav>
            </Col>
          </Row>
        </Section>
      </section>

      <Section id="catalog">
        <div className="vl-catalog">
          {catalog.map((c) => (
            <Row key={c.id} id={c.id} gap={{ xs: 20, lg: 48 }} css="align-items: flex-start;" className="vl-cat-row">
              <Col size={{ xs: 12, lg: 4 }} css="gap: 12px;">
                <Eyebrow>— {String(catalog.indexOf(c) + 1).padStart(2, '0')}</Eyebrow>
                <Heading size="card">{c.name}</Heading>
                <Lead size="md" css="max-width: 340px;">
                  {c.blurb}
                </Lead>
              </Col>
              <Col size={{ xs: 12, lg: 8 }}>
                <Stagger layout="pairs" interval={45}>
                  {c.entries.map((e) => (
                    <CardLink key={e.id} href={hrefFor(e.id)}>
                      <div className="vl-prod-card-top">
                        <Mono state={e.hasPage ? 'accent' : 'default'}>{pkgShort(e.package)}</Mono>
                      </div>
                      <Heading tag="h3" size="card">
                        {e.name}
                      </Heading>
                      <Lead size="sm">{e.pitch}</Lead>
                      <span className={e.hasPage ? 'vl-prod-badge is-page' : 'vl-prod-badge'}>
                        {e.hasPage ? 'Product page' : 'Docs'}
                      </span>
                    </CardLink>
                  ))}
                </Stagger>
              </Col>
            </Row>
          ))}
        </div>
      </Section>
      <Footer />
    </main>
  )
}
