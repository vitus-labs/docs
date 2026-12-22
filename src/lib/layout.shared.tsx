import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'
import { Lockup } from '@/components/landing/Mark'

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Lockup size={32} />,
    },
    links: [
      {
        text: 'Documentation',
        url: '/docs',
        active: 'nested-url',
      },
      {
        text: 'Products',
        url: '/products',
        active: 'nested-url',
      },
      {
        text: 'Examples',
        url: '/examples',
        active: 'url',
      },
      {
        text: 'Blog',
        url: '/blog',
        active: 'nested-url',
      },
      {
        text: 'Releases',
        url: '/releases',
        active: 'url',
      },
      {
        text: 'GitHub',
        url: 'https://github.com/vitus-labs/ui-system',
        external: true,
      },
    ],
  }
}
