import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import satori, { type Font } from 'satori'

import { HERO_HEIGHT, Hero, STACK_HEIGHT, Stack, WIDTH } from './blocks'
import { themes, type ThemeName } from './theme'

const FONT_DIR = join(import.meta.dir, '..', 'node_modules', '@fontsource')

function font(name: string, pkg: string, weight: 400 | 500 | 600 | 700): Font {
  const file = join(FONT_DIR, pkg, 'files', `${pkg}-latin-${weight}-normal.woff`)
  return { name, data: readFileSync(file), weight, style: 'normal' }
}

const fonts: Font[] = [
  font('Inter', 'inter', 400),
  font('Inter', 'inter', 500),
  font('Inter', 'inter', 600),
  font('Inter', 'inter', 700),
  font('JetBrains Mono', 'jetbrains-mono', 400),
  font('JetBrains Mono', 'jetbrains-mono', 500),
]

const BLOCKS = [
  { name: 'hero', node: Hero, height: HERO_HEIGHT },
  { name: 'stack', node: Stack, height: STACK_HEIGHT },
] as const

export async function renderAll(outDir = 'assets'): Promise<string[]> {
  mkdirSync(outDir, { recursive: true })
  const written: string[] = []
  for (const block of BLOCKS) {
    for (const theme of Object.keys(themes) as ThemeName[]) {
      // satori's types expect a ReactNode; our plain element objects have the same shape.
      const svg = await satori(block.node(themes[theme]) as never, { width: WIDTH, height: block.height, fonts })
      const path = join(outDir, `${block.name}-${theme}.svg`)
      writeFileSync(path, svg)
      written.push(path)
    }
  }
  return written
}

if (import.meta.main) {
  const paths = await renderAll()
  console.log(paths.join('\n'))
}
