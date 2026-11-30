import { describe, expect, test, beforeAll } from 'bun:test'
import { mkdtempSync, readFileSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { hero, stackGroups } from './content'
import { FORBIDDEN } from './forbidden'
import { renderAll } from './render'


const FILES = ['hero-dark.svg', 'hero-light.svg', 'stack-dark.svg', 'stack-light.svg']
const DOTS = ['#5856D6', '#007AFF', '#34C759', '#30B0C7', '#AF52DE', '#FF9500']

let dir: string
const read = (f: string) => readFileSync(join(dir, f), 'utf8')

beforeAll(async () => {
  dir = mkdtempSync(join(tmpdir(), 'readme-svg-'))
  await renderAll(dir)
})

describe('renderAll', () => {
  test('writes exactly the four SVGs', () => {
    expect(readdirSync(dir).sort()).toEqual(FILES)
  })

  test.each(FILES)('%s is an 880-wide SVG with text outlined', (f) => {
    const svg = read(f)
    expect(svg.startsWith('<svg')).toBe(true)
    expect(svg).toContain('width="880"')
    expect(svg).not.toContain('<text')
  })

  test('heights are fixed', () => {
    expect(read('hero-light.svg')).toContain('height="252"')
    expect(read('stack-light.svg')).toContain('height="320"')
  })

  test('light and dark use their own palettes', () => {
    expect(read('hero-light.svg')).toContain('#fafafa')
    const dark = read('hero-dark.svg')
    expect(dark).toContain('#111111')
    expect(dark).not.toContain('fill="#000000"')
    expect(dark).not.toContain('fill="#000"')
  })

  test.each(FILES)('committed assets/%s matches the current source (run bun run render)', (f) => {
    const committed = readFileSync(join(import.meta.dir, '..', 'assets', f), 'utf8')
    expect(read(f) === committed).toBe(true)
  })

  test('stack shows all six accent dots', () => {
    const svg = read('stack-light.svg')
    for (const c of DOTS) expect(svg.toLowerCase()).toContain(c.toLowerCase())
  })
})

describe('content', () => {
  test('hero copy is verbatim', () => {
    expect(hero).toEqual({
      eyebrow: 'SOFTWARE ENGINEER',
      name: 'Gabriel Biscaia',
      subtitle: 'Web products, AI and agentic systems.',
    })
  })

  test('stack groups match the spec', () => {
    expect(stackGroups.map((g) => [g.label, g.dot, g.items])).toEqual([
      ['Languages', '#5856D6', ['TypeScript', 'JavaScript', 'Python', 'SQL']],
      ['Frameworks', '#007AFF', ['React', 'Next.js', 'Node.js', 'FastAPI']],
      ['Databases', '#34C759', ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB']],
      ['Cloud / DevOps', '#30B0C7', ['Docker', 'Vercel', 'Railway']],
      ['AI', '#AF52DE', ['LLM APIs', 'AI SDKs', 'MCP servers']],
      ['Tools', '#FF9500', ['Git', 'GitHub', 'Claude Code', 'n8n']],
    ])
  })

  test('no forbidden copy', () => {
    const all = JSON.stringify({ hero, stackGroups })
    for (const w of FORBIDDEN) expect(all).not.toContain(w)
  })
})
