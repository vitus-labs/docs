import { facts } from '@/lib/facts'
import { ButtonLink, Mono, Section } from '@/ui'
import { Lockup } from './Mark'

const LINKS = [
  { label: 'Docs', href: '/docs' },
  { label: 'Releases', href: '/releases' },
  { label: 'GitHub ↗', href: 'https://github.com/vitus-labs/ui-system' },
  { label: 'npm ↗', href: 'https://www.npmjs.com/org/vitus-labs' },
  { label: 'llms.txt', href: '/llms.txt' },
]

export function Footer() {
  return (
    <Section spacing="none">
      <footer className="vl-footer">
        <Lockup size={28} />
        <nav aria-label="Footer" className="vl-footer-links">
          {LINKS.map((l) => (
            <ButtonLink key={l.href} href={l.href} state="ghost" size="sm" mono>
              {l.label}
            </ButtonLink>
          ))}
        </nav>
        <Mono state="muted">
          © {new Date().getFullYear()} vitus·labs · MIT · v{facts.version}
        </Mono>
      </footer>
    </Section>
  )
}
