import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { plain } from '@/components/products/inline'
import { ProductPage } from '@/components/products/ProductPage'
import { getCatalog, getProduct, getProducts, productHref } from '@/lib/products'

export const dynamicParams = false

export function generateStaticParams() {
  return getProducts().map((p) => ({ id: p.id }))
}

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const p = getProduct(id)
  if (!p) return {}
  const description = plain(p.seo.description)
  // OG/Twitter images are inherited from the site-wide opengraph-image.
  return {
    title: { absolute: `${p.seo.title} | Vitus Labs` },
    description,
    alternates: { canonical: productHref(p.id) },
    keywords: [...p.package, p.name.toLowerCase(), 'react', 'vitus labs'],
    openGraph: {
      type: 'website',
      url: productHref(p.id),
      title: p.seo.title,
      description,
      siteName: 'Vitus Labs',
    },
    twitter: { card: 'summary_large_image', title: p.seo.title, description },
  }
}

export default async function Page({ params }: Props) {
  const { id } = await params
  const product = getProduct(id)
  if (!product) notFound()
  const category = getCatalog().find((c) => c.id === product.category)
  if (!category) notFound()
  return <ProductPage product={product} category={category} />
}
