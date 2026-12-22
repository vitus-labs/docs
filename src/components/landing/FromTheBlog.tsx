import { PostCard } from '@/components/blog/PostCard'
import { getPosts } from '@/lib/blog'
import { ButtonLink, Section, Stagger } from '@/ui'
import { SectionHead } from './SectionHead'
import '@/app/(home)/blog/blog.css'

/** One post per interest: something to build, to see and to look behind. */
const SHOWN = ['buttons-without-ternaries', 'lists-that-slide', 'half-a-millisecond-page']

export function FromTheBlog() {
  const posts = getPosts()
  const shown = SHOWN.map((slug) => {
    const post = posts.find((p) => p.slug === slug)
    if (!post) throw new Error(`The home page shows the post "${slug}", which doesn't exist`)
    return post
  })
  return (
    <Section id="blog">
      <SectionHead
        eyebrow="— From the blog"
        title={
          <>
            Take one idea
            <br />
            <em>home today.</em>
          </>
        }
        aside="Short posts that solve one problem each, with code you can copy."
      />
      <div className="vl-blog">
        <Stagger layout="cards" interval={45}>
          {shown.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </Stagger>
      </div>
      <div className="vl-section-more">
        <ButtonLink href="/blog">
          All {posts.length} posts <span aria-hidden>→</span>
        </ButtonLink>
      </div>
    </Section>
  )
}
