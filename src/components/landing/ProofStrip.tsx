import { facts } from '@/lib/facts'
import { Bar, Card, Col, Eyebrow, Heading, Lead, Mono, Row, Section } from '@/ui'

// min+gz, React external — from @vitus-labs/styler's README size table.
// styler's own figure is read from the installed package at build time.
const SC_KB = 17.89
const SIZES = [
  { name: 'goober', kb: 1.31 },
  { name: '@vitus-labs/styler', kb: facts.stylerKb, self: true },
  { name: '@emotion/react + styled', kb: 16.59 },
  { name: 'styled-components', kb: SC_KB },
]
const MAX = Math.max(...SIZES.map((s) => s.kb))

export function ProofStrip() {
  return (
    <Section id="size">
      <Row gap={{ xs: 32, md: 48 }} css="align-items: center;">
        <Col size={{ xs: 12, lg: 5 }} css="gap: 16px;">
          <Eyebrow>— Proof, not adjectives</Eyebrow>
          <Heading size="block">
            A full engine for <em>~{Math.round(facts.stylerKb)} KB.</em>
          </Heading>
          <Lead size="lg">
            Styled components, <strong>css</strong>, keyframes, global styles
            and theming — with streaming SSR through React 19{' '}
            <strong>&lt;style precedence&gt;</strong>.{' '}
            {(SC_KB / facts.stylerKb).toFixed(1)}× smaller than
            styled-components.
          </Lead>
        </Col>
        <Col size={{ xs: 12, lg: 7 }}>
          <Card variant="panel" tag="figure" css="margin: 0; gap: 22px;">
            {SIZES.map((s) => (
              <div key={s.name} className="vl-size-row">
                <div className="vl-size-meta">
                  <Mono state={s.self ? 'accent' : undefined}>{s.name}</Mono>
                  <Mono state={s.self ? 'accent' : undefined}>
                    {s.kb.toFixed(2)} KB
                  </Mono>
                </div>
                <Bar
                  state={s.self ? 'self' : 'other'}
                  style={{ width: `${(s.kb / MAX) * 100}%` }}
                />
              </div>
            ))}
            <Mono state="muted" tag="figcaption">
              min + gzip · React external · from the styler README
            </Mono>
          </Card>
        </Col>
      </Row>
    </Section>
  )
}
