import { Bar, Mono } from '@/ui'

export type BarRow = { name: string; value: number; self?: boolean }

/** Horizontal bars with their values; ours is the accent one. */
export function Bars({ rows, unit, digits = 0 }: { rows: BarRow[]; unit: string; digits?: number }) {
  const max = Math.max(...rows.map((r) => r.value))
  return (
    <>
      {rows.map((r) => (
        <div key={r.name} className="vl-size-row">
          <div className="vl-size-meta">
            <Mono state={r.self ? 'accent' : undefined}>{r.name}</Mono>
            <Mono state={r.self ? 'accent' : undefined}>
              {r.value.toFixed(digits)} {unit}
            </Mono>
          </div>
          <Bar state={r.self ? 'self' : 'other'} style={{ width: `${(r.value / max) * 100}%` }} />
        </div>
      ))}
    </>
  )
}
