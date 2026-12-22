'use client'

import './init'
import { List } from '@vitus-labs/elements'
import { useDebouncedValue } from '@vitus-labs/hooks'
import { styled } from '@vitus-labs/styler'
import { type ChangeEvent, useMemo, useState } from 'react'

const HOOKS = [
  { name: 'useFocusTrap', about: 'keep Tab inside a container' },
  { name: 'useScrollLock', about: 'stop the page scrolling' },
  { name: 'useDebouncedValue', about: 'wait for a pause' },
  { name: 'useElementSize', about: 'measure an element' },
  { name: 'useReducedMotion', about: 'read the motion setting' },
  { name: 'useMediaQuery', about: 'match a media query' },
  { name: 'useClickOutside', about: 'notice clicks elsewhere' },
  { name: 'useLocalStorage', about: 'state that survives a reload' },
]

const Input = styled('input')`
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--vl-border);
  border-radius: 12px;
  background: var(--vl-bg);
  color: var(--vl-fg);
  font: inherit;
  &:focus-visible { outline: 2px solid var(--vl-accent-text); outline-offset: 1px; }
`

const Result = styled('div')`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 12px;
  padding: 10px 2px;
  border-bottom: ${({ $last }) => ($last ? '0' : '1px solid var(--vl-border)')};
  font-size: 14px;
  & code { color: var(--vl-accent-text); }
  & span { color: var(--vl-fg-muted); }
`

const Hook = ({ name, about, isLast }: { name: string; about: string; isLast?: boolean }) => (
  <Result $last={isLast}>
    <code>{name}</code> <span>{about}</span>
  </Result>
)

export function LiveSearch() {
  const [query, setQuery] = useState('')
  const search = useDebouncedValue(query, 250)

  const results = useMemo(() => {
    const words = search.toLowerCase().split(' ').filter(Boolean)
    return HOOKS.filter((h) => words.every((w) => `${h.name} ${h.about}`.toLowerCase().includes(w))).slice(0, 5)
  }, [search])

  return (
    <div style={{ width: '100%', minHeight: 300 }}>
      <Input
        type="search"
        aria-label="Search hooks"
        placeholder="Try “scroll” or “focus”"
        value={query}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
      />
      <p aria-live="polite">
        {query === search ? `${results.length} shown` : 'waiting for a pause…'}
      </p>
      <List component={Hook} data={results} itemKey="name" itemProps={(_, { last }) => ({ isLast: last })} />
    </div>
  )
}
