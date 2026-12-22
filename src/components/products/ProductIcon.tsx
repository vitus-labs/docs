import { PackageMark } from '@/components/brand/Glyph'

/** A product's official mark in a small tile. */
export function ProductIcon({ id }: { id: string }) {
  return (
    <span className="vl-prod-icon" aria-hidden>
      <PackageMark id={id} size={28} />
    </span>
  )
}
