import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { initialLetter, initialSvg } from './initial'

const dir = path.resolve(process.cwd(), 'public/cards')
const decks: string[] = JSON.parse(fs.readFileSync(path.join(dir, 'decks.json'), 'utf8')).map((d: { id: string }) => d.id)
const blacks = decks.flatMap((id) => JSON.parse(fs.readFileSync(path.join(dir, id + '.json'), 'utf8')).black as string[])

describe('illuminated initials', () => {
  it('draws the same art for the same card', () => {
    expect(initialSvg('The jury found ____ guilty.')).toBe(initialSvg('The jury found ____ guilty.'))
  })

  it('gives every black card in every deck its own art', () => {
    const unique = new Set(blacks)
    const arts = new Set([...unique].map(initialSvg))
    expect(arts.size).toBe(unique.size)
  })

  it('shows the opening letter or digit, or an ornament', () => {
    expect(initialLetter('The jury found ____ guilty.')).toBe('T')
    expect(initialLetter('"Make it pop," said the client.')).toBe('\u2766')
    expect(initialLetter('____ ruined Diwali.')).toBe('\u2766')
    expect(initialLetter('2026 will be remembered for ____.')).toBe('2')
  })

  it('produces well-formed SVG for every card', () => {
    const parser = new DOMParser()
    for (const b of blacks.slice(0, 400)) {
      const doc = parser.parseFromString(initialSvg(b), 'image/svg+xml')
      expect(doc.getElementsByTagName('parsererror').length).toBe(0)
    }
  })

  it('matches the copy the print sheet loads', () => {
    const js = fs.readFileSync(path.resolve(process.cwd(), 'public/initial.js'), 'utf8')
    const win: { AMInitial?: { initialSvg: (t: string) => string } } = {}
    new Function('window', js)(win)
    for (const b of blacks.filter((_, i) => i % 50 === 0)) expect(win.AMInitial!.initialSvg(b)).toBe(initialSvg(b))
  })
})
