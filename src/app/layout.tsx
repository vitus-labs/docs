import { RootProvider } from 'fumadocs-ui/provider/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import { facts } from '@/lib/facts'
// Note: the ui-system engine is NOT initialised here. @vitus-labs/core calls
// createContext at module scope, which doesn't exist in the react-server
// graph. Every src/ui module imports './init' instead (client + SSR graphs).
import './global.css'

// Self-hosted at build time by next/font — no render-blocking Google Fonts
// request, and size-adjusted fallbacks keep CLS near zero.
const geist = Geist({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-geist',
  display: 'swap',
})
const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-geist-mono',
  display: 'swap',
})

const STATS_LINE = `${facts.packages} packages · ${facts.stylerKb} KB CSS-in-JS engine · ${facts.hooks} hooks · ${facts.presets} motion presets`

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vitus-labs.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | Vitus Labs',
    default: 'Vitus Labs — Composable React engine',
  },
  description: `A modular React ecosystem — ${facts.packages} packages, a ${facts.stylerKb} KB CSS-in-JS engine, ${facts.cssProps}+ CSS prop descriptors, ${facts.hooks} hooks and ${facts.presets} motion presets. Build, style, and ship React apps faster.`,
  applicationName: 'Vitus Labs',
  authors: [{ name: 'Vít Bokisch', url: 'https://github.com/vitus-labs' }],
  keywords: [
    'react',
    'ui',
    'design system',
    'css-in-js',
    'styled components',
    'monorepo',
    'typescript',
    'animation',
    'react native',
    'vitus labs',
    'styler',
    'rocketstyle',
    'kinetic',
  ],
  category: 'technology',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Vitus Labs',
    title: 'Vitus Labs — Composable React engine',
    description: `${STATS_LINE}. One ecosystem, zero glue code.`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vitus Labs — Composable React engine',
    description: `${STATS_LINE}.`,
    creator: '@vitus_labs',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fdfbf5' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0b0d' },
  ],
  colorScheme: 'dark light',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <RootProvider
          search={{
            options: {
              type: 'static' as const,
            },
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  )
}
