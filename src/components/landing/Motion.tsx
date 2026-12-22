import { EXAMPLES } from '@/examples'
import { ButtonLink, Section } from '@/ui'
import { SectionHead } from './SectionHead'

const SHOWN = ['toasts', 'accordion']

/** Two of the /examples, live on the home page. */
export function Motion() {
  return (
    <Section id="motion">
      <SectionHead
        eyebrow="— Try it"
        title={
          <>
            Click them.
            <br />
            <em>Interrupt them.</em>
          </>
        }
        aside="Lists that animate items in and out, and panels that open to their real height. The browser runs the frames."
      />
      <div className="vl-pair">
        {EXAMPLES.filter((e) => SHOWN.includes(e.id)).map(({ id, title, Component }) => (
          <div key={id} className="vl-example-stage" role="group" aria-label={title}>
            <Component />
          </div>
        ))}
      </div>
      <div className="vl-section-more">
        <ButtonLink href="/examples">
          All {EXAMPLES.length} examples, with source <span aria-hidden>→</span>
        </ButtonLink>
      </div>
    </Section>
  )
}
