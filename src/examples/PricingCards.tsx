'use client'

import './init'
import { Col, Container, Row } from '@vitus-labs/coolgrid'
import { styled } from '@vitus-labs/styler'
import { useState } from 'react'

const PLANS = [
  { name: 'Hobby', month: 0, points: ['1 project', 'Community help'] },
  { name: 'Team', month: 24, points: ['10 projects', 'Shared theme', 'Email help'], featured: true },
  { name: 'Studio', month: 60, points: ['No project limit', 'Priority help'] },
]

const Card = styled('article')`
  height: 100%;
  padding: 20px;
  border: 1px solid ${({ $featured }) => ($featured ? 'var(--vl-accent)' : 'var(--vl-border)')};
  border-radius: 16px;
  background: var(--vl-surface);
  & h4 { margin: 0; font-size: 15px; }
  & strong { display: block; margin: 10px 0 14px; font-size: 34px; letter-spacing: -0.03em; }
  & strong small { font-size: 13px; font-weight: 400; letter-spacing: 0; color: var(--vl-fg-muted); }
  & ul { margin: 0; padding: 0; list-style: none; font-size: 14px; line-height: 1.9; color: var(--vl-fg-muted); }
`

const Switch = styled('label')`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  cursor: pointer;
  & input { width: 18px; height: 18px; accent-color: var(--vl-accent); }
`

export function PricingCards() {
  const [yearly, setYearly] = useState(false)

  return (
    <Container columns={12} gap={16} width="100%">
      <Row>
        <Col size={12}>
          <Switch>
            <input type="checkbox" checked={yearly} onChange={(e) => setYearly(e.target.checked)} />
            Pay yearly, two months free
          </Switch>
        </Col>
        {PLANS.map((plan) => (
          <Col key={plan.name} size={{ xs: 12, sm: 4 }}>
            <Card $featured={plan.featured}>
              <h4>{plan.name}</h4>
              <strong>
                ${yearly ? plan.month * 10 : plan.month} <small>/ {yearly ? 'year' : 'month'}</small>
              </strong>
              <ul>
                {plan.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}
