import { CodeWindow } from '@/components/products/CodeWindow'
import { highlight } from '@/components/products/highlight'
import { Accented, Inline } from '@/components/products/inline'
import { getProduct } from '@/lib/products'
import { ButtonLink, Lead, Section } from '@/ui'
import { SectionHead } from './SectionHead'

/** Before / after from the rocketstyle product page: one source, checked at build time. */
export async function Compare() {
  const p = getProduct('rocketstyle')
  if (!p) throw new Error('Compare: rocketstyle product content is missing')
  const { title, accent, text, before, after } = p.difference
  const [beforeHtml, afterHtml] = await Promise.all([
    highlight(before.code, before.lang),
    highlight(after.code, after.lang),
  ])
  return (
    <Section id="compare">
      <SectionHead
        eyebrow="— Before / after"
        title={<Accented title={title} accent={accent} />}
        aside={text ? <Inline text={text} /> : 'The variants move out of the render function and into the definition.'}
      />
      <div className="vl-diff">
        {[
          { side: 'before', html: beforeHtml, code: before },
          { side: 'after', html: afterHtml, code: after },
        ].map(({ side, html, code }) => (
          <div key={side} className={`vl-diff-side vl-diff-${side}`}>
            <p className="vl-diff-label">
              <span className="vl-diff-tag">{side}</span>
              <span className="vl-mono">{code.label}</span>
            </p>
            <CodeWindow html={html} title={code.file} tone={side === 'after' ? 'accent' : 'muted'} />
            <Lead size="sm" css="margin-top: 14px;">
              <Inline text={code.caption} />
            </Lead>
          </div>
        ))}
      </div>
      <div className="vl-section-more">
        <ButtonLink href="/products/rocketstyle">
          How rocketstyle works <span aria-hidden>→</span>
        </ButtonLink>
      </div>
    </Section>
  )
}
