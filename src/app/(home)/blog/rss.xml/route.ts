import { getPosts, postImage, topicOf } from '@/lib/blog'
import { SITE_URL } from '@/lib/meta'

export const dynamic = 'force-static'

const xml = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

export function GET() {
  const posts = getPosts()
  const items = posts.map(
    (post) => `    <item>
      <title>${xml(post.data.title)}</title>
      <link>${SITE_URL}${post.url}</link>
      <guid isPermaLink="true">${SITE_URL}${post.url}</guid>
      <pubDate>${new Date(post.data.date).toUTCString()}</pubDate>
      <category>${xml(topicOf(post).name)}</category>
      <description>${xml(post.data.description)}</description>
      <media:content url="${SITE_URL}${postImage(post)}" medium="image" type="image/png" width="1200" height="630" />
    </item>`,
  )
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Vitus Labs Blog</title>
    <link>${SITE_URL}/blog</link>
    <description>Guides, demos and measurements from the people who build the Vitus Labs React UI system.</description>
    <language>en</language>
    <lastBuildDate>${new Date(posts[0].data.date).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  )
}
