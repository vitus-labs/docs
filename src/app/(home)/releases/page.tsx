import { Markdown } from 'fumadocs-core/content/md'
import type { Metadata } from 'next'
import { ReleaseCode } from '@/components/docs/ReleaseCode'
import { Footer } from '@/components/landing/Footer'
import { facts } from '@/lib/facts'
import { ogImage, pageMeta } from '@/lib/meta'
import { dropRelativeLinks, getReleases } from '@/lib/releases'
import { ButtonLink, Col, Eyebrow, Heading, Lead, Row, Section } from '@/ui'

export const metadata: Metadata = pageMeta({
  title: 'Releases',
  description: 'Every Vitus Labs UI-system release — all 15 packages ship together at one version.',
  path: '/releases',
  image: ogImage('releases'),
})

const GITHUB_RELEASES = 'https://github.com/vitus-labs/ui-system/releases'

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })

export default async function ReleasesPage() {
  const releases = await getReleases()

  return (
    <div className="vl-landing vl-product">
      <section className="vl-product-hero is-index" aria-labelledby="releases-title">
        <div className="vl-hero-bg" aria-hidden>
          <div className="aurora" />
          <div className="grid" />
          <div className="vignette" />
        </div>
        <Section spacing="none">
          <Row gap={{ xs: 32, md: 48 }} css="align-items: flex-end; position: relative; z-index: 1;">
            <Col size={{ xs: 12, md: 7 }} css="gap: 0;">
              <Eyebrow css="margin-bottom: 24px;">— Releases · v{facts.version}</Eyebrow>
              <Heading tag="h1" size="display" id="releases-title">
                One version,
                <br />
                <em>every package.</em>
              </Heading>
            </Col>
            <Col size={{ xs: 12, md: 5 }} css="gap: 0;">
              <Lead size="xl" css="margin-bottom: 32px;">
                All {facts.packages} packages are released together, so upgrading is a single bump.
                This list comes from their changelogs.
              </Lead>
              <div className="vl-hero-ctas">
                <ButtonLink href={GITHUB_RELEASES}>GitHub releases ↗</ButtonLink>
              </div>
            </Col>
          </Row>
        </Section>
      </section>

      <Section>
        {!releases && (
          <Lead>
            The changelog couldn&apos;t be loaded for this build. See{' '}
            <a href={GITHUB_RELEASES}>GitHub releases</a>.
          </Lead>
        )}
        <ol className="vl-releases">
          {releases?.map((release) => (
            <li key={release.version} id={`v${release.version}`}>
              <header>
                <Heading size="block">
                  <a href={`#v${release.version}`}>{release.version}</a>
                </Heading>
                <p className="vl-release-meta">
                  <span className={`vl-release-level is-${release.level.toLowerCase()}`}>
                    {release.level}
                  </span>
                  {release.date && <time dateTime={release.date}>{formatDate(release.date)}</time>}
                </p>
              </header>
              <ul>
                {release.entries.map((entry) => (
                  <li key={entry.body}>
                    <p className="vl-release-tags">
                      {(entry.packages.length === facts.packages ? ['all packages'] : entry.packages).map(
                        (pkg) => (
                          <span key={pkg}>{pkg}</span>
                        ),
                      )}
                      {entry.pr && <a href={entry.pr.url}>#{entry.pr.number}</a>}
                    </p>
                    <div className="vl-release-text prose">
                      <Markdown components={{ pre: ReleaseCode }}>{dropRelativeLinks(entry.body)}</Markdown>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>
      <Footer />
    </div>
  )
}
