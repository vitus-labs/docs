// Line icons for the products, drawn on a 24px grid with `currentColor`.
const PATHS: Record<string, string> = {
  styler: 'M8 4c-2 0-3 1-3 3v2c0 2-1 3-2 3 1 0 2 1 2 3v2c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2c0 2 1 3 2 3-1 0-2 1-2 3v2c0 2-1 3-3 3',
  rocketstyle: 'M4 5h16l-8 14zM7.5 11h9',
  unistyle: 'M3 6h11v12H3zM17 9h4v9h-4M3 10h11',
  elements: 'M3 8h4v8H3zM9 6h6v12H9zM17 8h4v8h-4z',
  coolgrid: 'M4 4h16v16H4zM9.3 4v16M14.7 4v16',
  attrs: 'M4 12h5M15 12h5M9 8.5h6v7H9zM4 9v6M20 9v6',
  kinetic: 'M3 17c4 0 4-10 9-10s5 10 9 10M3 20h18',
  hooks: 'M12 4v9a4 4 0 1 1-8 0v-1M12 4h4M4 12l-2 2M4 12l2 2',
  connectors: 'M9 7H6a5 5 0 0 0 0 10h3M15 7h3a5 5 0 0 1 0 10h-3M8 12h8',
  'tools-rolldown': 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5',
  'tools-vitest': 'M4 12.5l5 5L20 6.5',
  'tools-storybook': 'M5 4h14v16H5zM9 4v16M12.5 8.5h3.5M12.5 12h3.5',
  'tools-atlas': 'M12 6.5l-6 10M12 6.5l6 10M7 18h10M12 3.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM5.5 16.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM18.5 16.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z',
  'tools-mcp': 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 16v4M16.5 18h4',
}

export function ProductIcon({ id }: { id: string }) {
  return (
    <span className="vl-prod-icon" aria-hidden>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={PATHS[id] ?? 'M5 5h14v14H5z'} />
      </svg>
    </span>
  )
}
