import type { ReactNode } from 'react'
import { Footer } from '@/components/landing/Footer'
import { facts } from '@/lib/facts'
import {
  type Category,
  getIndexEntry,
  hrefFor,
  pkgShort,
  type Product,
  type Source,
} from '@/lib/products'
import {
  ButtonLink,
  Card,
  CardLink,
  Col,
  Container,
  Eyebrow,
  Heading,
  Lead,
  Mono,
  Row,
  Section,
  Stagger,
  Stats,
} from '@/ui'
import { CodeWindow } from './CodeWindow'
import { CopyCommand } from './CopyCommand'
import { DEMOS } from './demos'
import { DEMO_SOURCES } from './demos/sources'
import { highlight } from './highlight'
import { Accented, Inline } from './inline'

// Server component. Every section composes 'use client' leaves from src/ui;
// code is highlighted here at build time, so the only client JS beyond the
// shared ui-system runtime is the install copy button and the demo island.

function Head({
  eyebrow,
  title,
  accent,
  aside,
  id,
}: {
  eyebrow: string
  title: string
  accent?: string
  aside?: ReactNode
  id: string
}) {
  return (
    <Row gap={{ xs: 24, md: 48 }} css="align-items: flex-end; margin-bottom: 48px;">
      <Col size={{ xs: 12, md: aside ? 7 : 12 }} css="gap: 16px;">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading size="section" id={id}>
          <Accented title={title} accent={accent} />
        </Heading>
      </Col>
      {aside && (
        <Col size={{ xs: 12, md: 5 }}>
          <Lead size="md" css="max-width: 380px; @media (min-width: 900px) { margin-left: auto; }">
            {aside}
          </Lead>
        </Col>
      )}
    </Row>
  )
}

const sourceHref = (s: Source): string => {
  const [scheme, ...rest] = s.path.split(':')
  const path = rest.join(':')
  if (scheme === 'ui-system')
    return `https://github.com/vitus-labs/ui-system/blob/v${facts.version}/${path}`
  if (scheme === 'tools') return `https://github.com/vitus-labs/tools/blob/main/${path}`
  if (scheme === 'site') return `https://github.com/vitus-labs/docs/blob/main/${path}`
  // npm:<@scope/name>/<file>
  const parts = path.split('/')
  const pkg = parts[0].startsWith('@') ? parts.slice(0, 2).join('/') : parts[0]
  const file = parts.slice(pkg.split('/').length).join('/')
  return `https://unpkg.com/${pkg}@${facts.version}/${file}`
}

export async function ProductPage({
  product: p,
  category,
}: {
  product: Product
  category: Category
}) {
  const [beforeHtml, afterHtml, demoHtml, ...recipeHtml] = await Promise.all([
    highlight(p.difference.before.code, p.difference.before.lang),
    highlight(p.difference.after.code, p.difference.after.lang),
    p.demo ? highlight(DEMO_SOURCES[p.demo.component] ?? '', 'tsx') : Promise.resolve(''),
    ...p.recipes.map((r) => highlight(r.code, r.lang)),
  ])
  const Demo = p.demo ? DEMOS[p.demo.component] : null
  const pkgLabel = p.package.join(' · ')

  return (
    <main className="vl-landing vl-product">
      {/* ---------- HERO ---------- */}
      <section className="vl-product-hero" aria-labelledby="product-title">
        <div className="vl-hero-bg" aria-hidden>
          <div className="aurora" />
          <div className="grid" />
          <div className="vignette" />
        </div>
        <Container css="position: relative; z-index: 1; padding-left: clamp(16px, 4vw, 64px); padding-right: clamp(16px, 4vw, 64px);">
          <nav className="vl-crumbs" aria-label="Breadcrumb">
            <a href="/products">Products</a>
            <span aria-hidden>/</span>
            <span>{category.name}</span>
          </nav>
          <Row gap={{ xs: 40, lg: 64 }} css="align-items: flex-end;">
            <Col size={{ xs: 12, lg: 7 }} css="gap: 0;">
              <Eyebrow css="margin-bottom: 24px;">
                — {category.name} · {pkgLabel}
              </Eyebrow>
              <Heading tag="h1" size="display" id="product-title" css="margin-bottom: 28px; max-width: 13ch;">
                <Accented title={p.hero.title} accent={p.hero.accent} />
              </Heading>
              <Lead size="xl" css="margin-bottom: 36px;">
                <Inline text={p.hero.lede} />
              </Lead>
              <div className="vl-hero-ctas">
                <ButtonLink href={p.links.docs} state="primary">
                  Read the docs <span aria-hidden>→</span>
                </ButtonLink>
                <ButtonLink href={p.links.github}>GitHub ↗</ButtonLink>
                <ButtonLink href={p.links.npm} state="ghost" mono>
                  npm ↗
                </ButtonLink>
              </div>
            </Col>
            <Col size={{ xs: 12, lg: 5 }}>
              <Card variant="terminal" className="vl-spec">
                <div className="vl-window-head">
                  <span className="dots" aria-hidden>
                    <span />
                    <span />
                    <span />
                  </span>
                  <span>{p.package[0]}</span>
                  <span className="vl-spec-ver">v{facts.version} · MIT</span>
                </div>
                <CopyCommand command={p.hero.install} />
                <dl className="vl-spec-stats">
                  {p.stats.map((s) => (
                    <div key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ---------- WHY ---------- */}
      <Section id="why">
        <Head eyebrow={`— Why ${p.name.toLowerCase()}`} id="why-title" title={p.why.title} accent={p.why.accent} />
        <Stagger layout={p.why.items.length === 4 ? 'tiles' : 'features'}>
          {p.why.items.map((it, i) => (
            <Card key={it.title} variant="feature">
              <Mono state="glyph">{String(i + 1).padStart(2, '0')}</Mono>
              <Heading tag="h3" size="card">
                {it.title}
              </Heading>
              <Lead size="md">
                <Inline text={it.text} />
              </Lead>
            </Card>
          ))}
        </Stagger>
      </Section>

      {/* ---------- DIFFERENCE ---------- */}
      <Section id="difference">
        <Head
          eyebrow="— Before / after"
          id="difference-title"
          title={p.difference.title}
          accent={p.difference.accent}
          aside={p.difference.text ? <Inline text={p.difference.text} /> : undefined}
        />
        <div className="vl-diff">
          {(
            [
              ['before', p.difference.before, beforeHtml],
              ['after', p.difference.after, afterHtml],
            ] as const
          ).map(([side, c, html]) => (
            <figure key={side} className={`vl-diff-side vl-diff-${side}`}>
              <figcaption className="vl-diff-label">
                <span className="vl-diff-tag">{side}</span>
                <Mono state={side === 'after' ? 'accent' : 'default'}>{c.label}</Mono>
              </figcaption>
              <CodeWindow html={html} title={c.file} tone={side === 'after' ? 'accent' : 'muted'} />
              <Lead size="sm" css="margin-top: 14px; max-width: 520px;">
                <Inline text={c.caption} />
              </Lead>
            </figure>
          ))}
        </div>
      </Section>

      {/* ---------- DEMO ---------- */}
      {p.demo && Demo && (
        <Section id="demo">
          <Head
            eyebrow="— Live, not a screenshot"
            id="demo-title"
            title={p.demo.title}
            accent={p.demo.accent}
            aside={<Inline text={p.demo.text} />}
          />
          <Demo sourceHtml={demoHtml} />
        </Section>
      )}

      {/* ---------- FEATURES ---------- */}
      <Section id="features">
        <Head eyebrow="— Features" id="features-title" title={p.features.title} accent={p.features.accent} />
        <ul className="vl-featlist">
          {p.features.items.map((f) => (
            <li key={f.name}>
              <Mono state="accent">{f.name}</Mono>
              <Lead size="md">
                <Inline text={f.text} />
              </Lead>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- API ---------- */}
      <Section id="api">
        <Head
          eyebrow="— API"
          id="api-title"
          title={p.api.title}
          accent={p.api.accent}
          aside="Every name links to its reference in the docs."
        />
        <div className="vl-api">
          {p.api.groups.map((g) => (
            <div key={g.name} className="vl-api-group">
              <Mono state="muted">{g.name}</Mono>
              <ul>
                {g.items.map((it) => (
                  <li key={it.name}>
                    <a href={it.href} className={it.type ? 'vl-api-item is-type' : 'vl-api-item'}>
                      <span>{it.name}</span>
                      {it.type && <small>type</small>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- LIMITS ---------- */}
      <Section id="limits">
        <Head
          eyebrow="— Honest limits"
          id="limits-title"
          title={p.limits.title}
          accent={p.limits.accent}
          aside="Where it isn't the right fit, and what to reach for instead."
        />
        <ul className="vl-limits">
          {p.limits.items.map((l) => (
            <li key={l.title}>
              <Heading tag="h3" size="item">
                {l.title}
              </Heading>
              <Lead size="md">
                <Inline text={l.text} />
              </Lead>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- RECIPES ---------- */}
      <Section id="recipes">
        <Head eyebrow="— Recipes" id="recipes-title" title="Copy, paste, ship." accent="ship." />
        <div className="vl-recipes">
          {p.recipes.map((r, i) => (
            <Row key={r.title} gap={{ xs: 20, lg: 48 }} css="align-items: flex-start;">
              <Col size={{ xs: 12, lg: 4 }} css="gap: 12px;">
                <Mono state="muted">{String(i + 1).padStart(2, '0')}</Mono>
                <Heading tag="h3" size="card">
                  {r.title}
                </Heading>
                <Lead size="md">
                  <Inline text={r.text} />
                </Lead>
              </Col>
              <Col size={{ xs: 12, lg: 8 }}>
                <CodeWindow html={recipeHtml[i]} title={r.file} />
              </Col>
            </Row>
          ))}
        </div>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section id="faq">
        <Head eyebrow="— FAQ" id="faq-title" title="Questions, answered." accent="answered." />
        <div className="vl-faq">
          {p.faq.map((f) => (
            <details key={f.q}>
              <summary>
                <span>{f.q}</span>
                <span className="vl-faq-icon" aria-hidden />
              </summary>
              <Lead size="md">
                <Inline text={f.a} />
              </Lead>
            </details>
          ))}
        </div>
      </Section>

      {/* ---------- RELATED ---------- */}
      <Section id="related">
        <Head eyebrow="— Works with" id="related-title" title="Pairs well with." accent="well with." />
        <Stagger layout="cards" interval={50}>
          {p.related.map((id) => {
            const e = getIndexEntry(id)
            if (!e) return null
            return (
              <CardLink key={id} href={hrefFor(id)}>
                <Mono state="accent">{pkgShort(e.package)}</Mono>
                <Heading tag="h3" size="card">
                  {e.name}
                </Heading>
                <Lead size="sm">{e.pitch}</Lead>
              </CardLink>
            )
          })}
        </Stagger>
      </Section>

      {/* ---------- END CTA ---------- */}
      <Section id="start">
        <Card variant="panel" className="vl-install">
          <Row gap={{ xs: 28, md: 48 }} css="align-items: center; position: relative;">
            <Col size={{ xs: 12, lg: 7 }} css="gap: 20px;">
              <Eyebrow state="muted">— {pkgLabel}</Eyebrow>
              <Heading size="block">
                <Accented title={p.end.title} accent={p.end.accent} />
              </Heading>
            </Col>
            <Col size={{ xs: 12, lg: 5 }} css="gap: 16px;">
              <CopyCommand command={p.hero.install} />
              <div className="vl-hero-ctas">
                <ButtonLink href={p.end.cta.href} state="primary">
                  {p.end.cta.label} <span aria-hidden>→</span>
                </ButtonLink>
                <ButtonLink href="/products">All products</ButtonLink>
              </div>
            </Col>
          </Row>
        </Card>
      </Section>

      {/* ---------- SOURCES ---------- */}
      <Section spacing="none">
        <details className="vl-sources">
          <summary>
            <Mono state="muted">
              Sources · {p.sources.length} claims, each traced to v{facts.version} code or docs
            </Mono>
          </summary>
          <ol>
            {p.sources.map((s) => (
              <li key={`${s.path}-${s.claim}`}>
                <span>{s.claim}</span>
                <a href={sourceHref(s)}>{s.path}</a>
              </li>
            ))}
          </ol>
        </details>
      </Section>

      <Footer />
    </main>
  )
}
