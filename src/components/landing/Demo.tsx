import { Section } from '@/ui'
import { LiveDemo } from './LiveDemo'
import { SectionHead } from './SectionHead'

export function Demo() {
  return (
    <Section id="demo">
      <SectionHead
        eyebrow="— Live, not a screenshot"
        title={
          <>
            Dimensions in,
            <br />
            <em>styles out.</em>
          </>
        }
        aside="This is the actual rocketstyle Button the page is built with. Flip a dimension and the component re-resolves its theme."
      />
      <LiveDemo />
    </Section>
  )
}
