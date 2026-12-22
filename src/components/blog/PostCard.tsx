import { type Post, readingTime, topicOf } from '@/lib/blog'
import { CardLink, Heading, Lead, Mono } from '@/ui'
import { Cover } from './Cover'

export async function PostCard({ post, level = 'h3' }: { post: Post; level?: 'h2' | 'h3' }) {
  const { title, description, mark, figure } = post.data
  return (
    <CardLink href={post.url} variant="product">
      <Cover mark={mark} figure={figure} />
      <Heading tag={level} size="card">
        {title}
      </Heading>
      <Lead size="md">{description}</Lead>
      <span className="vl-post-meta">
        <Mono state="muted">
          {topicOf(post).name} · {await readingTime(post)} min
        </Mono>
      </span>
    </CardLink>
  )
}
