import { Demo } from '@/components/landing/Demo'
import { Ecosystem } from '@/components/landing/Ecosystem'
import { Features } from '@/components/landing/Features'
import { Footer } from '@/components/landing/Footer'
import { Hero } from '@/components/landing/Hero'
import { Install } from '@/components/landing/Install'
import { ProofStrip } from '@/components/landing/ProofStrip'
import { Ticker } from '@/components/landing/Ticker'

// Server component. Sections compose ui-system components from src/ui
// (client boundary); only the live demo, hero visual, verb rotator and
// stagger reveals carry interactive state.
export default function HomePage() {
  return (
    <main className="vl-landing">
      <Hero />
      <Ticker />
      <ProofStrip />
      <Features />
      <Demo />
      <Ecosystem />
      <Install />
      <Footer />
    </main>
  )
}
