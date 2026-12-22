'use client'

import { Element, List, Text } from '@vitus-labs/elements'
import './init'
import { t } from './tokens'

type Stat = { value: string; label: string }

const Stat = ({ value, label }: Stat) => (
  <Element
    direction="rows"
    alignX="left"
    gap={8}
    /* two by two where four don't fit, never three and one */
    css="flex: 1 1 120px; @media (max-width: 639px), (min-width: 900px) and (max-width: 1199px) { flex-basis: 40%; }"
    beforeContent={
      <Text
        tag="span"
        css={`font-family: ${t.display}; font-size: 40px; font-weight: 500; letter-spacing: -0.025em; line-height: 1; color: ${t.fg};`}
      >
        {value}
      </Text>
    }
  >
    <Text
      tag="span"
      css={`font-family: ${t.mono}; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: ${t.muted};`}
    >
      {label}
    </Text>
  </Element>
)

/** Stats row — elements `List` iterating `Stat` items from build-time facts. */
export function Stats({ data }: { data: Stat[] }) {
  return (
    <List
      rootElement
      block
      direction="inline"
      contentDirection="inline"
      alignX="left"
      css={`flex-wrap: wrap; gap: 32px; margin: 64px 0 0; padding-top: 32px; border-top: 1px solid ${t.border};`}
      component={Stat}
      data={data}
      itemKey="label"
    />
  )
}
