/**
 * The Dhurandhar collector's edition: character cards, bonus trivia and the sketch-poster art.
 *
 * The portraits are original caricature sketches built from each character's signature look
 * (beard, shawl, cigar, beret, specs, pagdi), drawn as SVG with a rough ink filter. They are
 * not traced from posters or photos, and they don't attempt real likenesses.
 */

export type Rarity = 'Common' | 'Rare' | 'Epic' | 'Legendary'

export type Look = {
  skin: string
  bg: string
  hair: 'long' | 'slick' | 'grey' | 'bald' | 'curly' | 'pagdi' | 'beret' | 'cap' | 'police' | 'none'
  beard: 'full' | 'trim' | 'grey' | 'stubble' | 'mous' | 'none'
  eyes?: 'specs' | 'aviators' | 'round' | 'plain'
  brow?: 'raise' | 'frown' | 'calm'
  prop?: 'cigar' | 'shawl' | 'file' | 'clap' | 'mic' | 'note'
  smile?: boolean
}

export type Character = {
  id: string
  name: string
  actor: string
  role: string
  rarity: Rarity
  facts: string[]
  look: Look
}

export const CHARACTERS: Character[] = [
  {
    id: 'hamza', name: 'Hamza Ali Mazari', actor: 'Ranveer Singh', role: 'The undercover man', rarity: 'Legendary',
    facts: [
      'Starts out as Jaskirat Singh Rangi, a 20-year-old in a Punjab jail, before he is recruited and becomes Hamza.',
      'Ranveer Singh recreated "Assalamualaikum, Lyari!" at the NMACC gala and danced to FA9LA at the Dhurandhar 2 screening.',
    ],
    look: { skin: '#e7b48c', bg: '#e8590c', hair: 'long', beard: 'full', eyes: 'plain', brow: 'frown' },
  },
  {
    id: 'rehman', name: 'Rehman Dakait', actor: 'Akshaye Khanna', role: 'The king of Lyari', rarity: 'Legendary',
    facts: [
      'The viral FA9LA entry step was improvised by Akshaye Khanna himself, as Danish Pandor revealed.',
      'Delhi and Mumbai Police turned his dance into awareness campaigns, and fans revived his "Yeh Oscar type aise hi hote hai, sir" line from Tees Maar Khan.',
    ],
    look: { skin: '#eebf99', bg: '#0f766e', hair: 'slick', beard: 'trim', eyes: 'plain', brow: 'raise', prop: 'shawl' },
  },
  {
    id: 'sanyal', name: 'Ajay Sanyal', actor: 'R. Madhavan', role: 'The spymaster', rarity: 'Epic',
    facts: [
      'The intelligence man who recruits a young prisoner from Punjab for the mission.',
      'Madhavan also wrote, directed and starred in Rocketry: The Nambi Effect (2022).',
    ],
    look: { skin: '#e9bd96', bg: '#1d4ed8', hair: 'grey', beard: 'grey', eyes: 'specs', brow: 'calm', prop: 'file' },
  },
  {
    id: 'aslam', name: 'SP Chaudhary Aslam', actor: 'Sanjay Dutt', role: 'The Karachi cop', rarity: 'Epic',
    facts: [
      'A Karachi police SP with a cigar and zero patience, played by Sanjay Dutt.',
      'Sanjay Dutt also played the villain Adheera in KGF: Chapter 2 (2022).',
    ],
    look: { skin: '#d9a47c', bg: '#b91c1c', hair: 'police', beard: 'mous', eyes: 'aviators', brow: 'frown', prop: 'cigar' },
  },
  {
    id: 'iqbal', name: 'Major Iqbal', actor: 'Arjun Rampal', role: 'The cold glare', rarity: 'Rare',
    facts: [
      'Arjun Rampal plays Major Iqbal, the man you never want across the table.',
      'Rampal won the National Film Award for Best Supporting Actor for Rock On!! (2008).',
    ],
    look: { skin: '#e3b28d', bg: '#3f6212', hair: 'beret', beard: 'trim', eyes: 'plain', brow: 'frown' },
  },
  {
    id: 'uzair', name: 'Uzair Baloch', actor: 'Danish Pandor', role: 'Rehman\'s right hand', rarity: 'Rare',
    facts: [
      'Danish Pandor is the one who told the world Akshaye Khanna improvised the FA9LA step.',
      'One of the faces of the film\'s Lyari gang world, always a step behind Rehman.',
    ],
    look: { skin: '#d8a27a', bg: '#7c3aed', hair: 'curly', beard: 'stubble', eyes: 'plain', brow: 'calm' },
  },
  {
    id: 'jamali', name: 'Jameel Jamali', actor: 'Rakesh Bedi', role: 'The scene stealer', rarity: 'Rare',
    facts: [
      '"Bachcha hai tu mera" became a full brand trend, with India Post and BSNL posting it too.',
      'TV fans know Rakesh Bedi from Yeh Jo Hai Zindagi and Shrimaan Shrimati.',
    ],
    look: { skin: '#ebc19d', bg: '#c2410c', hair: 'bald', beard: 'none', eyes: 'round', brow: 'calm', smile: true },
  },
  {
    id: 'pinda', name: 'Pinda', actor: 'Udaybir Sandhu', role: 'The one who asks about home', rarity: 'Rare',
    facts: [
      'His "Ghar ki yaad nahi aayi tujhe, Jassi?" from Dhurandhar: The Revenge reached the Mumbai Indians dressing room at IPL 2026.',
      'Udaybir Sandhu said he had not anticipated the response the line got.',
    ],
    look: { skin: '#e2ad85', bg: '#ca8a04', hair: 'pagdi', beard: 'full', eyes: 'plain', brow: 'calm' },
  },
  {
    id: 'aalam', name: 'Mohammad Aalam', actor: 'Gaurav Gera', role: 'The comic relief', rarity: 'Common',
    facts: [
      'Gaurav Gera plays Mohammad Aalam.',
      'He is internet-famous for his Chutki and chemist-shop sketches, and played Nandu in Jassi Jaissi Koi Nahin.',
    ],
    look: { skin: '#eec39f', bg: '#db2777', hair: 'cap', beard: 'mous', eyes: 'plain', brow: 'raise', smile: true },
  },
  {
    id: 'flipperachi', name: 'FA9LA', actor: 'Flipperachi', role: 'The track that broke the internet', rarity: 'Epic',
    facts: [
      'FA9LA is by Bahraini rapper Flipperachi, and it plays over Rehman Dakait\'s entry.',
      'Fans called it the new "Jamal Kudu", the viral dance song from Animal.',
    ],
    look: { skin: '#d49b72', bg: '#0891b2', hair: 'none', beard: 'trim', eyes: 'aviators', brow: 'calm', prop: 'mic', smile: true },
  },
  {
    id: 'sachdev', name: 'Shashwat Sachdev', actor: 'Composer', role: 'The sound of Lyari', rarity: 'Common',
    facts: [
      'Composed the songs and score; the soundtrack has six songs with lyrics by Irshad Kamil.',
      'His second film with Aditya Dhar after Uri: The Surgical Strike (2019).',
    ],
    look: { skin: '#e8bb93', bg: '#4338ca', hair: 'curly', beard: 'stubble', eyes: 'specs', brow: 'calm', prop: 'note' },
  },
  {
    id: 'dhar', name: 'Aditya Dhar', actor: 'Writer-director', role: 'The man with the plan', rarity: 'Legendary',
    facts: [
      'Directed Uri: The Surgical Strike (2019) before Dhurandhar.',
      'Both Dhurandhar films were first planned as one and shot together; the second came out on 19 March 2026.',
    ],
    look: { skin: '#eabd95', bg: '#111827', hair: 'cap', beard: 'trim', eyes: 'plain', brow: 'calm', prop: 'clap' },
  },
]

export type Trivia = { q: string; options: string[]; answer: number }

export const TRIVIA: Trivia[] = [
  { q: 'Who improvised Rehman Dakait\'s viral FA9LA step?', options: ['Akshaye Khanna', 'Ranveer Singh', 'The choreographer', 'Bobby Deol'], answer: 0 },
  { q: 'FA9LA is by a rapper from which country?', options: ['Pakistan', 'Bahrain', 'UAE', 'Egypt'], answer: 1 },
  { q: 'Where were many of the Pakistan-set scenes recreated?', options: ['Dubai', 'Morocco', 'Thailand', 'Goa'], answer: 2 },
  { q: 'Who composed Dhurandhar\'s songs and score?', options: ['Pritam', 'A. R. Rahman', 'Amit Trivedi', 'Shashwat Sachdev'], answer: 3 },
  { q: 'Who wrote the soundtrack\'s lyrics?', options: ['Irshad Kamil', 'Gulzar', 'Javed Akhtar', 'Amitabh Bhattacharya'], answer: 0 },
  { q: 'Before he becomes Hamza, what is his name?', options: ['Ajay Sanyal', 'Jaskirat Singh Rangi', 'Uzair Baloch', 'Pinda'], answer: 1 },
  { q: 'Who plays the spymaster Ajay Sanyal?', options: ['Sanjay Dutt', 'Arjun Rampal', 'R. Madhavan', 'Akshaye Khanna'], answer: 2 },
  { q: 'Who plays SP Chaudhary Aslam?', options: ['Arjun Rampal', 'Rakesh Bedi', 'Gaurav Gera', 'Sanjay Dutt'], answer: 3 },
  { q: 'When did the first Dhurandhar release in theatres?', options: ['5 December 2025', '15 August 2025', '26 January 2026', '19 March 2026'], answer: 0 },
  { q: 'What is the sequel called?', options: ['Dhurandhar Returns', 'Dhurandhar: The Revenge', 'Dhurandhar Reloaded', 'Dhurandhar: Lyari'], answer: 1 },
  { q: 'Which film did Aditya Dhar direct before Dhurandhar?', options: ['Fighter', 'Kesari', 'Uri: The Surgical Strike', 'Pathaan'], answer: 2 },
  { q: 'Who plays Major Iqbal?', options: ['Danish Pandor', 'R. Madhavan', 'Udaybir Sandhu', 'Arjun Rampal'], answer: 3 },
  { q: 'Which character says "Bachcha hai tu mera"?', options: ['Jameel Jamali', 'Rehman Dakait', 'Major Iqbal', 'SP Aslam'], answer: 0 },
  { q: 'Who asks, "Ghar ki yaad nahi aayi tujhe, Jassi?"', options: ['Ajay Sanyal', 'Pinda', 'Uzair Baloch', 'Mohammad Aalam'], answer: 1 },
  { q: '"Yeh Oscar type aise hi hote hai, sir" comes from which Akshaye Khanna film?', options: ['Dil Chahta Hai', 'Hungama', 'Tees Maar Khan', 'Race'], answer: 2 },
  { q: 'Fans compared FA9LA to which viral song from Animal?', options: ['Arjan Vailly', 'Pehle Bhi Main', 'Satranga', 'Jamal Kudu'], answer: 3 },
  { q: 'Which police force used Rehman\'s dance in an anti-drug message?', options: ['Delhi Police', 'Kerala Police', 'Kolkata Police', 'Chennai Police'], answer: 0 },
  { q: 'Which two brands posted "Bachcha hai tu mera"?', options: ['Amul and Zomato', 'India Post and BSNL', 'Swiggy and Ola', 'Jio and Airtel'], answer: 1 },
  { q: 'Who revealed that the FA9LA step was improvised?', options: ['Ranveer Singh', 'Aditya Dhar', 'Danish Pandor', 'Sanjay Dutt'], answer: 2 },
  { q: 'Who plays the comic Mohammad Aalam?', options: ['Rakesh Bedi', 'Udaybir Sandhu', 'Danish Pandor', 'Gaurav Gera'], answer: 3 },
]

export const RARITY_COLOR: Record<Rarity, string> = { Common: '#64748b', Rare: '#0ea5e9', Epic: '#a855f7', Legendary: '#f59e0b' }

function hash(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}

/** The same card text always gets the same character on its poster. */
export const posterFor = (text: string): Character => CHARACTERS[hash(text) % CHARACTERS.length]

const INK = '#1b1410'

/** An original caricature sketch of a character, as an SVG string (viewBox 120 x 150). */
export function portraitSvg(c: Character, opts: { bare?: boolean } = {}): string {
  const L = c.look
  const f = `dhr-${c.id}`
  const s = `stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`
  const parts: string[] = []
  // Halftone sunburst behind the head, poster style.
  if (!opts.bare) {
    parts.push(`<rect width="120" height="150" fill="${L.bg}"/>`)
    let rays = ''
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2, b = a + Math.PI / 36
      rays += `M60 66 L${(60 + 120 * Math.cos(a)).toFixed(1)} ${(66 + 120 * Math.sin(a)).toFixed(1)} L${(60 + 120 * Math.cos(b)).toFixed(1)} ${(66 + 120 * Math.sin(b)).toFixed(1)}Z`
    }
    parts.push(`<path d="${rays}" fill="#fff" opacity=".13"/>`)
    parts.push(`<circle cx="60" cy="64" r="44" fill="#fff7e6" opacity=".9"/>`)
  }
  const g: string[] = []
  // Shoulders and kurta, or a shawl.
  if (L.prop === 'shawl') {
    g.push(`<path d="M8 150 C14 112 34 104 60 104 C86 104 106 112 112 150Z" fill="#3b2a20" ${s}/>`)
    g.push(`<path d="M22 150 C30 120 46 112 60 118 C74 112 90 120 98 150" fill="none" stroke="#e9c46a" stroke-width="2" stroke-dasharray="4 3"/>`)
    g.push(`<path d="M34 112 L60 132 L86 112" fill="none" ${s}/>`)
  } else if (L.hair === 'police') {
    g.push(`<path d="M10 150 C16 114 36 106 60 106 C84 106 104 114 110 150Z" fill="#5b6b3a" ${s}/>`)
    g.push(`<path d="M44 108 L60 126 L76 108" fill="#f5f0e1" ${s}/><circle cx="84" cy="128" r="4" fill="#facc15" ${s}/>`)
  } else if (L.hair === 'beret') {
    g.push(`<path d="M10 150 C16 114 36 106 60 106 C84 106 104 114 110 150Z" fill="#4d5d32" ${s}/>`)
    g.push(`<path d="M26 122 L44 122 M76 122 L94 122" ${s}/>`)
  } else {
    const kurta = L.eyes === 'specs' ? '#26324a' : '#f2e6cf'
    g.push(`<path d="M10 150 C16 114 36 106 60 106 C84 106 104 114 110 150Z" fill="${kurta}" ${s}/>`)
    g.push(`<path d="M50 108 L60 124 L70 108" fill="none" ${s}/>`)
  }
  // Neck and a big caricature head.
  g.push(`<path d="M50 96 L50 110 Q60 116 70 110 L70 96Z" fill="${L.skin}" ${s}/>`)
  g.push(`<ellipse cx="34" cy="66" rx="6" ry="9" fill="${L.skin}" ${s}/><ellipse cx="86" cy="66" rx="6" ry="9" fill="${L.skin}" ${s}/>`)
  g.push(`<path d="M34 52 C34 28 86 28 86 52 L86 74 C86 98 72 106 60 106 C48 106 34 98 34 74Z" fill="${L.skin}" ${s}/>`)
  // Hair and headgear.
  const hairInk = L.hair === 'grey' ? '#9ca3af' : '#20150f'
  switch (L.hair) {
    case 'long':
      g.push(`<path d="M30 70 C22 34 40 18 60 18 C82 18 98 34 90 70 L94 100 C88 92 86 78 86 58 C78 46 70 42 60 42 C48 42 40 48 34 58 C34 78 32 92 26 100Z" fill="${hairInk}" ${s}/>`)
      break
    case 'slick':
      g.push(`<path d="M33 54 C30 26 50 20 62 20 C80 20 92 30 87 54 C80 40 68 34 50 38 C42 40 37 46 33 54Z" fill="${hairInk}" ${s}/>`)
      g.push(`<path d="M44 30 C56 26 70 26 80 34" fill="none" stroke="#5b4636" stroke-width="1.5"/>`)
      break
    case 'grey':
      g.push(`<path d="M33 56 C30 28 48 22 60 22 C76 22 92 30 87 56 C82 44 74 38 60 38 C48 38 38 44 33 56Z" fill="${hairInk}" ${s}/>`)
      break
    case 'bald':
      g.push(`<path d="M34 60 C32 52 33 46 36 44 M86 60 C88 52 87 46 84 44" stroke="#6b7280" stroke-width="5" stroke-linecap="round" fill="none"/>`)
      g.push(`<path d="M48 30 Q56 27 64 30" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`)
      break
    case 'curly': {
      let c2 = ''
      for (let i = 0; i < 9; i++) c2 += `<circle cx="${36 + i * 6}" cy="${34 - Math.sin(i / 8 * Math.PI) * 10}" r="7" fill="${hairInk}" ${s}/>`
      g.push(c2)
      break
    }
    case 'pagdi':
      g.push(`<path d="M30 54 C26 26 46 12 60 12 C76 12 96 26 90 54 C80 44 70 40 60 40 C50 40 40 44 30 54Z" fill="#f59e0b" ${s}/>`)
      g.push(`<path d="M34 46 C48 28 70 26 86 44 M38 36 C52 22 70 22 82 32" fill="none" stroke="#b45309" stroke-width="2"/>`)
      break
    case 'beret':
      g.push(`<path d="M30 46 C30 26 76 18 92 34 C94 40 90 44 84 44 L36 48Z" fill="#7f1d1d" ${s}/><circle cx="44" cy="40" r="3" fill="#facc15"/>`)
      break
    case 'cap':
      g.push(`<path d="M33 48 C33 24 87 24 87 48Z" fill="${c.id === 'dhar' ? '#111827' : '#f8fafc'}" ${s}/><path d="M80 46 L104 50 L86 54" fill="${c.id === 'dhar' ? '#111827' : '#f8fafc'}" ${s}/>`)
      break
    case 'police':
      g.push(`<path d="M30 46 C32 24 88 24 90 46Z" fill="#334155" ${s}/><path d="M28 46 L92 46 L88 54 L32 54Z" fill="#1e293b" ${s}/><circle cx="60" cy="38" r="5" fill="#facc15" ${s}/>`)
      break
  }
  // Brows and eyes.
  const browY = L.brow === 'raise' ? [56, 50] : L.brow === 'frown' ? [55, 55] : [55, 54]
  const browL = L.brow === 'frown' ? `M42 54 L54 58` : `M42 ${browY[0]} Q48 ${browY[0] - 3} 54 ${browY[0]}`
  const browR = L.brow === 'frown' ? `M66 58 L78 54` : L.brow === 'raise' ? `M66 52 Q72 ${browY[1] - 6} 78 ${browY[1]}` : `M66 ${browY[1]} Q72 ${browY[1] - 3} 78 ${browY[1]}`
  g.push(`<path d="${browL} ${browR}" fill="none" stroke="${L.hair === 'grey' ? '#6b7280' : INK}" stroke-width="3.4" stroke-linecap="round"/>`)
  if (L.eyes === 'aviators') {
    g.push(`<path d="M38 60 L58 60 L56 72 Q48 76 40 70Z M62 60 L82 60 L80 70 Q72 76 64 72Z" fill="#1f2937" ${s}/><path d="M58 62 L62 62" ${s}/>`)
    g.push(`<path d="M42 63 L48 63" stroke="#94a3b8" stroke-width="1.5"/>`)
  } else {
    g.push(`<circle cx="48" cy="64" r="2.6" fill="${INK}"/><circle cx="72" cy="64" r="2.6" fill="${INK}"/>`)
    if (L.brow === 'frown') g.push(`<path d="M43 61 L53 62 M67 62 L77 61" stroke="${INK}" stroke-width="1.5"/>`)
    if (L.eyes === 'specs') g.push(`<rect x="39" y="57" width="18" height="13" rx="3" fill="none" ${s}/><rect x="63" y="57" width="18" height="13" rx="3" fill="none" ${s}/><path d="M57 62 L63 62" ${s}/>`)
    if (L.eyes === 'round') g.push(`<circle cx="48" cy="64" r="8" fill="none" ${s}/><circle cx="72" cy="64" r="8" fill="none" ${s}/><path d="M56 64 L64 64" ${s}/>`)
  }
  // Nose: a big caricature nose.
  g.push(`<path d="M60 64 C58 72 54 78 56 82 C58 85 64 85 66 82" fill="none" ${s}/>`)
  // Beard and moustache.
  const beardInk = L.beard === 'grey' ? '#d1d5db' : '#20150f'
  if (L.beard === 'full' || L.beard === 'grey')
    g.push(`<path d="M34 72 C36 98 48 112 60 112 C72 112 84 98 86 72 C80 84 72 88 60 88 C48 88 40 84 34 72Z" fill="${beardInk}" ${s}/>`)
  if (L.beard === 'trim')
    g.push(`<path d="M38 80 C42 98 52 106 60 106 C68 106 78 98 82 80 C76 90 70 92 60 92 C50 92 44 90 38 80Z" fill="#20150f" ${s}/>`)
  if (L.beard === 'stubble') {
    let dots = ''
    for (let i = 0; i < 26; i++) { const a = Math.PI * (0.15 + 0.7 * (i / 25)); dots += `<circle cx="${(60 - 24 * Math.cos(a)).toFixed(1)}" cy="${(84 + 16 * Math.sin(a)).toFixed(1)}" r="1" fill="${INK}"/>` }
    g.push(dots)
  }
  if (L.beard !== 'none' && L.beard !== 'stubble')
    g.push(`<path d="M46 88 C52 84 58 86 60 88 C62 86 68 84 74 88" fill="none" stroke="${beardInk === '#d1d5db' ? '#9ca3af' : '#20150f'}" stroke-width="4" stroke-linecap="round"/>`)
  // Mouth.
  g.push(L.smile ? `<path d="M50 93 Q60 101 70 93" fill="#7f1d1d" ${s}/>` : `<path d="M53 95 Q60 93 67 95" fill="none" ${s}/>`)
  // Props.
  if (L.prop === 'cigar') g.push(`<path d="M66 94 L92 98 L92 102 L66 98Z" fill="#92400e" ${s}/><circle cx="93" cy="100" r="2" fill="#f97316"/><path d="M96 96 C100 88 94 84 100 76" fill="none" stroke="#e5e7eb" stroke-width="2" opacity=".9"/>`)
  if (L.prop === 'file') g.push(`<rect x="70" y="118" width="34" height="26" rx="2" fill="#fde68a" ${s} transform="rotate(-8 87 131)"/><text x="73" y="134" font-size="7" font-weight="800" fill="#b91c1c" transform="rotate(-8 87 131)" font-family="Arial">TOP SECRET</text>`)
  if (L.prop === 'clap') g.push(`<rect x="72" y="120" width="34" height="22" fill="#111" ${s}/><path d="M72 120 L106 114 L106 120Z" fill="#fff" ${s}/><path d="M80 118 L84 114 M90 117 L94 113 M100 116 L104 112" stroke="#111" stroke-width="2"/>`)
  if (L.prop === 'mic') g.push(`<path d="M86 104 L98 132" ${s}/><circle cx="84" cy="100" r="7" fill="#9ca3af" ${s}/>`)
  if (L.prop === 'note') g.push(`<path d="M88 138 L88 116 L104 112 L104 132" fill="none" ${s}/><circle cx="85" cy="138" r="4" fill="${INK}"/><circle cx="101" cy="133" r="4" fill="${INK}"/>`)
  const filter = `<filter id="${f}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${hash(c.id) % 97}"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter>`
  return `<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sketch of ${c.name}"><defs>${filter}</defs>${parts.join('')}<g filter="url(#${f})">${g.join('')}</g></svg>`
}

/** Album storage: the ids you have collected, in order. */
export const ALBUM_KEY = 'am-dh-album'
export function loadAlbum(): string[] {
  try { const a = JSON.parse(localStorage.getItem(ALBUM_KEY) || '[]'); return Array.isArray(a) ? a.filter((x) => CHARACTERS.some((c) => c.id === x)) : [] } catch { return [] }
}
export function saveAlbum(ids: string[]) { try { localStorage.setItem(ALBUM_KEY, JSON.stringify(ids)) } catch { /* private mode */ } }

/** Pick a character you don't have yet, rarer ones less often. Returns null when the album is full. */
export function nextUnlock(have: string[], rnd: () => number = Math.random): Character | null {
  const left = CHARACTERS.filter((c) => !have.includes(c.id))
  if (!left.length) return null
  const w = (c: Character) => ({ Common: 6, Rare: 4, Epic: 2.5, Legendary: 1.5 })[c.rarity]
  let t = rnd() * left.reduce((a, c) => a + w(c), 0)
  for (const c of left) { t -= w(c); if (t <= 0) return c }
  return left[left.length - 1]
}
