'use client'

import dynamic from 'next/dynamic'
import type { ComponentProps } from 'react'
import type { LiveCode as LiveCodeImpl } from './live-code'

// react-live + the whole ui-system scope is a sizeable chunk; split it out so
// only pages that actually render a <LiveCode> block download it.
const LazyLiveCode = dynamic(
  () => import('./live-code').then((m) => m.LiveCode),
  {
    loading: () => (
      <div className="not-prose my-6 h-48 animate-pulse rounded-xl border border-fd-border bg-fd-card" />
    ),
  },
)

export function LiveCode(props: ComponentProps<typeof LiveCodeImpl>) {
  return <LazyLiveCode {...props} />
}
