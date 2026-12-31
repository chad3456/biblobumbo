import { describe, expect, it } from 'vitest'
import { STORIES, parse, blanksIn } from './stories'
import { owners, Pile, pickStory } from './logic'

const seeded = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647)

describe('Plot Twist', () => {
  it('has at least twenty stories with eight or nine blanks each and unique ids', () => {
    expect(STORIES.length).toBeGreaterThanOrEqual(20)
    expect(new Set(STORIES.map((s) => s.id)).size).toBe(STORIES.length)
    for (const s of STORIES) expect(blanksIn(s).length).toBeGreaterThanOrEqual(8)
    for (const s of STORIES) expect(blanksIn(s).length).toBeLessThanOrEqual(9)
  })
  it('parses a line into text and blanks', () => {
    expect(parse('A {x} and {y}.')).toEqual([{ text: 'A ' }, { hint: 'x' }, { text: ' and ' }, { hint: 'y' }, { text: '.' }])
  })
  it('shares blanks evenly between players', () => {
    for (const n of [2, 3, 4, 5, 8]) {
      const o = owners(8, n, seeded(n))
      const counts = Array.from({ length: n }, (_, p) => o.filter((x) => x === p).length)
      expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1)
    }
  })
  it('deals distinct cards and avoids cards already in hands', () => {
    const p = new Pile(['a', 'b', 'c', 'd', 'e'], seeded(2))
    const first = p.draw(3)
    expect(new Set(first).size).toBe(3)
    const next = p.draw(2, new Set(first))
    expect(next.some((c) => first.includes(c))).toBe(false)
  })
  it('picks a story not played yet', () => {
    const played = STORIES.slice(0, -1).map((s) => s.id)
    expect(pickStory(played, seeded(5)).id).toBe(STORIES[STORIES.length - 1].id)
  })
})
