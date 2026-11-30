/**
 * Twitter card image — same artwork as the OG card. Twitter's
 * `summary_large_image` is also 1200×630, so we re-export the renderer.
 *
 * Next.js parses route-segment config statically per file, so the
 * declarations have to be inlined here (not re-exported).
 */
import { facts } from '@/lib/facts'
import OpenGraphImage from './opengraph-image'

export const dynamic = 'force-static'
export const alt = `Vitus Labs — Composable React engine. ${facts.packages} packages, ${facts.stylerKb} KB CSS-in-JS engine, ${facts.hooks} hooks, ${facts.presets} motion presets.`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default OpenGraphImage
