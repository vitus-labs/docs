import { facts, UI_PACKAGES } from '@/lib/facts'
import { getProducts, productHref } from '@/lib/products'
import { ButtonLink, CardLink, Heading, Lead, Mono, Section, Stagger } from '@/ui'
import { SectionHead } from './SectionHead'

type Pkg = (typeof UI_PACKAGES)[number]

const META: Record<Pkg, { title: string; desc: string; href: string }> = {
  core: {
    title: 'Core',
    desc: 'init(), the CSS-engine connector interface, theme Provider and utilities.',
    href: '/docs/core',
  },
  styler: {
    title: 'Styler',
    desc: `${facts.stylerKb} KB CSS-in-JS engine — css, styled, keyframes, React 19 SSR.`,
    href: '/docs/styler',
  },
  attrs: {
    title: 'Attrs',
    desc: 'Immutable chainable default-props factory.',
    href: '/docs/attrs',
  },
  elements: {
    title: 'Elements',
    desc: `${facts.primitives} primitives — Element, Text, List, Overlay, Portal.`,
    href: '/docs/elements',
  },
  rocketstyle: {
    title: 'Rocketstyle',
    desc: 'Dimension-based styling: states, sizes, variants, light/dark.',
    href: '/docs/rocketstyle',
  },
  unistyle: {
    title: 'Unistyle',
    desc: `${facts.cssProps}+ CSS property descriptors with responsive breakpoints.`,
    href: '/docs/unistyle',
  },
  coolgrid: {
    title: 'Coolgrid',
    desc: 'Responsive Container / Row / Col grid — web and native.',
    href: '/docs/coolgrid',
  },
  hooks: {
    title: 'Hooks',
    desc: `${facts.hooks} React hooks — DOM, state, a11y, timing, theme.`,
    href: '/docs/hooks',
  },
  kinetic: {
    title: 'Kinetic',
    desc: 'CSS-transition animation via one kinetic() factory: enter/leave, stagger, collapse, groups.',
    href: '/docs/kinetic',
  },
  'kinetic-presets': {
    title: 'Kinetic Presets',
    desc: `${facts.presets} presets plus factories and composition helpers.`,
    href: '/docs/kinetic-presets',
  },
  rocketstories: {
    title: 'Rocketstories',
    desc: 'Storybook stories generated from rocketstyle dimensions.',
    href: '/docs/rocketstories',
  },
  'connector-styler': {
    title: 'Connector · Styler',
    desc: 'Plugs the built-in styler engine into core.',
    href: '/docs/connectors',
  },
  'connector-emotion': {
    title: 'Connector · Emotion',
    desc: 'Run the same components on Emotion.',
    href: '/docs/connectors',
  },
  'connector-styled-components': {
    title: 'Connector · SC',
    desc: 'Run the same components on styled-components.',
    href: '/docs/connectors',
  },
  'connector-native': {
    title: 'Connector · Native',
    desc: 'React Native styled() and a CSS-string → RN style parser.',
    href: '/docs/connectors/native',
  },
}

export function Ecosystem() {
  // A package with a product page links there; the rest link to their docs.
  const productOf = new Map(
    getProducts().flatMap((p) => p.package.map((pkg) => [pkg, productHref(p.id)] as const)),
  )
  return (
    <Section id="ecosystem">
      <SectionHead
        eyebrow="— @vitus-labs/*"
        title={
          <>
            {facts.packages} packages,
            <br />
            <em>built to compose.</em>
          </>
        }
        aside={`All released together at v${facts.version} — one version to bump, nothing to keep in sync.`}
      />
      <Stagger layout="packages" interval={35}>
        {UI_PACKAGES.map((name) => {
          const m = META[name]
          return (
            <CardLink key={name} href={productOf.get(`@vitus-labs/${name}`) ?? m.href}>
              <Mono state="accent">@vitus-labs/{name}</Mono>
              <Heading tag="h3" size="item">
                {m.title}
              </Heading>
              <Lead size="sm">{m.desc}</Lead>
            </CardLink>
          )
        })}
      </Stagger>
      <div className="vl-hero-ctas" style={{ marginTop: 32 }}>
        <ButtonLink href="/products">
          Browse products <span aria-hidden>→</span>
        </ButtonLink>
      </div>
    </Section>
  )
}
