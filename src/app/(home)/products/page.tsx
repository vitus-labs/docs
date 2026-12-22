import type { Metadata } from 'next'
import { Footer } from '@/components/landing/Footer'
import { ProductIcon } from '@/components/products/ProductIcon'
import { facts } from '@/lib/facts'
import { type CategoryId, getCatalog, getProduct, hrefFor, pkgShort } from '@/lib/products'
import { ButtonLink, CardLink, Col, Eyebrow, Heading, Lead, Mono, Row, Section, Stagger } from '@/ui'

const TITLE = 'Products'
const DESCRIPTION = `The Vitus Labs ui-system, product by product: styling, layout, motion, hooks, CSS engines and tooling. ${facts.packages} packages, released together at v${facts.version}.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/products' },
  openGraph: { title: 'Products | Vitus Labs', description: DESCRIPTION, url: '/products' },
  twitter: { card: 'summary_large_image', title: 'Products | Vitus Labs', description: DESCRIPTION },
}

// The catalog has six categories, three of them with a single product. Shown
// as three groups so every row of cards is full.
const GROUPS: { id: string; name: string; blurb: string; from: CategoryId[]; wide: string[] }[] = [
  {
    id: 'styling',
    name: 'Style it',
    blurb: 'The CSS engine, the systems that turn props into styles, and the adapters that let you swap the engine.',
    from: ['styling', 'engines'],
    wide: ['styler', 'connectors'],
  },
  {
    id: 'interface',
    name: 'Build the interface',
    blurb: 'Primitives, a grid, motion and hooks. Each one installs on its own.',
    from: ['layout', 'motion', 'hooks'],
    wide: ['kinetic'],
  },
  {
    id: 'tooling',
    name: 'Ship it',
    blurb: 'Build, test, document and inspect libraries. Made for this system, usable in any TypeScript repo.',
    from: ['tooling'],
    wide: ['tools-rolldown'],
  },
]

// Which of a product's stats to show on its card (default: the first).
const STAT: Record<string, number> = { kinetic: 1, coolgrid: 1, 'tools-storybook': 1, 'tools-atlas': 2, 'tools-vitest': 1 }

// Server component: catalog from content/products (_index.json + written
// product files). Entries without a product page yet link to their docs.
export default function ProductsIndex() {
  const catalog = getCatalog()
  const groups = GROUPS.map((g) => ({
    ...g,
    entries: g.from.flatMap((id) => catalog.find((c) => c.id === id)?.entries ?? []),
  }))
  const total = groups.reduce((n, g) => n + g.entries.length, 0)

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
                — {total} products · v{facts.version}
              </Eyebrow>
              <Heading tag="h1" size="display" id="products-title" css="margin-bottom: 28px;">
                One system,
                <br />
                <em>every layer.</em>
              </Heading>
              <Lead size="xl">
                From the {facts.stylerKb}&nbsp;KB CSS engine up to the grid, motion and
                hooks. Take one product or all of them: they are tested and released together.
              </Lead>
            </Col>
            <Col size={{ xs: 12, lg: 4 }}>
              <nav className="vl-cat-nav" aria-label="Product groups">
                {groups.map((g) => (
                  <a key={g.id} href={`#${g.id}`}>
                    <span>{g.name}</span>
                    <small>{g.entries.length}</small>
                  </a>
                ))}
              </nav>
            </Col>
          </Row>
        </Section>
      </section>

      {groups.map((g, i) => (
        <Section key={g.id} id={g.id}>
          <div className="vl-group-head">
            <Heading size="block">{g.name}</Heading>
            <Lead size="lg">{g.blurb}</Lead>
          </div>
          <Stagger layout="catalog" interval={45} wide={g.entries.map((e) => g.wide.includes(e.id))}>
            {g.entries.map((e) => {
              const product = getProduct(e.id)
              const stat = product?.stats[STAT[e.id] ?? 0]
              return (
                <CardLink key={e.id} href={hrefFor(e.id)} variant="product">
                  <span className="vl-prod-card-top">
                    <ProductIcon id={e.id} />
                    <Heading tag="h3" size="card">
                      {e.name}
                    </Heading>
                  </span>
                  <Lead size="md">{e.pitch}</Lead>
                  {stat && (
                    <span className="vl-prod-stat">
                      <b>{stat.value}</b>
                      <span>{stat.label}</span>
                    </span>
                  )}
                  <span className="vl-prod-pkg">
                    <Mono state="accent">{pkgShort(e.package)}</Mono>
                  </span>
                </CardLink>
              )
            })}
          </Stagger>
          {i === groups.length - 1 && (
            <div className="vl-hero-ctas" style={{ marginTop: 40 }}>
              <ButtonLink href="/examples" state="primary">
                See them running <span aria-hidden>→</span>
              </ButtonLink>
              <ButtonLink href="/docs/getting-started">Get started</ButtonLink>
            </div>
          )}
        </Section>
      ))}
      <Footer />
    </main>
  )
}
