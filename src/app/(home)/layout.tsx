import { HomeLayout } from 'fumadocs-ui/layouts/home'
import type { ReactNode } from 'react'
import { baseOptions } from '@/lib/layout.shared'
import { UIProvider } from '@/ui'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <HomeLayout {...baseOptions()}>
      <UIProvider>{children}</UIProvider>
    </HomeLayout>
  )
}
