'use client'

import './init'
import { fade, kinetic } from '@vitus-labs/kinetic'
import { styled } from '@vitus-labs/styler'
import { useState } from 'react'

const START = ['Fix the login bug', 'Answer the support mail', 'Update the README', 'Book the train', 'Water the plants']

const Stack = styled('ol')`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 262px;
  margin: 0;
  padding: 0;
  list-style: none;
`

const Task = styled('li')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 6px 6px 14px;
  border: 1px solid var(--vl-border);
  border-radius: 12px;
  background: var(--vl-surface-2);
  font-size: 14px;
`

const Button = styled('button')`
  padding: 8px 14px;
  border: 1px solid var(--vl-border);
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  &:hover { border-color: var(--vl-accent); }
  &:focus-visible { outline: 2px solid var(--vl-accent-text); outline-offset: 2px; }
`

// Rows that stay slide to their new place. Nothing here measures anything.
const TaskList = kinetic(Stack).preset(fade).group()

const shuffle = (list: string[]) =>
  list
    .map((task) => ({ task, at: Math.random() }))
    .sort((a, b) => a.at - b.at)
    .map(({ task }) => task)

export function SlidingList() {
  const [tasks, setTasks] = useState(START)

  return (
    <div style={{ width: 'min(100%, 340px)' }}>
      <TaskList aria-label="Tasks">
        {tasks.map((task) => (
          <Task key={task}>
            {task}
            <Button onClick={() => setTasks((all) => all.filter((t) => t !== task))} aria-label={`Done: ${task}`}>
              ✓
            </Button>
          </Task>
        ))}
      </TaskList>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
        <Button onClick={() => setTasks(shuffle)}>Shuffle</Button>
        <Button onClick={() => setTasks((all) => [...all].sort())}>Sort A–Z</Button>
        <Button onClick={() => setTasks(START)}>Reset</Button>
      </div>
    </div>
  )
}
