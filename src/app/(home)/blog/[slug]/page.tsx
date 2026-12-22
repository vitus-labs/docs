import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Cover } from '@/components/blog/Cover'
import { postComponents } from '@/components/blog/mdx'
import { PostCard } from '@/components/blog/PostCard'
import { Footer } from '@/components/landing/Footer'
import { Accented } from '@/components/products/inline'
import {
  formatDate,
  getPost,
  getPosts,
  githubPostUrl,
  postImage,
  postJsonLd,
  readingTime,
  relatedTo,
  topicOf,
} from '@/lib/blog'
import { blogMarkdownUrl } from '@/lib/llm'
import { pageMeta } from '@/lib/meta'
import { ButtonLink, Card, Col, Container, Eyebrow, Heading, Lead, Mono, Row, Section, Stagger } from '@/ui'
import '../blog.css'

export const dynamicParams = false
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }))

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) notFound()
  const { title, description, date } = post.data
  return pageMeta({
    title,
    description,
    path: post.url,
    image: postImage(post),
    imageAlt: title,
    markdown: blogMarkdownUrl(post.slug),
    article: { publishedTime: date, authors: ['Vitus Labs'], section: topicOf(post).name },
  })
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  const { title, accent, description, date, mark, cta, toc, body: Body } = post.data
  const topic = topicOf(post)
  const sections = toc.filter((item) => item.depth === 2)

  return (
    <div className="vl-landing vl-product vl-blog">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: our own frontmatter, with "<" escaped
        dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd(post)).replaceAll('<', '\\u003c') }}
      />
      <article aria-labelledby="post-title">
        <header className="vl-product-hero vl-post-hero">
          <div className="vl-hero-bg" aria-hidden>
            <div className="aurora" />
            <div className="grid" />
            <div className="vignette" />
          </div>
          <Container css="position: relative; z-index: 1; padding-left: clamp(16px, 4vw, 64px); padding-right: clamp(16px, 4vw, 64px);">
            <nav className="vl-crumbs" aria-label="Breadcrumb">
              <Link href="/blog">Blog</Link>
              <span aria-hidden>/</span>
              <Link href={`/blog#${topic.id}`}>{topic.name}</Link>
            </nav>
            <Row gap={{ xs: 32, lg: 64 }} css="align-items: center;">
              <Col size={{ xs: 12, lg: 8 }} css="gap: 0;">
                <Heading tag="h1" size="section" id="post-title" css="margin-bottom: 24px;">
                  <Accented title={title} accent={accent} />
                </Heading>
                <Lead size="xl" css="max-width: 640px; margin-bottom: 24px;">
                  {description}
                </Lead>
                <Mono state="muted">
                  Vitus Labs · <time dateTime={date}>{formatDate(date)}</time> · {await readingTime(post)} min read
                </Mono>
              </Col>
              <Col size={{ xs: 0, lg: 4 }}>
                <Cover mark={mark} figure={post.data.figure} className="is-large" />
              </Col>
            </Row>
          </Container>
        </header>

        <Section>
          <div className="vl-post">
            {sections.length > 1 && (
              <nav className="vl-post-toc" aria-label="On this page">
                <Mono state="muted">On this page</Mono>
                <ul>
                  {sections.map((item) => (
                    <li key={item.url}>
                      <a href={item.url}>{item.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div className="vl-post-body prose">
              <Body components={postComponents} />
              <p className="vl-post-edit">
                <a href={githubPostUrl(post)}>Found a mistake? Edit this post on GitHub</a>
              </p>
            </div>
          </div>
        </Section>
      </article>

      <Section spacing="none">
        <Card variant="panel" className="vl-install">
          <Row gap={{ xs: 28, md: 48 }} css="align-items: center; position: relative;">
            <Col size={{ xs: 12, lg: 7 }} css="gap: 20px;">
              <Eyebrow state="muted">— Try it</Eyebrow>
              <Heading size="block">
                Now build <em>yours.</em>
              </Heading>
            </Col>
            <Col size={{ xs: 12, lg: 5 }}>
              <div className="vl-hero-ctas">
                <ButtonLink href={cta.href} state="primary">
                  {cta.label} <span aria-hidden>→</span>
                </ButtonLink>
                <ButtonLink href="/docs/getting-started">Get started</ButtonLink>
              </div>
            </Col>
          </Row>
        </Card>
      </Section>

      <Section>
        <div className="vl-group-head">
          <Heading size="block">Keep reading</Heading>
        </div>
        <Stagger layout="cards" interval={45}>
          {relatedTo(post).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </Stagger>
      </Section>
      <Footer />
    </div>
  )
}
