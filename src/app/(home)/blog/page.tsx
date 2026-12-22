import type { Metadata } from 'next'
import Link from 'next/link'
import { Cover } from '@/components/blog/Cover'
import { PostCard } from '@/components/blog/PostCard'
import { Footer } from '@/components/landing/Footer'
import { Accented } from '@/components/products/inline'
import { formatDate, getPosts, readingTime, topicOf } from '@/lib/blog'
import { ogImage, pageMeta } from '@/lib/meta'
import { TOPICS } from '@/lib/topics'
import { ButtonLink, Col, Eyebrow, Heading, Lead, Mono, Row, Section, Stagger } from '@/ui'
import './blog.css'

const base = pageMeta({
  title: 'Blog',
  description:
    'Guides, demos and measurements from the people who build the Vitus Labs React UI system: styling, motion, accessibility and performance.',
  path: '/blog',
  image: ogImage('blog'),
})

export const metadata: Metadata = {
  ...base,
  alternates: { ...base.alternates, types: { 'application/rss+xml': '/blog/rss.xml' } },
}

export default async function BlogPage() {
  const posts = getPosts()
  const [latest] = posts
  const topics = TOPICS.map((t) => ({ ...t, posts: posts.filter((p) => p.data.topic === t.id) })).filter(
    (t) => t.posts.length > 0,
  )
  return (
    <div className="vl-landing vl-product vl-blog">
      <section className="vl-product-hero is-index" aria-labelledby="blog-title">
        <div className="vl-hero-bg" aria-hidden>
          <div className="aurora" />
          <div className="grid" />
          <div className="vignette" />
        </div>
        <Section spacing="none">
          <Row gap={{ xs: 32, md: 48 }} css="align-items: flex-end; position: relative; z-index: 1;">
            <Col size={{ xs: 12, lg: 8 }} css="gap: 0;">
              <Eyebrow css="margin-bottom: 24px;">— Blog · {posts.length} posts</Eyebrow>
              <Heading tag="h1" size="display" id="blog-title" css="margin-bottom: 28px;">
                Better React UI,
                <br />
                <em>one idea at a time.</em>
              </Heading>
              <Lead size="xl" css="margin-bottom: 32px;">
                Buttons without ternaries, lists that slide, dialogs that keep the keyboard. Each post
                solves one problem, with code you can take home.
              </Lead>
              <div className="vl-hero-ctas">
                <ButtonLink href={latest.url} state="primary">
                  Read the latest <span aria-hidden>→</span>
                </ButtonLink>
                <a className="vl-rss" href="/blog/rss.xml">
                  RSS feed
                </a>
              </div>
            </Col>
            <Col size={{ xs: 12, lg: 4 }}>
              <nav className="vl-cat-nav" aria-label="Topics">
                {topics.map((t) => (
                  <a key={t.id} href={`#${t.id}`}>
                    <span>{t.name}</span>
                    <small>{t.posts.length}</small>
                  </a>
                ))}
              </nav>
            </Col>
          </Row>
        </Section>
      </section>

      <Section>
        <Link href={latest.url} className="vl-featured">
          <Cover mark={latest.data.mark} figure={latest.data.figure} className="is-large" />
          <span className="vl-featured-text">
            <Eyebrow state="muted">
              — {topicOf(latest).name} · {formatDate(latest.data.date)} · {await readingTime(latest)} min
            </Eyebrow>
            <Heading size="block">
              <Accented title={latest.data.title} accent={latest.data.accent} />
            </Heading>
            <Lead size="xl">{latest.data.description}</Lead>
            <Mono state="accent">
              Read it <span aria-hidden>→</span>
            </Mono>
          </span>
        </Link>
      </Section>

      {topics.map((t) => (
        <Section key={t.id} id={t.id}>
          <div className="vl-group-head">
            <Heading size="block">{t.name}</Heading>
            <Lead size="lg">{t.blurb}</Lead>
          </div>
          <Stagger layout="cards" interval={45}>
            {t.posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </Stagger>
        </Section>
      ))}
      <Footer />
    </div>
  )
}
