// Blog topics, in the order the index shows them. Also read by source.config.ts.
export const TOPICS = [
  { id: 'guides', name: 'Build with it', blurb: 'One problem per post, with the code that solves it.' },
  { id: 'motion', name: 'Motion', blurb: 'Animation on CSS transitions, with demos you can press.' },
  { id: 'interface', name: 'Interface', blurb: 'Dialogs, menus, keyboards and the details people notice.' },
  { id: 'engineering', name: 'Under the hood', blurb: 'How the engine works, and how we measure it.' },
  { id: 'story', name: 'Our story', blurb: 'Seven years of commits: what we tried, what broke and what we kept.' },
  { id: 'news', name: 'News', blurb: 'What we shipped, and where the project is going.' },
] as const

export type TopicId = (typeof TOPICS)[number]['id']
export const TOPIC_IDS = TOPICS.map((t) => t.id) as [TopicId, ...TopicId[]]
