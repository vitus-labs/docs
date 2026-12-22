import { Markdown } from 'fumadocs-core/content/md'
import type { Metadata } from 'next'
import { ReleaseCode } from '@/components/docs/ReleaseCode'
import { ogImage, pageMeta } from '@/lib/meta'
import { dropRelativeLinks, getReleases } from '@/lib/releases'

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

const LEVEL_STYLE = {
  Major: 'border-red-500/40 text-red-600 dark:text-red-400',
  Minor: 'border-fd-primary/50 text-fd-primary',
  Patch: 'border-fd-border text-fd-muted-foreground',
} as const

export default async function ReleasesPage() {
  const releases = await getReleases()

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16 md:py-24">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-fd-muted-foreground">
        Changelog
      </p>
      <h1 className="mb-4 text-4xl font-semibold tracking-tight">Releases</h1>
      <p className="mb-12 text-fd-muted-foreground">
        All 15 <code>@vitus-labs/*</code>{' '}packages are released together at
        one version, so upgrading is a single bump. Generated from the
        packages&apos; changelogs at build time; also on{' '}
        <a className="underline underline-offset-4" href={GITHUB_RELEASES}>
          GitHub Releases
        </a>
        .
      </p>

      {!releases && (
        <p className="rounded-lg border border-fd-border p-4 text-sm">
          The changelog couldn&apos;t be loaded for this build — see{' '}
          <a className="underline" href={GITHUB_RELEASES}>
            GitHub Releases
          </a>
          .
        </p>
      )}

      <ol className="relative border-l border-fd-border">
        {releases?.map((release) => (
          <li key={release.version} id={`v${release.version}`} className="mb-14 ml-6 min-w-0 scroll-mt-24">
            <span className="absolute -left-[5px] mt-2 size-[9px] rounded-full border border-fd-border bg-fd-background" />
            <header className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-2xl font-semibold tracking-tight">
                <a href={`#v${release.version}`}>{release.version}</a>
              </h2>
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${LEVEL_STYLE[release.level]}`}
              >
                {release.level}
              </span>
              {release.date && (
                <time dateTime={release.date} className="text-sm text-fd-muted-foreground">
                  {formatDate(release.date)}
                </time>
              )}
            </header>
            <ul className="space-y-5">
              {release.entries.map((entry) => (
                <li key={entry.body} className="min-w-0 text-sm leading-relaxed">
                  <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    {entry.packages.length === 15 ? (
                      <span className="rounded bg-fd-secondary px-1.5 py-0.5 font-mono text-[11px]">
                        all packages
                      </span>
                    ) : (
                      entry.packages.map((pkg) => (
                        <span key={pkg} className="rounded bg-fd-secondary px-1.5 py-0.5 font-mono text-[11px]">
                          {pkg}
                        </span>
                      ))
                    )}
                    {entry.pr && (
                      <a
                        href={entry.pr.url}
                        className="font-mono text-[11px] text-fd-muted-foreground hover:text-fd-foreground"
                      >
                        #{entry.pr.number}
                      </a>
                    )}
                  </div>
                  <div className="prose prose-sm min-w-0 max-w-none text-fd-foreground/90 [overflow-wrap:anywhere] [&_code]:text-[0.85em] [&_p]:my-1.5 [&_pre]:whitespace-pre-wrap [&_ul]:my-1.5">
                    <Markdown components={{ pre: ReleaseCode }}>{dropRelativeLinks(entry.body)}</Markdown>
                  </div>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  )
}
