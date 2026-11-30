export const hero = {
  eyebrow: 'SOFTWARE ENGINEER',
  name: 'Gabriel Biscaia',
  subtitle: 'Web products, AI and agentic systems.',
} as const

export type StackGroup = { label: string; dot: string; items: string[] }

// Accent dots are the Apple system colors the portfolio's Stack section uses.
export const stackGroups: StackGroup[] = [
  { label: 'Languages', dot: '#5856D6', items: ['TypeScript', 'JavaScript', 'Python', 'SQL'] },
  { label: 'Frameworks', dot: '#007AFF', items: ['React', 'Next.js', 'Node.js', 'FastAPI'] },
  { label: 'Databases', dot: '#34C759', items: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB'] },
  { label: 'Cloud / DevOps', dot: '#30B0C7', items: ['Docker', 'Vercel', 'Railway'] },
  { label: 'AI', dot: '#AF52DE', items: ['LLM APIs', 'AI SDKs', 'MCP servers'] },
  { label: 'Tools', dot: '#FF9500', items: ['Git', 'GitHub', 'Claude Code', 'n8n'] },
]
