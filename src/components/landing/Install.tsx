import { facts } from '@/lib/facts'
import { ButtonLink, Card, Col, Eyebrow, Heading, Lead, Row, Section } from '@/ui'

export function Install() {
  return (
    <Section id="install">
      <Card variant="panel" className="vl-install">
        <Row gap={{ xs: 32, md: 48 }} css="align-items: center; position: relative;">
          <Col size={{ xs: 12, lg: 6 }} css="gap: 16px;">
            <Eyebrow state="muted">— Four packages to render</Eyebrow>
            <Heading size="block">
              Install the engine.
              <br />
              Compose the rest.
            </Heading>
            <Lead size="lg">
              core, a connector, elements and unistyle are enough to render.
              Add rocketstyle, coolgrid, hooks or kinetic when you need them —
              every package ships at v{facts.version}. MIT licensed.
            </Lead>
            <div className="vl-hero-ctas" style={{ marginTop: 8 }}>
              <ButtonLink href="/docs/getting-started" state="primary">
                Read the guide <span aria-hidden>→</span>
              </ButtonLink>
              <ButtonLink href="https://www.npmjs.com/org/vitus-labs">
                npm ↗
              </ButtonLink>
            </div>
          </Col>
          <Col size={{ xs: 12, lg: 6 }}>
            <Card variant="terminal">
              <div className="vl-window-head">
                <span className="dots" aria-hidden>
                  <span />
                  <span />
                  <span />
                </span>
                <span>~/my-app</span>
              </div>
              <pre className="vl-code vl-shell">
                <span className="cm"># core + engine + primitives</span>
                {'\n'}
                <span className="prompt">$</span> npm i @vitus-labs/core \{'\n'}
                {'    '}@vitus-labs/connector-styler \{'\n'}
                {'    '}@vitus-labs/elements @vitus-labs/unistyle
                {'\n\n'}
                <span className="cm"># once, before the first render</span>
                {'\n'}
                <span className="fn">init</span>({'{ ...connector, component: '}
                <span className="str">'div'</span>
                {', textComponent: '}
                <span className="str">'span'</span>
                {' })'}
                {'\n\n'}
                <span className="cm"># peer: react ≥ 19</span>
                <span className="cursor" aria-hidden />
              </pre>
            </Card>
          </Col>
        </Row>
      </Card>
    </Section>
  )
}
