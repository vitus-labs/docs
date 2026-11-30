import type { ReactNode } from 'react'
import { Col, Eyebrow, Heading, Lead, Row } from '@/ui'

export function SectionHead({
  eyebrow,
  title,
  aside,
  id,
}: {
  eyebrow: string
  title: ReactNode
  aside: ReactNode
  id?: string
}) {
  return (
    <Row gap={{ xs: 32, md: 48 }} css="align-items: flex-end; margin-bottom: 56px;">
      <Col size={{ xs: 12, md: 7 }} css="gap: 16px;">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading size="section" id={id}>
          {title}
        </Heading>
      </Col>
      <Col size={{ xs: 12, md: 5 }}>
        <Lead
          size="md"
          css="max-width: 360px; @media (min-width: 900px) { text-align: right; margin-left: auto; }"
        >
          {aside}
        </Lead>
      </Col>
    </Row>
  )
}
