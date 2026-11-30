import { UI_PACKAGES } from '@/lib/facts'

const run = (pass: string) =>
  UI_PACKAGES.flatMap((p) => [
    <span key={`${pass}-p-${p}`} className="pkg">
      @vitus-labs/{p}
    </span>,
    <span key={`${pass}-s-${p}`} className="acc">
      ▽
    </span>,
  ])

// Pure-CSS marquee (server component, zero JS). Duplicated run for a seamless loop.
export function Ticker() {
  return (
    <div className="vl-ticker" aria-hidden>
      <div className="vl-ticker-track">
        {run('a')}
        {run('b')}
      </div>
    </div>
  )
}
