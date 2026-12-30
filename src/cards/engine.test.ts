import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { Game, fill, fillParts, punch, blanks, HAND, type Deck } from './engine'

function seeded(seed = 7) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) / 2147483647)
}

const talk = { pre: ['a'], read: ['b'], lose: ['c'], gloat: ['d'] }
const deck = (n = 200): Deck => ({
  id: 't', name: 'Test', tag: '', age: '', accent: '#000', blurb: '', quips: ['q'], talk,
  black: ['One ____.', 'Two ____ and ____.', 'A question?'],
  white: Array.from({ length: n }, (_, i) => `Card ${i}.`),
})

describe('fill', () => {
  it('drops answers into blanks, in order, without their full stops', () => {
    expect(fill('Two ____ and ____.', ['Mom.', 'Chappal.'])).toBe('Two Mom and Chappal.')
  })
  it('appends answers to a question card', () => {
    expect(fill('What is love?', ['Biryani'])).toBe('What is love? Biryani.')
  })
  it('counts blanks, with a minimum of one', () => {
    expect(blanks('No blank?')).toBe(1)
    expect(blanks('____ and ____')).toBe(2)
  })
})

describe('Game', () => {
  it('deals seven cards to everyone and starts with a bot judge', () => {
    const g = new Game(deck(), seeded())
    expect(g.players.slice(0, 4).every((p) => p.hand.length === HAND)).toBe(true)
    expect(g.judge).toBe(1)
    expect(g.phase).toBe('play')
  })

  it('never repeats a card in your hand until the deck runs out', () => {
    const g = new Game(deck(400), seeded(3))
    const seen = new Set<string>()
    let repeats = 0
    for (let r = 0; r < 15; r++) {
      if (g.judge !== 0) g.players[0].hand.forEach((c) => (seen.has(c) ? repeats++ : seen.add(c)))
      g.auto()
      if (g.phase === 'reveal') g.botJudge()
      g.next()
    }
    expect(repeats).toBe(0)
  })

  it('takes PICK 2 cards in the order you chose them', () => {
    const g = new Game(deck(), seeded(11))
    while (g.need !== 2 || g.judge === 0) { g.auto(); g.botJudge(); g.next() }
    const hand = g.players[0].hand.slice()
    expect(g.choose(3)).toBe(false)
    expect(g.choose(1)).toBe(true)
    const mine = g.played.find((p) => p.p === 0)!
    expect(mine.cards).toEqual([hand[3], hand[1]])
  })

  it('scores the winner, rotates the judge and ends at five points', () => {
    const g = new Game(deck(), seeded(5))
    let rounds = 0
    while (g.phase !== 'over' && rounds++ < 200) {
      g.auto()
      g.botJudge()
      if (g.phase === 'done') g.next()
    }
    expect(g.phase).toBe('over')
    expect(Math.max(...g.players.map((p) => p.score))).toBe(5)
  })

  it('lets Rando play a card when the house rule is on', () => {
    const g = new Game(deck(), seeded(9))
    g.rando = true
    while (g.judge === 0) { g.auto(); g.botJudge(); g.next() }
    g.auto()
    expect(g.played.some((p) => p.p === 4)).toBe(true)
  })
})

describe('built decks', () => {
  const dir = path.resolve(process.cwd(), 'public/cards') + '/'
  const list = JSON.parse(fs.readFileSync(dir + 'decks.json', 'utf8')) as { id: string }[]
  it('has all the decks', () => {
    expect(list.map((d) => d.id).sort()).toEqual(['adults', 'cousins', 'design', 'dhurandhar', 'diaspora', 'discourse', 'family', 'filmy', 'hypocrites', 'india', 'left', 'lit', 'lonely', 'marvel', 'nofilter', 'politics', 'pop', 'us', 'votebank', 'wars', 'wedding', 'x'])
  })
  it.each(list.map((d) => d.id))('%s has cards, quips and chatter, with no duplicates', (id) => {
    const d = JSON.parse(fs.readFileSync(dir + id + '.json', 'utf8')) as Deck
    expect(d.black.length).toBeGreaterThan(40)
    expect(d.white.length).toBeGreaterThan(90)
    expect(new Set(d.white.map((w) => w.toLowerCase())).size).toBe(d.white.length)
    expect(d.quips.length).toBeGreaterThan(3)
    for (const k of ['pre', 'read', 'lose', 'gloat'] as const) expect(d.talk[k].length).toBeGreaterThan(0)
    expect(d.black.every((b) => blanks(b) <= 2)).toBe(true)
  })
})

describe('punchlines', () => {
  it('marks the answer inside the full sentence', () => {
    expect(fillParts('The jury found ____ guilty.', ['A pigeon.'])).toEqual([
      { text: 'The jury found ', hit: false },
      { text: 'a pigeon', hit: true },
      { text: ' guilty.', hit: false },
    ])
    expect(fillParts('Why am I sad?', ['Taxes'])).toEqual([
      { text: 'Why am I sad? ', hit: false },
      { text: 'Taxes.', hit: true },
    ])
  })

  it('rates a blunt answer above one that explains its own joke', () => {
    expect(punch('Diarrhoea.')).toBeGreaterThan(punch("Prometheus's liver, the original hangover."))
  })
})

describe('capitals in the punchline', () => {
  it('lower-cases a common answer mid-sentence but keeps names', () => {
    expect(fill('My cousin is obsessed with ____.', ['A smelly shoe.'])).toBe('My cousin is obsessed with a smelly shoe.')
    expect(fill('Cold showers, ____ and ____.', ['Snorting grandpa.', 'Pity sex.'])).toBe('Cold showers, snorting grandpa and pity sex.')
    expect(fill('I blame ____.', ["Mummy's chappal."])).toBe("I blame Mummy's chappal.")
    expect(fill('I blame ____.', ['Google Maps.'])).toBe('I blame Google Maps.')
    expect(fill('I blame ____.', ['Kanye.'])).toBe('I blame Kanye.')
    expect(fill('I blame ____.', ["Sharma ji's son's vasectomy."])).toBe("I blame Sharma ji's son's vasectomy.")
    expect(fill('They asked about ____.', ['Masi asking about my marriage.'])).toBe('They asked about Masi asking about my marriage.')
    expect(fill('I am ____.', ['The cousin who "doesn\'t call."'])).toBe('I am the cousin who "doesn\'t call."')
    expect(fill('____ ruined Diwali.', ['A wet sock.'])).toBe('A wet sock ruined Diwali.')
    expect(fill('I unfollowed my ex and ____.', ['To the moon!'])).toBe('I unfollowed my ex and to the moon!')
  })
})
