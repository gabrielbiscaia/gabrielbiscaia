import { hero, stackGroups } from './content'
import type { Theme } from './theme'

// Minimal element factory in the shape satori accepts, so no React is needed.
type Node = { type: string; props: Record<string, unknown> }
const h = (style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type: 'div',
  props: { style: { display: 'flex', boxSizing: 'border-box', ...style }, children },
})

export const WIDTH = 880
export const HERO_HEIGHT = 252
export const STACK_HEIGHT = 320

const MONO = 'JetBrains Mono'
const SANS = 'Inter'
const GAP = 12
const CARD_W = (WIDTH - GAP * 2) / 3
const CARD_H = (STACK_HEIGHT - GAP) / 2

export function Hero(t: Theme): Node {
  return h(
    {
      width: WIDTH,
      height: HERO_HEIGHT,
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 56px',
      background: t.cardBg,
      border: `1px solid ${t.border}`,
      borderRadius: 12,
      fontFamily: SANS,
    },
    h({ fontFamily: MONO, fontSize: 11, letterSpacing: 1.32, color: t.secondary }, hero.eyebrow),
    h(
      { marginTop: 14, fontSize: 64, fontWeight: 700, letterSpacing: -2.56, lineHeight: 1, color: t.text },
      hero.name,
    ),
    h({ marginTop: 20, fontSize: 22, fontWeight: 500, letterSpacing: -0.22, color: t.secondary }, hero.subtitle),
  )
}

export function Stack(t: Theme): Node {
  return h(
    { width: WIDTH, height: STACK_HEIGHT, flexWrap: 'wrap', gap: GAP, fontFamily: SANS },
    ...stackGroups.map((g) =>
      h(
        {
          width: CARD_W,
          height: CARD_H,
          flexDirection: 'column',
          padding: 18,
          border: `1px solid ${t.border}`,
          borderRadius: 12,
        },
        h(
          { alignItems: 'center', fontFamily: MONO, fontSize: 11, letterSpacing: 0.88, color: t.secondary },
          h({ width: 6, height: 6, borderRadius: 3, background: g.dot, marginRight: 8 }),
          g.label.toUpperCase(),
        ),
        h(
          { flexDirection: 'column', marginTop: 10 },
          ...g.items.map((item) =>
            h(
              { fontSize: 14, lineHeight: 1.55, color: t.text },
              h({ width: 14, color: t.tertiary }, '•'),
              item,
            ),
          ),
        ),
      ),
    ),
  )
}
