import type { MetadataRoute } from 'next'
import { COLORS } from '@/lib/brand'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Vitus Labs',
    short_name: 'Vitus Labs',
    description: 'A modular React UI system for web and React Native.',
    start_url: '/',
    display: 'browser',
    background_color: COLORS.ink,
    theme_color: COLORS.ink,
    icons: [
      { src: '/brand/vitus-labs-icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/vitus-labs-icon.png', sizes: '512x512', type: 'image/png' },
      { src: '/brand/vitus-labs-icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
