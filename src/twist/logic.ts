import { STORIES, blanksIn, type Story } from './stories'

export type Rnd = () => number
export const shuffle = <T,>(a: T[], rnd: Rnd = Math.random): T[] => {
  const b = a.slice()
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] }
  return b
}

export const HAND = 6

// Blanks are dealt round-robin from a random starting player, then shuffled so nobody owns a neat run of lines.
export function owners(blanks: number, players: number, rnd: Rnd = Math.random): number[] {
  const start = Math.floor(rnd() * players)
  return shuffle(Array.from({ length: blanks }, (_, i) => (start + i) % players), rnd)
}

// A deck that deals without repeats until it runs out, then reshuffles what's left over.
export class Pile {
  private cards: string[]
  constructor(private all: string[], private rnd: Rnd = Math.random) { this.cards = shuffle(all, rnd) }
  draw(n: number, avoid: Set<string> = new Set()): string[] {
    const out: string[] = []
    while (out.length < n) {
      if (!this.cards.length) this.cards = shuffle(this.all.filter((c) => !avoid.has(c)), this.rnd)
      if (!this.cards.length) break
      const c = this.cards.pop()!
      if (!avoid.has(c) && !out.includes(c)) out.push(c)
    }
    return out
  }
}

export function pickStory(played: string[], rnd: Rnd = Math.random): Story {
  const fresh = STORIES.filter((s) => !played.includes(s.id))
  const from = fresh.length ? fresh : STORIES
  return from[Math.floor(rnd() * from.length)]
}

export { blanksIn }
