import Link from 'next/link'
import { CopyCommand } from '@/components/products/CopyCommand'
import { Heading, Lead, Section } from '@/ui'
import { SectionHead } from './SectionHead'

const at = (...names: string[]) => `npm i ${names.map((n) => `@vitus-labs/${n}`).join(' ')}`

const PATHS = [
  {
    title: 'I’m building a design system',
    text: 'The engine, the primitives and rocketstyle for variants. This is the full setup.',
    command: at('core', 'styler', 'connector-styler', 'unistyle', 'elements', 'rocketstyle'),
    link: { href: '/docs/guides/building-a-design-system', label: 'Build a design system' },
  },
  {
    title: 'I’m coming from styled-components',
    text: 'Styler keeps the API you know. The guide lists the few things that differ.',
    command: at('styler', 'core'),
    link: { href: '/docs/migrate/from-styled-components', label: 'Migration guide' },
  },
  {
    title: 'I just need animation',
    text: 'Kinetic works with any styling, Tailwind classes included.',
    command: at('kinetic', 'hooks', 'core'),
    link: { href: '/docs/kinetic', label: 'Kinetic docs' },
  },
  {
    title: 'I’m on React Native',
    text: 'The same component code, with a connector that turns CSS into native styles.',
    command: at('core', 'connector-native', 'unistyle', 'elements', 'rocketstyle'),
    link: { href: '/docs/connectors/native', label: 'React Native setup' },
  },
]

export function Paths() {
  return (
    <Section id="start">
      <SectionHead
        eyebrow="— Start"
        title={
          <>
            Where are you
            <br />
            <em>starting from?</em>
          </>
        }
        aside="Four ways in. Every package is MIT licensed, and you only install the ones you use."
      />
      <div className="vl-paths">
        {PATHS.map((p) => (
          <div key={p.title} className="vl-path">
            <Heading tag="h3" size="card">
              {p.title}
            </Heading>
            <Lead size="md">{p.text}</Lead>
            <CopyCommand command={p.command} />
            <Link className="vl-path-link" href={p.link.href}>
              {p.link.label}
            </Link>
          </div>
        ))}
      </div>
    </Section>
  )
}
