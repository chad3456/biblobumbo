import { describe, expect, it } from 'vitest'
import { CHARACTERS, TRIVIA, nextUnlock, portraitSvg, posterFor } from './dhurandhar'

describe('Dhurandhar collector edition', () => {
  it('has unique characters with two facts each', () => {
    expect(new Set(CHARACTERS.map((c) => c.id)).size).toBe(CHARACTERS.length)
    for (const c of CHARACTERS) expect(c.facts.length).toBe(2)
  })
  it('draws every portrait as valid-looking SVG', () => {
    for (const c of CHARACTERS) {
      const s = portraitSvg(c)
      expect(s.startsWith('<svg')).toBe(true)
      expect(s).toContain(`dhr-${c.id}`)
      expect(s).not.toContain('NaN')
    }
  })
  it('gives the same poster to the same card', () => {
    expect(posterFor('A card')).toBe(posterFor('A card'))
  })
  it('only unlocks cards you do not have, then stops', () => {
    const have: string[] = []
    for (let i = 0; i < CHARACTERS.length; i++) {
      const c = nextUnlock(have, () => 0.5)
      expect(c).not.toBeNull()
      expect(have).not.toContain(c!.id)
      have.push(c!.id)
    }
    expect(nextUnlock(have)).toBeNull()
  })
  it('has trivia with four options and a valid answer', () => {
    for (const t of TRIVIA) {
      expect(t.options.length).toBe(4)
      expect(t.answer).toBeGreaterThanOrEqual(0)
      expect(t.answer).toBeLessThan(4)
    }
  })
})
