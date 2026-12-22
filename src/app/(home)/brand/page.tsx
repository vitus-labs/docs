import type { Metadata } from 'next'
import { PackageMark } from '@/components/brand/Glyph'
import { Footer } from '@/components/landing/Footer'
import { COLORS } from '@/lib/brand'
import { ogImage, pageMeta } from '@/lib/meta'
import { getProducts, productHref } from '@/lib/products'
import { CardLink, Col, Eyebrow, Heading, Lead, Mono, Row, Section, Stagger } from '@/ui'
import './brand.css'

export const metadata: Metadata = pageMeta({
  title: 'Brand',
  description: 'The Vitus Labs logo, package marks, colours and typefaces, with files to download.',
  path: '/brand',
  image: ogImage('brand'),
})

const LOGOS = [
  {
    name: 'Mark for light backgrounds',
    on: 'paper',
    files: [{ label: 'SVG', href: '/brand/vitus-labs-mark-light.svg' }],
    src: '/brand/vitus-labs-mark-light.svg',
  },
  {
    name: 'Mark for dark backgrounds',
    on: 'ink',
    files: [{ label: 'SVG', href: '/brand/vitus-labs-mark-dark.svg' }],
    src: '/brand/vitus-labs-mark-dark.svg',
  },
  {
    name: 'Icon',
    on: 'plain',
    files: [
      { label: 'SVG', href: '/brand/vitus-labs-icon.svg' },
      { label: 'PNG', href: '/brand/vitus-labs-icon.png' },
    ],
    src: '/brand/vitus-labs-icon.svg',
  },
]

const SWATCHES = [
  { name: 'Ink', hex: COLORS.ink, use: 'Text on light, background in dark mode' },
  { name: 'Paper', hex: COLORS.paper, use: 'Background in light mode, text on dark' },
  { name: 'Acid', hex: COLORS.acid, use: 'The accent on dark, and the icon' },
  { name: 'Acid deep', hex: COLORS.acidDeep, use: 'The accent on light' },
  { name: 'Cobalt', hex: COLORS.cobalt, use: 'Engine packages' },
  { name: 'Signal', hex: COLORS.signal, use: 'Motion packages' },
]

const RULES = [
  { do: 'Leave space around the mark: at least a quarter of its width.', dont: 'Stretch it, rotate it or add effects.' },
  { do: 'Use the version made for your background.', dont: 'Change its colours.' },
  { do: 'Write “Vitus Labs” in text, and package names in lower case with their scope: @vitus-labs/styler.', dont: 'Use the logo in a way that says we made or approved your product.' },
]

export default function BrandPage() {
  return (
    <div className="vl-landing vl-product vl-brand">
      <section className="vl-product-hero is-index" aria-labelledby="brand-title">
        <div className="vl-hero-bg" aria-hidden>
          <div className="aurora" />
          <div className="grid" />
          <div className="vignette" />
        </div>
        <Section spacing="none">
          <Row css="position: relative; z-index: 1;">
            <Col size={{ xs: 12, lg: 9 }} css="gap: 0;">
              <Eyebrow css="margin-bottom: 24px;">— Brand</Eyebrow>
              <Heading tag="h1" size="display" id="brand-title" css="margin-bottom: 28px;">
                Three layers,
                <br />
                <em>one point.</em>
              </Heading>
              <Lead size="xl">
                Writing about us, giving a talk or listing the packages? Take the files from here. No
                need to ask.
              </Lead>
            </Col>
          </Row>
        </Section>
      </section>

      <Section id="logo">
        <Heading size="block" css="margin-bottom: 32px;">
          Logo
        </Heading>
        <ul className="vl-brand-logos">
          {LOGOS.map((l) => (
            <li key={l.src}>
              <span className={`vl-brand-stage is-${l.on}`}>
                {/* biome-ignore lint/performance/noImgElement: an SVG file as it is, for a right-click and save */}
                <img src={l.src} alt={`Vitus Labs: ${l.name.toLowerCase()}`} width={120} height={120} />
              </span>
              <span className="vl-brand-files">
                <strong>{l.name}</strong>
                {l.files.map((f) => (
                  <a key={f.href} href={f.href} download aria-label={`Download ${l.name.toLowerCase()} as ${f.label}`}>
                    {f.label}
                  </a>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="colours">
        <Heading size="block" css="margin-bottom: 32px;">
          Colours
        </Heading>
        <ul className="vl-brand-swatches">
          {SWATCHES.map((s) => (
            <li key={s.name}>
              <span className="vl-brand-colour" style={{ background: s.hex }} aria-hidden />
              <strong>{s.name}</strong>
              <code>{s.hex.toUpperCase()}</code>
              <span>{s.use}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="type">
        <Heading size="block" css="margin-bottom: 32px;">
          Type
        </Heading>
        <div className="vl-brand-type">
          <div>
            <p className="is-sans" aria-hidden>
              Geist
            </p>
            <Lead size="md">Geist for headings and text. Headings are tight and medium, with one phrase in light italics.</Lead>
          </div>
          <div>
            <p className="is-mono" aria-hidden>
              Geist Mono
            </p>
            <Lead size="md">Geist Mono for code, labels and numbers.</Lead>
          </div>
        </div>
        <Lead size="md">
          Both are open source: <a className="vl-brand-link" href="https://github.com/vercel/geist-font">github.com/vercel/geist-font</a>
        </Lead>
      </Section>

      <Section id="marks">
        <div className="vl-group-head">
          <Heading size="block">Product marks</Heading>
          <Lead size="lg">
            One mark per product, built from the same shapes. The colour of the accent tells the family.
          </Lead>
        </div>
        <Stagger layout="packages" interval={30}>
          {getProducts().map((p) => (
            <CardLink key={p.id} href={productHref(p.id)} variant="package">
              <PackageMark id={p.id} size={48} />
              <Mono>{p.name}</Mono>
            </CardLink>
          ))}
        </Stagger>
      </Section>

      <Section id="rules">
        <Heading size="block" css="margin-bottom: 32px;">
          Please
        </Heading>
        <div className="vl-brand-rules">
          <div>
            <h3>Do</h3>
            <ul>
              {RULES.map((r) => (
                <li key={r.do}>{r.do}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Don't</h3>
            <ul>
              {RULES.map((r) => (
                <li key={r.dont}>{r.dont}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Footer />
    </div>
  )
}
