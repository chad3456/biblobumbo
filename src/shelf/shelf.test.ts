import { describe, expect, it } from 'vitest'
import { ITEMS, STORES, TASTES, CITIES, storeLink, score } from './data'
import { ARCHETYPES, QUESTIONS, tally } from './test'

describe('shelf data', () => {
  it('has unique ids and complete board game details', () => {
    expect(new Set(ITEMS.map((i) => i.id)).size).toBe(ITEMS.length)
    for (const i of ITEMS.filter((x) => x.kind === 'game')) {
      expect(i.players![0]).toBeLessThanOrEqual(i.players![1])
      expect(i.minutes![0]).toBeLessThanOrEqual(i.minutes![1])
      expect(i.weight).toBeTruthy()
    }
    for (const i of ITEMS.filter((x) => x.kind === 'comic')) expect(i.length).toBeTruthy()
  })
  it('every taste matches something', () => {
    for (const t of TASTES) expect(ITEMS.some((i) => score(i, new Set(t.tags)) > 0)).toBe(true)
  })
  it('every city has stores and every store gets a https link', () => {
    for (const c of CITIES) expect(STORES.some((s) => s.city === c)).toBe(true)
    for (const s of STORES) expect(storeLink(s)).toMatch(/^https:\/\//)
  })
})

describe('morality test', () => {
  it('every option points at a known hero', () => {
    for (const q of QUESTIONS) for (const o of q.options) for (const h of Object.keys(o.to)) expect(ARCHETYPES).toHaveProperty(h)
  })
  it('every hero can win', () => {
    for (const h of Object.keys(ARCHETYPES)) {
      const answers = QUESTIONS.map((q) => {
        const i = q.options.findIndex((o) => (o.to as Record<string, number>)[h])
        return i < 0 ? 0 : i
      })
      expect(tally(answers)[0].pts).toBe(tally(answers).find((r) => r.hero === h)!.pts)
    }
  })
})
