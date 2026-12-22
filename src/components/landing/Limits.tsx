import { Heading, Lead, Section } from '@/ui'
import { SectionHead } from './SectionHead'

const LIMITS = [
  {
    title: 'You want finished components',
    text: 'These are building blocks. There is no ready-made date picker or data table, and no default look to start from.',
  },
  {
    title: 'You want no styling code in the browser',
    text: 'Styler resolves styles while rendering. For CSS that is fully extracted at build time, use CSS modules, Tailwind or vanilla-extract.',
  },
  {
    title: 'You style inside server components',
    text: 'The components render on the server, but they are client components in the Next.js App Router. A server component can use them, not define them.',
  },
  {
    title: 'You need drag or gestures',
    text: 'Kinetic covers enter, leave, stagger, height, springs and sliding lists. For values that follow a finger or a pointer, use Motion or react-spring.',
  },
]

export function Limits() {
  return (
    <Section id="limits">
      <SectionHead
        eyebrow="— Honest limits"
        title={
          <>
            When to pick
            <br />
            <em>something else.</em>
          </>
        }
        aside="React 19 or newer is required everywhere. These four are the other reasons to look elsewhere."
      />
      <ul className="vl-limits">
        {LIMITS.map((l) => (
          <li key={l.title}>
            <div>
              <Heading tag="h3" size="item">
                {l.title}
              </Heading>
              <Lead size="md" css="margin-top: 8px;">
                {l.text}
              </Lead>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
