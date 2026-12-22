import { notFound } from 'next/navigation'
import { ImageResponse } from 'next/og'
import { ShareCard, type ShareProps } from '@/components/share/ShareCard'
import { getPosts, topicOf } from '@/lib/blog'
import { glyphOf } from '@/lib/brand'
import { facts } from '@/lib/facts'
import { getProducts } from '@/lib/products'

export const dynamic = 'force-static'
export const dynamicParams = false

/** Every share image of the site, by path (`/og/<key>.png`). */
const cards = (): Record<string, ShareProps> => ({
  site: {
    eyebrow: 'Composable React engine',
    title: 'Build React apps faster.',
    accent: 'faster.',
    pills: [`${facts.packages} packages`, `${facts.stylerKb} KB engine`, `${facts.hooks} hooks`],
  },
  docs: { eyebrow: 'Documentation', title: 'Everything you need to build with it.', accent: 'build with it.' },
  products: { eyebrow: 'Products', title: 'One system, every layer.', accent: 'every layer.' },
  examples: { eyebrow: 'Examples', title: 'Use it here. Copy it there.', accent: 'Copy it there.' },
  releases: { eyebrow: 'Releases', title: `Version ${facts.version} is out.`, accent: facts.version },
  brand: { eyebrow: 'Brand', title: 'The logo, the marks and the colours.', accent: 'the colours.' },
  blog: { eyebrow: 'Blog', title: 'Better React UI, one idea at a time.', accent: 'one idea at a time.' },
  ...Object.fromEntries(
    getPosts().map((post) => [
      `blog/${post.slug}`,
      {
        eyebrow: topicOf(post).name,
        title: post.data.title,
        accent: post.data.accent,
        glyph: glyphOf(post.data.mark),
      },
    ]),
  ),
  ...Object.fromEntries(
    getProducts().map((p) => [
      `products/${p.id}`,
      { eyebrow: p.name, title: p.hero.title, accent: p.hero.accent, glyph: glyphOf(p.id) },
    ]),
  ),
})

export const generateStaticParams = () => Object.keys(cards()).map((key) => ({ slug: `${key}.png`.split('/') }))

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const card = cards()[(await params).slug.join('/').replace(/\.png$/, '')]
  if (!card) notFound()
  return new ImageResponse(<ShareCard {...card} />, { width: 1200, height: 630 })
}
