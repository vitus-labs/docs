import type { Metadata } from 'next'
import { Compare } from '@/components/landing/Compare'
import { Demo } from '@/components/landing/Demo'
import { Ecosystem } from '@/components/landing/Ecosystem'
import { Features } from '@/components/landing/Features'
import { Footer } from '@/components/landing/Footer'
import { FromTheBlog } from '@/components/landing/FromTheBlog'
import { Hero } from '@/components/landing/Hero'
import { Limits } from '@/components/landing/Limits'
import { Motion } from '@/components/landing/Motion'
import { Numbers } from '@/components/landing/Numbers'
import { Paths } from '@/components/landing/Paths'
import { Ticker } from '@/components/landing/Ticker'

export const metadata: Metadata = { alternates: { canonical: '/' } }

// Server component. Sections compose ui-system components from src/ui
// (client boundary); only the live demo, the two motion examples, the hero
// visual, the verb rotator and the stagger reveals carry interactive state.
export default function HomePage() {
  return (
    <div className="vl-landing">
      <Hero />
      <Ticker />
      <Numbers />
      <Compare />
      <Demo />
      <Motion />
      <Features />
      <Ecosystem />
      <Limits />
      <FromTheBlog />
      <Paths />
      <Footer />
    </div>
  )
}
