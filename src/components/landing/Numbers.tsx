import { bench, facts, sizes } from '@/lib/facts'
import { Bar, Lead, Mono, Section } from '@/ui'
import { SectionHead } from './SectionHead'

type Row = { name: string; value: number; self?: boolean }

const x = (n: number) => `${n.toFixed(1)}×`

function Bars({ rows, unit, digits = 0 }: { rows: Row[]; unit: string; digits?: number }) {
  const max = Math.max(...rows.map((r) => r.value))
  return (
    <>
      {rows.map((r) => (
        <div key={r.name} className="vl-size-row">
          <div className="vl-size-meta">
            <Mono state={r.self ? 'accent' : undefined}>{r.name}</Mono>
            <Mono state={r.self ? 'accent' : undefined}>
              {r.value.toFixed(digits)} {unit}
            </Mono>
          </div>
          <Bar state={r.self ? 'self' : 'other'} style={{ width: `${(r.value / max) * 100}%` }} />
        </div>
      ))}
    </>
  )
}

/** Three claims, each with the numbers it comes from (styler README tables). */
export function Numbers() {
  const ssr = bench.ssrStatic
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
        aside="Styler against the two libraries it can replace. The wins and the ties come from the same tables."
      />
      <div className="vl-numbers">
        <div className="vl-number">
          <b>{x(sizes.styledComponents / facts.stylerKb)}</b>
          <h3>smaller than styled-components</h3>
          <Bars
            unit="KB"
            digits={2}
            rows={[
              { name: 'styler', value: facts.stylerKb, self: true },
              { name: 'Emotion', value: sizes.emotion },
              { name: 'styled-components', value: sizes.styledComponents },
            ]}
          />
          <Mono state="muted" className="vl-number-foot">
            min + gzip · React external
          </Mono>
        </div>
        <div className="vl-number">
          <b>{x(ssr.styler / ssr.sc)}</b>
          <h3>faster server rendering, static styles</h3>
          <Bars
            unit="ops/s"
            rows={[
              { name: 'styler', value: ssr.styler, self: true },
              { name: 'Emotion', value: ssr.emotion },
              { name: 'styled-components', value: ssr.sc },
            ]}
          />
          <Mono state="muted" className="vl-number-foot">
            500 renders per run · more is better
          </Mono>
        </div>
        <div className="vl-number">
          <b>{facts.thirdPartyDeps}</b>
          <h3>third-party runtime dependencies</h3>
          <Lead size="md">
            Installing Vitus Labs packages brings in Vitus Labs packages and nothing else. React, and
            the engine you choose to connect, are peer dependencies.
          </Lead>
          <Mono state="muted" className="vl-number-foot">
            across all {facts.packages} packages
          </Mono>
        </div>
      </div>
      <Lead size="md" className="vl-number-note">
        Where it isn&apos;t faster: mounting and updating in the browser is a tie with both, because
        React does most of the work there. And goober is smaller, at {sizes.goober} KB. Synthetic benchmarks, run by us;{' '}
        <a href="https://github.com/vitus-labs/ui-system/tree/main/packages/styler#benchmarks">
          run them yourself
        </a>
        .
      </Lead>
    </Section>
  )
}
