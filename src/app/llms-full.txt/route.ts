import { getLLMText } from '@/lib/llm'
import { source } from '@/lib/source'

export const dynamic = 'force-static'

export async function GET() {
  const texts = await Promise.all(source.getPages().map(getLLMText))
  return new Response(texts.join('\n\n---\n\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
