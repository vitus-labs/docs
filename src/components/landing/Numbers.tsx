import Link from 'next/link'
import { Bars } from '@/components/Bars'
import { benchmarks, facts } from '@/lib/facts'
import { Lead, Mono, Section } from '@/ui'
import { SectionHead } from './SectionHead'

const x = (n: number) => `${n.toFixed(1)}×`

/** Three claims, each with the numbers it comes from (content/benchmarks.json). */
export function Numbers() {
  const { page, sizeKb } = benchmarks
  return (
    <Section id="numbers">
      <SectionHead
        eyebrow="— Proof, not adjectives"
        title={
          <>
            Small engine,
            <br />
            <em>quick server.</em>
          </>
        }
        aside="Styler against the two libraries it can replace, measured the same way on the same day."
      />
      <div className="vl-numbers">
        <div className="vl-number">
          <b>{x(sizeKb.styledComponents / facts.stylerKb)}</b>
          <h3>smaller than styled-components</h3>
          <Bars
            unit="KB"
            digits={2}
            rows={[
              { name: 'styler', value: facts.stylerKb, self: true },
              { name: 'Emotion', value: sizeKb.emotion },
              { name: 'styled-components', value: sizeKb.styledComponents },
            ]}
          />
          <Mono state="muted" className="vl-number-foot">
            min + gzip · React external
          </Mono>
        </div>
        <div className="vl-number">
          <b>{x(page.styledComponents / page.styler)}</b>
          <h3>faster page on the server</h3>
          <Bars
            unit="ms"
            digits={2}
            rows={[
              { name: 'styler', value: page.styler, self: true },
              { name: 'styled-components', value: page.styledComponents },
              { name: 'Emotion', value: page.emotion },
            ]}
          />
          <Mono state="muted" className="vl-number-foot">
            1,000 elements · less is better
          </Mono>
        </div>
        <div className="vl-number">
          <b>{facts.thirdPartyDeps}</b>
          <h3>third-party runtime dependencies</h3>
          <Lead size="md">
            Our packages bring no other libraries along. React, and
            the engine you choose to connect, are peer dependencies.
          </Lead>
          <Mono state="muted" className="vl-number-foot">
            across all {facts.packages} packages
          </Mono>
        </div>
      </div>
      <Lead size="md" className="vl-number-note">
        Where it isn&apos;t faster: mounting and updating in the browser is a tie with both, because
        React does most of the work there. And goober is smaller, at {sizeKb.goober} KB. Synthetic benchmarks, run by us;{' '}
        <Link href="/blog/run-our-benchmarks" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>
          see how we measure
        </Link>
        .
      </Lead>
    </Section>
  )
}
