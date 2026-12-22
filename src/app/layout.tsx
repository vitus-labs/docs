import { RootProvider } from 'fumadocs-ui/provider/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import { facts } from '@/lib/facts'
import { pageMeta, SITE_URL } from '@/lib/meta'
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

// The home page, and the fallback for pages that set nothing themselves.
const home = pageMeta({
  title: 'Vitus Labs — Composable React engine',
  absoluteTitle: true,
  description: `A modular React ecosystem — ${facts.packages} packages, a ${facts.stylerKb} KB CSS-in-JS engine, ${facts.cssProps}+ CSS prop descriptors, ${facts.hooks} hooks and ${facts.presets} motion presets. Build, style, and ship React apps faster.`,
  path: '/',
})

export const metadata: Metadata = {
  ...home,
  // Each page names its own canonical URL.
  alternates: undefined,
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | Vitus Labs',
    default: 'Vitus Labs — Composable React engine',
  },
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
