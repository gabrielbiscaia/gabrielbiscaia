import { describe, expect, test } from 'bun:test'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { FORBIDDEN } from './forbidden'

const ROOT = join(import.meta.dir, '..')
const readme = readFileSync(join(ROOT, 'README.md'), 'utf8')

describe('README', () => {
  test.each(['hero', 'stack'])('%s is a light/dark picture', (block) => {
    expect(readme).toContain(
      `<source media="(prefers-color-scheme: dark)" srcset="assets/${block}-dark.svg">`,
    )
    expect(readme).toMatch(new RegExp(`<img src="assets/${block}-light.svg" width="100%" alt="[^"]+">`))
    expect(readme.match(/<picture>/g)?.length).toBe(2)
  })

  test('intro copy is verbatim', () => {
    expect(readme).toContain("## Hi, I'm Gabriel.")
    expect(readme).toContain(
      'Software Engineer focused on web products, AI and agentic systems, built with AI-native development workflows. I graduated in Computer Science at Universidade Estadual de Maringá.',
    )
  })

  test('contact links in order with icons', () => {
    const links = [
      ['globe', 'gabrielbiscaia.com.br', 'https://gabrielbiscaia.com.br'],
      ['linkedin', 'in/gabrielbiscaia', 'https://linkedin.com/in/gabrielbiscaia'],
      ['download', 'Resume (PDF)', 'https://gabrielbiscaia.com.br/Gabriel_Biscaia_Resume.pdf'],
    ]
    let last = -1
    for (const [icon, label, url] of links) {
      const line = `<img src="assets/icons/${icon}.svg" width="16" height="16" alt=""> [${label}](${url})`
      const at = readme.indexOf(line)
      expect(at).toBeGreaterThan(last)
      last = at
    }
    expect(readme).not.toContain('mailto:')
  })

  test('no forbidden copy', () => {
    for (const w of FORBIDDEN) expect(readme).not.toContain(w)
  })

  test('every local asset exists', () => {
    const paths = [...readme.matchAll(/(?:src|srcset)="(assets\/[^"]+)"/g)].map((m) => m[1])
    expect(paths.length).toBe(7)
    for (const p of paths) expect(existsSync(join(ROOT, p))).toBe(true)
  })
})
