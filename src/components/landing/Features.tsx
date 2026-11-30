import { facts } from '@/lib/facts'
import { Card, Heading, Lead, Mono, Section, Stagger } from '@/ui'
import { SectionHead } from './SectionHead'

const FEATURES = [
  {
    glyph: '{ }',
    title: 'Type-safe end to end',
    meta: 'rocketstyle',
    body: 'Dimension values, theme shapes and prop types are inferred through every chain call — .attrs(), .theme(), .states(), .sizes() — so <Button primary lg> is checked at compile time.',
  },
  {
    glyph: '▽▽▽',
    title: 'Composable by design',
    meta: 'attrs',
    body: 'Immutable, chainable component factories. priorityAttrs → attrs → explicit props, last wins. Every call returns a new component, so variants never leak into each other.',
  },
  {
    glyph: '⇌',
    title: 'Swap the engine',
    meta: 'connectors',
    body: 'The same component code runs on the built-in styler, styled-components or Emotion — one init() call picks the connector. connector-native turns CSS strings into React Native styles.',
  },
  {
    glyph: '[ ]',
    title: 'Responsive built in',
    meta: 'unistyle · coolgrid',
    body: `${facts.cssProps}+ CSS property descriptors. Every layout prop takes a value, a mobile-first array or a breakpoint object — and coolgrid adds a Container / Row / Col grid on top.`,
  },
  {
    glyph: '≈',
    title: 'Motion on the compositor',
    meta: 'kinetic',
    body: `One kinetic() factory for enter/leave, stagger, collapse and keyed-list modes on native CSS transitions, plus ${facts.presets} presets in kinetic-presets. prefers-reduced-motion is honoured automatically.`,
  },
  {
    glyph: '//',
    title: `${facts.stylerKb} KB CSS engine`,
    meta: 'styler',
    body: 'Static templates resolve once and are cached; dynamic ones re-run only their interpolations. SSR streams through React 19 <style precedence>, so a static export ships styled HTML.',
  },
]

export function Features() {
  return (
    <Section id="features">
      <SectionHead
        eyebrow="— Why Vitus Labs"
        title={
          <>
            One ecosystem,
            <br />
            <em>{facts.packages} packages.</em>
          </>
        }
        aside="Every package works on its own, and they interlock. Pick the styling engine, keep the component code."
      />
      <Stagger layout="features">
        {FEATURES.map((f, i) => (
          <Card key={f.meta} variant="feature" tag="article">
            <Mono state="glyph" aria-hidden>
              {f.glyph}
            </Mono>
            <Heading tag="h3" size="card" css="margin-top: 8px;">
              {f.title}
            </Heading>
            <Lead size="md">{f.body}</Lead>
            <div className="vl-card-meta">
              <Mono state="muted">{f.meta}</Mono>
              <Mono state="muted">
                {String(i + 1).padStart(2, '0')}/{String(FEATURES.length).padStart(2, '0')}
              </Mono>
            </div>
          </Card>
        ))}
      </Stagger>
    </Section>
  )
}
