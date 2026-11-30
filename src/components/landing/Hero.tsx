import { facts } from '@/lib/facts'
import { ButtonLink, Col, Container, Heading, Lead, Row, Stats } from '@/ui'
import { HeroVisual } from './HeroVisual'
import { VerbRotator } from './VerbRotator'

export function Hero() {
  return (
    <section className="vl-hero" aria-labelledby="hero-title">
      {/* Aurora stack — pure CSS, kept out of the JS bundle */}
      <div className="vl-hero-bg" aria-hidden>
        <div className="conic" />
        <div className="aurora" />
        <div className="glow-2" />
        <div className="grid" />
        <div className="noise" />
        <div className="vignette" />
      </div>

      <Container width={1640} css="position: relative; z-index: 1;">
        <Row gap={{ xs: 32, md: 64 }} css="align-items: center;">
          <Col size={{ xs: 12, lg: 7 }}>
            <p className="vl-hero-tag">
              <span className="vl-dot-pulse" />
              <span>
                v{facts.version} · {facts.packages} packages · MIT · TypeScript-first
              </span>
            </p>

            <Heading
              tag="h1"
              size="display"
              id="hero-title"
              css="margin-bottom: 32px;"
            >
              Build, style
              <br />
              &amp; <VerbRotator />
              <br />
              React
              <br />
              apps <em>faster.</em>
            </Heading>

            <Lead size="xl" css="margin-bottom: 40px;">
              A modular React ecosystem — UI primitives, a{' '}
              <strong>{facts.stylerKb}&nbsp;KB</strong> CSS-in-JS engine
              (min+gz), multi-state styling, responsive layout, {facts.hooks}{' '}
              hooks and CSS-transition motion. This page is built with it.
            </Lead>

            <div className="vl-hero-ctas">
              <ButtonLink href="/docs/getting-started" state="primary">
                Get started <span aria-hidden>→</span>
              </ButtonLink>
              <ButtonLink href="/docs">Browse docs</ButtonLink>
              <ButtonLink
                href="https://github.com/vitus-labs/ui-system"
                state="ghost"
                mono
              >
                GitHub ↗
              </ButtonLink>
            </div>

            <Stats
              data={[
                { value: String(facts.packages), label: 'Packages' },
                { value: String(facts.stylerKb), label: 'KB styler (min+gz)' },
                { value: String(facts.hooks), label: 'React hooks' },
                { value: String(facts.presets), label: 'Motion presets' },
              ]}
            />
          </Col>

          <Col size={{ xs: 12, lg: 5 }}>
            <HeroVisual
              stylerKb={facts.stylerKb}
              presets={facts.presets}
              primitives={facts.primitives}
            />
          </Col>
        </Row>
      </Container>
    </section>
  )
}
