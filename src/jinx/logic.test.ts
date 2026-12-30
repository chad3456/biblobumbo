import { describe, expect, it } from 'vitest'
import { PACKS, pool, pairs, shoutCount, tileCount, deal, winners } from './logic'

const seeded = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647)

describe('Dirty Jinx', () => {
  it('has three packs of single, short, unique words', () => {
    expect(PACKS.map((p) => p.id)).toEqual(['filth', 'desi', 'silly'])
    for (const p of PACKS) {
      expect(p.words.length).toBeGreaterThanOrEqual(40)
      expect(new Set(p.words).size).toBe(p.words.length)
      for (const w of p.words) expect(w.split(' ').length).toBeLessThanOrEqual(2)
    }
  })
  it('merges chosen packs without duplicates', () => {
    expect(pool(['filth']).length).toBe(PACKS[0].words.length)
    const all = pool(['filth', 'desi', 'silly'])
    expect(new Set(all).size).toBe(all.length)
  })
  it('pairs every player with every other exactly once', () => {
    for (const n of [2, 3, 4, 6, 9]) {
      const ps = pairs(n, seeded(n))
      expect(ps.length).toBe((n * (n - 1)) / 2)
      expect(new Set(ps.map(([a, b]) => [a, b].sort().join('-'))).size).toBe(ps.length)
    }
  })
  it('avoids back-to-back players when it can', () => {
    const ps = pairs(6, seeded(7))
    const clash = ps.slice(1).filter(([a, b], i) => ps[i].includes(a) || ps[i].includes(b)).length
    expect(clash).toBeLessThanOrEqual(2)
  })
  it('escalates from two words to four', () => {
    expect([0, 2, 3, 5, 6, 30].map((r) => shoutCount(r, 3))).toEqual([2, 2, 3, 3, 4, 4])
    expect(tileCount(2)).toBe(5)
  })
  it('deals distinct tiles', () => {
    const t = deal(pool(['silly']), 6, seeded(3))
    expect(t.length).toBe(6)
    expect(new Set(t).size).toBe(6)
  })
  it('finds winners, ties included', () => {
    expect(winners([1, 2, 3], 5)).toEqual([])
    expect(winners([5, 2, 5], 5)).toEqual([0, 2])
  })
})
