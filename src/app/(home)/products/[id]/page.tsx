import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { plain } from '@/components/products/inline'
import { ProductPage } from '@/components/products/ProductPage'
import { ogImage, pageMeta } from '@/lib/meta'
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
  return {
    ...pageMeta({
      title: `${p.seo.title} | Vitus Labs`,
      absoluteTitle: true,
      description,
      path: productHref(p.id),
      image: ogImage(`products/${p.id}`),
    }),
    keywords: [...p.package, p.name.toLowerCase(), 'react', 'vitus labs'],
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
