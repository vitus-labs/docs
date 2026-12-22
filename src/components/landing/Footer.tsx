import Link from 'next/link'
import { facts } from '@/lib/facts'
import { Lead, Mono, Section } from '@/ui'
import { Lockup } from './Mark'

const COLUMNS = [
  {
    name: 'Learn',
    links: [
      { label: 'Getting started', href: '/docs/getting-started' },
      { label: 'Why Vitus Labs', href: '/docs/why' },
      { label: 'Examples', href: '/examples' },
      { label: 'Troubleshooting', href: '/docs/troubleshooting' },
    ],
  },
  {
    name: 'Guides',
    links: [
      { label: 'Design systems', href: '/docs/guides/building-a-design-system' },
      { label: 'Dark mode', href: '/docs/guides/theming-and-dark-mode' },
      { label: 'Server rendering', href: '/docs/guides/ssr-and-static-export' },
      { label: 'From styled-components', href: '/docs/migrate/from-styled-components' },
      { label: 'From Emotion', href: '/docs/migrate/from-emotion' },
    ],
  },
  {
    name: 'Products',
    links: [
      { label: 'Styler', href: '/products/styler' },
      { label: 'Rocketstyle', href: '/products/rocketstyle' },
      { label: 'Elements', href: '/products/elements' },
      { label: 'Kinetic', href: '/products/kinetic' },
      { label: 'All products', href: '/products' },
    ],
  },
  {
    name: 'Project',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Releases', href: '/releases' },
      { label: 'GitHub ↗', href: 'https://github.com/vitus-labs/ui-system' },
      { label: 'npm ↗', href: 'https://www.npmjs.com/org/vitus-labs' },
      { label: 'Logo and colours', href: '/brand' },
      { label: 'llms.txt', href: '/llms.txt' },
    ],
  },
]

export function Footer() {
  return (
    <Section spacing="none">
      <footer className="vl-footer">
        <div className="vl-footer-cols">
          <div className="vl-footer-brand">
            <Lockup size={28} />
            <Lead size="sm">
              A modular React UI system. This site is built with it.
            </Lead>
          </div>
          {COLUMNS.map((c) => (
            <nav key={c.name} className="vl-footer-col" aria-label={c.name}>
              <Mono state="muted">{c.name}</Mono>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith('/') && !l.href.endsWith('.txt') ? (
                      <Link href={l.href}>{l.label}</Link>
                    ) : (
                      <a href={l.href}>{l.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="vl-footer-base">
          <Mono state="muted">© {new Date().getFullYear()} vitus·labs · MIT</Mono>
          <Mono state="muted">v{facts.version}</Mono>
        </div>
      </footer>
    </Section>
  )
}
