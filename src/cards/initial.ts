/**
 * Illuminated initials: a decorated drop-cap drawn from a black card's own text.
 *
 * The text is hashed into a seed, and the seed picks a frame, a pattern, corner ornaments,
 * colours and a dozen small parameters, so every card gets its own art and the same card
 * always gets the same art. Accent colours use the deck's `--acc` CSS variable.
 *
 * KEEP IN SYNC: public/print.html carries a plain-JS copy of this function between the
 * "initial:start" and "initial:end" markers. A test checks both draw identical SVG.
 */

const ACC = 'var(--acc, #ff2d75)'

function hash(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function rng(seed: number): () => number {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * What the initial shows: the card's opening letter or digit, which the card then drops from its text.
 * A card that opens with a blank or a quote mark keeps its text whole and gets a floral ornament instead.
 */
export function initialLetter(text: string): string {
  return /^[A-Za-z0-9]/.test(text) ? text[0].toUpperCase() : '\u2766'
}

const f = (n: number) => Math.round(n * 10) / 10

/** SVG markup (100 x 100 viewBox) for this card's illuminated initial. */
export function initialSvg(text: string): string {
  const seed = hash(text)
  const r = rng(seed)
  // Inline SVG ids are page-global, so each card's clip path needs its own id.
  const id = 'ini' + seed.toString(36)
  const pick = (n: number) => Math.floor(r() * n)
  const hue = pick(360)
  const c2 = `hsl(${hue},70%,62%)`
  const c3 = `hsl(${(hue + 140 + pick(80)) % 360},65%,55%)`
  const ink = ['#121212', '#1d1b2e', '#1f1410', '#0f1f1a'][pick(4)]
  const frame = pick(5)
  const pattern = pick(8)
  const corners = pick(3)
  const out: string[] = []

  // Frame: the tile the letter sits on.
  const clip = ['<rect x="4" y="4" width="92" height="92"/>', '<rect x="4" y="4" width="92" height="92" rx="16"/>', '<circle cx="50" cy="50" r="46"/>', '<path d="M50 3 97 50 50 97 3 50Z"/>', '<path d="M6 96V40a44 44 0 0 1 88 0v56Z"/>'][frame]
  out.push(`<defs><clipPath id="${id}">${clip}</clipPath></defs>`)
  out.push(`<g clip-path="url(#${id})"><rect width="100" height="100" fill="${ink}"/>`)

  // Pattern: the illumination behind the letter.
  const n = 6 + pick(14)
  const rot = pick(360)
  if (pattern === 0) {
    for (let i = 0; i < n; i++) {
      const a = ((rot + (360 / n) * i) * Math.PI) / 180
      out.push(`<path d="M50 50L${f(50 + 80 * Math.cos(a))} ${f(50 + 80 * Math.sin(a))}" stroke="${i % 2 ? c2 : ACC}" stroke-width="${f(1 + r() * 3)}" opacity=".55"/>`)
    }
  } else if (pattern === 1) {
    for (let i = 1; i <= 3 + pick(6); i++) out.push(`<circle cx="50" cy="50" r="${i * (6 + pick(4))}" fill="none" stroke="${i % 2 ? ACC : c3}" stroke-width="${f(1 + r() * 2)}" opacity=".6"/>`)
  } else if (pattern === 2) {
    let d = 'M50 50'
    const turns = 3 + r() * 3
    for (let t = 0; t <= 60; t++) {
      const a = (t / 60) * turns * 2 * Math.PI + rot
      const rr = (t / 60) * 52
      d += `L${f(50 + rr * Math.cos(a))} ${f(50 + rr * Math.sin(a))}`
      if (t % 7 === 3) out.push(`<ellipse cx="${f(50 + rr * Math.cos(a))}" cy="${f(50 + rr * Math.sin(a))}" rx="4" ry="2" transform="rotate(${f((a * 180) / Math.PI)} ${f(50 + rr * Math.cos(a))} ${f(50 + rr * Math.sin(a))})" fill="${c2}" opacity=".8"/>`)
    }
    out.push(`<path d="${d}" fill="none" stroke="${ACC}" stroke-width="1.6" opacity=".7"/>`)
  } else if (pattern === 3) {
    const g = 8 + pick(8)
    for (let x = g / 2; x < 100; x += g) for (let y = g / 2; y < 100; y += g) out.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(0.8 + r() * 1.6)}" fill="${r() > 0.7 ? c2 : ACC}" opacity=".7"/>`)
  } else if (pattern === 4) {
    const h = 8 + pick(8)
    for (let y = 0, k = 0; y < 110; y += h, k++) {
      let d = `M0 ${y}`
      for (let x = h, j = 1; x <= 100 + h; x += h, j++) d += `L${x} ${j % 2 ? y + h / 2 : y}`
      out.push(`<path d="${d}" fill="none" stroke="${k % 2 ? c3 : ACC}" stroke-width="1.5" opacity=".55"/>`)
    }
  } else if (pattern === 5) {
    const petals = 5 + pick(8)
    for (let ring = 0; ring < 2; ring++)
      for (let i = 0; i < petals; i++) {
        const a = rot + (360 / petals) * (i + ring / 2)
        out.push(`<ellipse cx="50" cy="${ring ? 22 : 30}" rx="${ring ? 7 : 5}" ry="${ring ? 20 : 14}" transform="rotate(${f(a)} 50 50)" fill="none" stroke="${ring ? ACC : c2}" stroke-width="1.4" opacity=".65"/>`)
      }
  } else if (pattern === 6) {
    for (let i = 0; i < n + 6; i++) {
      const x = r() * 100, y = r() * 100, s = 1.5 + r() * 3.5
      out.push(`<path d="M${f(x)} ${f(y - s)}L${f(x + s * 0.3)} ${f(y - s * 0.3)}L${f(x + s)} ${f(y)}L${f(x + s * 0.3)} ${f(y + s * 0.3)}L${f(x)} ${f(y + s)}L${f(x - s * 0.3)} ${f(y + s * 0.3)}L${f(x - s)} ${f(y)}L${f(x - s * 0.3)} ${f(y - s * 0.3)}Z" fill="${r() > 0.5 ? c2 : ACC}" opacity=".75"/>`)
    }
  } else {
    const g = 10 + pick(8)
    for (let i = -100; i < 200; i += g) {
      out.push(`<path d="M${i} 0L${i + 100} 100" stroke="${ACC}" stroke-width="1" opacity=".45"/>`)
      out.push(`<path d="M${i} 100L${i + 100} 0" stroke="${c3}" stroke-width="1" opacity=".45"/>`)
    }
  }
  out.push('</g>')

  // Frame border, sometimes doubled.
  out.push(clip.replace(/\/>$/, ` fill="none" stroke="${ACC}" stroke-width="2.5"/>`))
  if (r() > 0.5) out.push(clip.replace(/\/>$/, ` fill="none" stroke="${c2}" stroke-width="1" transform="translate(50 50) scale(.86) translate(-50 -50)"/>`))

  // Corner ornaments.
  if (corners === 1) for (const [x, y] of [[12, 12], [88, 12], [12, 88], [88, 88]]) out.push(`<circle cx="${x}" cy="${y}" r="3" fill="${c2}"/>`)
  if (corners === 2) for (const [x, y, a] of [[4, 4, 0], [96, 4, 90], [96, 96, 180], [4, 96, 270]]) out.push(`<path d="M${x} ${y}m0 18a18 18 0 0 1 18-18" transform="rotate(${a} ${x} ${y})" fill="none" stroke="${c3}" stroke-width="2"/>`)

  // The letter, with a dark halo so it reads on any pattern.
  const letter = initialLetter(text)
  const tilt = f(r() * 10 - 5)
  out.push(`<text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="62" transform="rotate(${tilt} 50 50)" fill="#fff" stroke="${ink}" stroke-width="5" paint-order="stroke">${letter}</text>`)

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${out.join('')}</svg>`
}
