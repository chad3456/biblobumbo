// Against Morality: the game rules, kept free of React so they can be tested.

export type Talk = { pre: string[]; read: string[]; lose: string[]; gloat: string[] }
export type Deck = {
  id: string
  name: string
  tag: string
  age: string
  gate?: boolean
  accent: string
  blurb: string
  black: string[]
  white: string[]
  quips: string[]
  talk: Talk
  players?: string[]
  /** Short names for chatter, in seat order after You (three bots, then Rando). */
  short?: string[]
  rando?: string
}
export type DeckInfo = Omit<Deck, 'black' | 'white' | 'quips' | 'talk'> & { black: number; white: number; order: number }
export type Phase = 'play' | 'reveal' | 'judge' | 'done' | 'over'
export type Play = { p: number; cards: string[] }
export type Player = { name: string; score: number; hand: string[]; bot: boolean }
export type Line = { who: number; text: string } | null

export const HAND = 5
export const WIN = 5
export const BLANK = '____'
export const RANDO = 4

export type Rng = () => number

export const blanks = (b: string) => Math.max(1, (b.match(/____/g) || []).length)
const bare = (t: string) => t.replace(/\.$/, '')
const dot = (t: string) => (/[.!?"]$/.test(t) ? t : t + '.')

/** The black card with the white answers dropped into its blanks, or appended to a question. */
export function fill(black: string, answers: string[]): string {
  if (!black.includes(BLANK)) return black + ' ' + answers.map(dot).join(' ')
  let i = 0
  return black.replace(/____/g, () => (answers[i] !== undefined ? bare(answers[i++]) : BLANK))
}

export function shuffle<T>(a: T[], rng: Rng): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
const pick = <T,>(a: T[], rng: Rng): T => a[Math.floor(rng() * a.length)]

export class Game {
  deck: Deck
  rng: Rng
  players: Player[]
  judge = 1
  black = ''
  need = 1
  played: Play[] = []
  sel: number[] = []
  phase: Phase = 'play'
  winner = -1
  rando = false
  round = 0
  quip = ''
  line: Line = null
  note = ''
  private bk: string[] = []
  private wd: string[] = []

  constructor(deck: Deck, rng: Rng = Math.random) {
    this.deck = deck
    this.rng = rng
    const names = deck.players && deck.players.length >= 3 ? deck.players : ['Pinky Didi', 'Bunty Bhai', 'Disrupt Dev']
    this.players = ['You', ...names.slice(0, 3), deck.rando || 'Rando Chachu'].map((name, i) => ({ name, score: 0, hand: [], bot: i > 0 }))
    this.newRound()
  }

  /** Short first name, for chatter. */
  short(p: number) { return p === 0 ? 'You' : this.deck.short?.[p - 1] || this.players[p].name.split(' ')[0] }

  private drawWhite(n: number): string[] {
    const out: string[] = []
    for (let i = 0; i < n; i++) {
      if (!this.wd.length) this.wd = shuffle(this.deck.white.slice(), this.rng)
      out.push(this.wd.pop()!)
    }
    return out
  }
  private drawBlack(): string {
    if (!this.bk.length) this.bk = shuffle(this.deck.black.slice(), this.rng)
    return this.bk.pop()!
  }
  private mouth(not = -1): number {
    const ps = [1, 2, 3].filter((p) => p !== this.judge && p !== not)
    return ps.length ? pick(ps, this.rng) : 1
  }

  /** Everyone gets five fresh cards every round, so answers never go stale. */
  newRound() {
    this.round++
    for (let p = 0; p < 4; p++) this.players[p].hand = this.drawWhite(HAND)
    this.black = this.drawBlack()
    this.need = blanks(this.black)
    this.played = []
    this.sel = []
    this.winner = -1
    this.quip = ''
    if (this.judge === 0) {
      this.botsPlay()
      this.phase = 'judge'
      this.note = 'You are the judge. Read them out loud, then pick the funniest.'
      this.line = { who: this.mouth(), text: pick(this.deck.talk.read, this.rng) }
    } else {
      this.phase = 'play'
      this.note = `${this.players[this.judge].name} is judging. ` + (this.need > 1 ? `Pick ${this.need}, in order.` : 'Play your funniest card.')
      this.line = { who: this.mouth(), text: pick(this.deck.talk.pre, this.rng) }
    }
  }

  private botsPlay() {
    for (let p = 1; p < 4; p++) {
      if (p === this.judge) continue
      const hand = this.players[p].hand
      const cards = shuffle(hand.slice(), this.rng).slice(0, this.need)
      this.players[p].hand = hand.filter((c) => !cards.includes(c))
      this.played.push({ p, cards })
    }
    if (this.rando) this.played.push({ p: RANDO, cards: this.drawWhite(this.need) })
    shuffle(this.played, this.rng)
  }

  /** Tap a card in your hand. Returns true when your play is complete. */
  choose(i: number): boolean {
    if (this.phase !== 'play' || this.judge === 0 || i < 0 || i >= this.players[0].hand.length) return false
    if (this.sel.includes(i)) {
      this.sel = this.sel.filter((k) => k !== i)
      return false
    }
    this.sel.push(i)
    if (this.sel.length < this.need) {
      this.note = `Card ${this.sel.length} of ${this.need} chosen. Pick the next one.`
      return false
    }
    this.submit()
    return true
  }

  private submit() {
    const hand = this.players[0].hand
    const cards = this.sel.map((i) => hand[i])
    this.players[0].hand = hand.filter((_, i) => !this.sel.includes(i))
    this.sel = []
    this.played.push({ p: 0, cards })
    this.botsPlay()
    this.phase = 'reveal'
    this.note = `${this.players[this.judge].name} reads every answer out loud, with pauses for drama.`
    this.line = { who: this.mouth(), text: pick(this.deck.talk.read, this.rng) }
  }

  /** Swap your whole hand for five new cards. */
  swap() {
    if (this.phase !== 'play' || this.judge === 0) return
    this.sel = []
    this.players[0].hand = this.drawWhite(HAND)
    this.line = { who: this.mouth(), text: 'Scared, are we?' }
  }

  /** The bot judge decides after the reveal. */
  botJudge() {
    if (this.phase === 'reveal') this.pick(Math.floor(this.rng() * this.played.length))
  }

  pick(k: number) {
    if ((this.phase !== 'judge' && this.phase !== 'reveal') || k < 0 || k >= this.played.length) return
    const w = this.played[k]
    this.winner = k
    this.players[w.p].score++
    this.phase = 'done'
    this.quip = w.p === RANDO ? `${this.players[RANDO].name} wins. Everyone goes home in shame.` : pick(this.deck.quips, this.rng)
    const judgeSays = this.judge === 0 ? 'You picked ' : this.short(this.judge) + ' picked '
    this.note = judgeSays + (w.p === 0 ? 'yours!' : this.short(w.p) + "'s.")
    const losers = this.played.filter((_, j) => j !== k && this.played[j].p > 0 && this.played[j].p < RANDO)
    if (w.p > 0 && w.p < RANDO && this.rng() < 0.5) this.line = { who: w.p, text: pick(this.deck.talk.gloat, this.rng) }
    else if (losers.length) {
      const l = pick(losers, this.rng)
      this.line = { who: l.p, text: pick(this.deck.talk.lose, this.rng) }
    } else this.line = null
    if (this.players[w.p].score >= WIN) {
      this.phase = 'over'
      this.note = w.p === 0 ? 'You win the game!' : w.p === RANDO ? 'A random card beat all of you. Reflect on that.' : `${this.players[w.p].name} wins and will not shut up about it.`
    }
  }

  next() {
    if (this.phase === 'over') {
      this.players.forEach((p) => (p.score = 0))
      this.judge = 1
    } else if (this.phase === 'done') this.judge = (this.judge + 1) % 4
    else return
    this.newRound()
  }

  /** Let the computer play or judge for you. */
  auto() {
    if (this.phase === 'play' && this.judge !== 0) {
      this.sel = shuffle([0, 1, 2, 3, 4], this.rng).slice(0, this.need)
      this.submit()
    } else if (this.phase === 'judge') this.pick(Math.floor(this.rng() * this.played.length))
  }
}
