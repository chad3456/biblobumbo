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
  /** A special card look and extras, such as the Dhurandhar collector's edition. */
  theme?: string
}
export type DeckInfo = Omit<Deck, 'black' | 'white' | 'quips' | 'talk'> & { black: number; white: number; order: number; hidden?: boolean }
export type Phase = 'play' | 'reveal' | 'judge' | 'done' | 'over'
export type Play = { p: number; cards: string[] }
export type Player = { name: string; score: number; hand: string[]; bot: boolean }
export type Line = { who: number; text: string } | null

export const HAND = 7
export const WIN = 5
export const BLANK = '____'
export const RANDO = 4

export type Rng = () => number

export const blanks = (b: string) => Math.max(1, (b.match(/____/g) || []).length)
const bare = (t: string) => t.replace(/\.$/, '')
const dot = (t: string) => (/[.!?"]$/.test(t) ? t : t + '.')

/** Desi relatives and stock names that are always capitalised, even mid-sentence. */
const NAMES = /^(Nani|Nana|Dadi|Dada|Dadaji|Masi|Mausi|Bua|Fufaji|Fufa|Chachi|Chacha|Chachu|Tauji|Tai|Mama|Mami|Jiju|Bhabhi|Didi|Bhaiya|Mummy|Papa|Bunty|Pinky|Chintu|Rocky|Pappu|Rahul|Sharma|Kevin|Brad|Gary)('s)?$/

const SMALL = /^(A|An|The|My|Your|His|Her|Our|Their|Its|Some|This|That|These|Those|Being|Getting|Having|Making|Doing|Every|All|No|One|Two|Three|Ten|Too|Very|Just|Only|Not)\b/

/**
 * Lower-case the answer's first letter when it lands mid-sentence ("obsessed with a wet sock"),
 * but leave names alone: single words, possessives ("Mummy's chappal") and cards with other capitals.
 */
export function fit(answer: string, before: string): string {
  const a = bare(answer)
  if (!before.trim() || /[.!?"]\s*$/.test(before)) return a
  if (SMALL.test(a)) return a[0].toLowerCase() + a.slice(1)
  const [first, ...rest] = a.split(' ')
  if (NAMES.test(first)) return a
  // "Sharma ji's son", "Bunty bhai": a desi honorific after the first word marks it as a name
  if (/^(ji|ji's|bhai|bhai's|sahab|sahab's|bhaiya|didi|aunty|uncle|chacha|mama)$/i.test(rest[0] ?? '')) return a
  if (!rest.length || /'s$|s'$/.test(first) || /[A-Z]/.test(rest.join(' ')) || /[A-Z]/.test(first.slice(1))) return a
  return a[0].toLowerCase() + a.slice(1)
}

/** The black card with the white answers dropped into its blanks, or appended to a question. */
export function fill(black: string, answers: string[]): string {
  if (!black.includes(BLANK)) return black + ' ' + answers.map(dot).join(' ')
  return fillParts(black, answers).map((p) => p.text).join('')
}

/** The filled card split into pieces, with the answers marked so the UI can highlight the punchline. */
export function fillParts(black: string, answers: string[]): { text: string; hit: boolean }[] {
  if (!black.includes(BLANK)) return [{ text: black + ' ', hit: false }, ...answers.map((a) => ({ text: dot(a), hit: true }))]
  const out: { text: string; hit: boolean }[] = []
  let before = ''
  black.split(BLANK).forEach((seg, i, all) => {
    // "the moon!" then "." reads as "the moon!.", so the answer's own ! or ? wins
    if (i > 0 && /([!?]|[.!?]["'”’])$/.test(out[out.length - 1]?.text ?? '')) seg = seg.replace(/^\./, '')
    if (seg) out.push({ text: seg, hit: false })
    before += seg
    if (i < all.length - 1) {
      const text = answers[i] !== undefined ? fit(answers[i], before) : BLANK
      out.push({ text, hit: true })
      before += text
    }
  })
  return out
}

/**
 * A rough guess at how hard a white card lands. Short, blunt answers beat long ones that
 * explain their own joke, so bots favour those instead of playing at random.
 */
export function punch(card: string): number {
  let s = 3 - card.length / 14
  if (/, (which|but|the|who|because|now|again|like|as|and|for|in|on|from|with|still)\b/i.test(card)) s -= 1.2
  if (/\b(which|but)\b/i.test(card)) s -= 0.6
  return s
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
      const cards = hand
        .map((c) => ({ c, s: punch(c) + this.rng() * 2.5 }))
        .sort((a, b) => b.s - a.s)
        .slice(0, this.need)
        .map((x) => x.c)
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
    if (this.phase === 'reveal') this.pick(this.bestPlay())
  }

  /** The play a bot judge likes best: the punchiest answer, with some taste for chaos. */
  private bestPlay(): number {
    let best = 0
    let top = -Infinity
    this.played.forEach((pl, k) => {
      const s = pl.cards.reduce((t, c) => t + punch(c), 0) / pl.cards.length + this.rng() * 3
      if (s > top) [top, best] = [s, k]
    })
    return best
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
      this.sel = shuffle(this.players[0].hand.map((_, i) => i), this.rng).slice(0, this.need)
      this.submit()
    } else if (this.phase === 'judge') this.pick(Math.floor(this.rng() * this.played.length))
  }
}
