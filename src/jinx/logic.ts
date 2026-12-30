// Dirty Jinx: two players lock eyes and try to shout the same dirty words, in the same order, at the same time.
export type PackId = 'filth' | 'desi' | 'silly'
export type Pack = { id: PackId; name: string; blurb: string; words: string[] }

export const PACKS: Pack[] = [
  {
    id: 'filth', name: 'Filth', blurb: 'Classic bedroom vocabulary.',
    words: ['Booty', 'Spank', 'Moist', 'Nipple', 'Thrust', 'Balls', 'Wiener', 'Taco', 'Butt', 'Boob', 'Hump', 'Grind', 'Sloppy', 'Throb', 'Bonk',
      'Shag', 'Twerk', 'Jiggle', 'Gooch', 'Taint', 'Queef', 'Pube', 'Sack', 'Juicy', 'Squirt', 'Lick', 'Suck', 'Thong', 'Lube', 'Kinky', 'Horny',
      'Naughty', 'Dildo', 'Sausage', 'Melons', 'Cheeks', 'Crotch', 'Willy', 'Knob', 'Nuts', 'Rump', 'Hooters', 'Eggplant', 'Peach', 'Daddy', 'Mommy',
      'Papi', 'Stud', 'Thicc', 'Dong', 'Schlong', 'Pecker', 'Jugs', 'Muff', 'Snatch', 'Beaver', 'Nookie', 'Wang', 'Bazongas', 'Tushy', 'Nudie',
      'Strip', 'Spicy', 'Bang', 'Pound', 'Ride', 'Straddle', 'Cuddle', 'Smooch', 'Sweaty', 'Grope', 'Bulge', 'Bikini', 'Undies', 'Chesticles'],
  },
  {
    id: 'desi', name: 'Desi Gaali', blurb: 'Hinglish filth for the family group you muted.',
    words: ['Bhenchod', 'Chutiya', 'Gaandu', 'Lund', 'Tatte', 'Jhaant', 'Gaand', 'Kamina', 'Harami', 'Tharki', 'Bhosdi', 'Lavda', 'Chodu', 'Saala',
      'Kutta', 'Ullu', 'Gadha', 'Chamcha', 'Bakchod', 'Lodu', 'Pataka', 'Maal', 'Jawani', 'Chikni', 'Masala', 'Choli', 'Lungi', 'Kachha', 'Nada',
      'Thappad', 'Jhappi', 'Pappi', 'Laddoo', 'Kela', 'Baingan', 'Jalebi', 'Rasmalai', 'Chaddi', 'Bhabhi', 'Jiju', 'Tharak', 'Chumma', 'Dhakkan',
      'Bawaseer', 'Kaccha', 'Garam', 'Mirchi', 'Bhindi', 'Gulab Jamun', 'Raita'],
  },
  {
    id: 'silly', name: 'Silly Filth', blurb: 'Innocent words that sound filthy when shouted.',
    words: ['Pickle', 'Noodle', 'Muffin', 'Biscuit', 'Gravy', 'Custard', 'Jelly', 'Pudding', 'Meatball', 'Turkey', 'Weasel', 'Goblin', 'Badger',
      'Walrus', 'Hamster', 'Tickle', 'Wobble', 'Slurp', 'Plop', 'Squelch', 'Honk', 'Gobble', 'Nugget', 'Crumpet', 'Sprinkle', 'Jacuzzi', 'Mango',
      'Cactus', 'Llama', 'Dumpling', 'Cream Puff', 'Hot Dog', 'Popsicle', 'Lollipop', 'Butter', 'Taffy', 'Corn Dog', 'Sasquatch', 'Pelican', 'Moose',
      'Banana', 'Cucumber', 'Doughnut', 'Waffle', 'Burrito', 'Pancake', 'Kumquat', 'Wiggle', 'Snorkel', 'Unicorn'],
  },
]

export type Rnd = () => number
export const shuffle = <T,>(a: T[], rnd: Rnd = Math.random): T[] => {
  const b = a.slice()
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] }
  return b
}

export function pool(ids: PackId[]): string[] {
  const out = new Set<string>()
  for (const p of PACKS) if (ids.includes(p.id)) p.words.forEach((w) => out.add(w))
  return [...out]
}

// Every pair of players once, shuffled so nobody plays two rounds in a row when that can be avoided.
export function pairs(n: number, rnd: Rnd = Math.random): [number, number][] {
  const all: [number, number][] = []
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) all.push(rnd() < 0.5 ? [a, b] : [b, a])
  const left = shuffle(all, rnd), out: [number, number][] = []
  while (left.length) {
    const last = out[out.length - 1]
    let i = last ? left.findIndex(([a, b]) => !last.includes(a) && !last.includes(b)) : 0
    if (i < 0) i = 0
    out.push(left.splice(i, 1)[0])
  }
  return out
}

// Words to shout: 2 in the first lap of pairs, then 3, then 4 (the cap). The table always shows three spare tiles.
export const shoutCount = (round: number, pairCount: number) => Math.min(4, 2 + Math.floor(round / Math.max(1, pairCount)))
export const tileCount = (shout: number) => shout + 3

export function deal(words: string[], k: number, rnd: Rnd = Math.random): string[] {
  return shuffle(words, rnd).slice(0, Math.min(k, words.length))
}

export function winners(scores: number[], target: number): number[] {
  const top = Math.max(...scores)
  return top >= target ? scores.flatMap((s, i) => (s === top ? [i] : [])) : []
}
