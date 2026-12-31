import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { fit, type Deck, type DeckInfo } from '../cards/engine'
import { STORIES, parse, blanksIn, type Story } from '../twist/stories'
import { HAND, Pile, owners, pickStory } from '../twist/logic'
import '../twist/twist.css'

const store = {
  get: (k: string) => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* private mode */ } },
}
const bare = (s: string) => s.replace(/\.$/, '')
// A quoted catchphrase loses its inner full stop, and loses its quotes when the story already opens one.
function answer(a: string, before: string): string {
  if (!a.startsWith('"')) return fit(bare(a), before)
  const inner = a.replace(/^"|"$/g, '').replace(/[.,]$/, '')
  return /"$/.test(before) ? inner : `"${inner}"`
}

type Phase = 'setup' | 'pass' | 'pick' | 'reveal' | 'vote' | 'done'
type Round = { story: Story; hints: string[]; owner: number[]; answers: (string | null)[] }

function Picker({ value, onChange, played }: { value: string; onChange: (v: string) => void; played: string[] }) {
  return (
    <label className="tw-pick">
      <span>Story</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Surprise me ({STORIES.length - Math.min(played.length, STORIES.length)} not played yet)</option>
        {STORIES.map((x) => <option key={x.id} value={x.id}>{x.title}{played.includes(x.id) ? ' (played)' : ''}</option>)}
      </select>
    </label>
  )
}

export default function Twist() {
  const [adult, setAdult] = useState(() => store.get('am-18') === 'yes')
  const [decks, setDecks] = useState<DeckInfo[]>([])
  const [deckIds, setDeckIds] = useState<string[]>([])
  const [names, setNames] = useState<string[]>(() => JSON.parse(store.get('tw-names') || '["", "", ""]'))
  const [players, setPlayers] = useState<string[]>([])
  const [points, setPoints] = useState<number[]>([])
  const [pile, setPile] = useState<Pile | null>(null)
  const [hands, setHands] = useState<string[][]>([])
  const [round, setRound] = useState<Round | null>(null)
  const [played, setPlayed] = useState<string[]>(() => JSON.parse(store.get('tw-played') || '[]'))
  const [choice, setChoice] = useState('')
  const [turn, setTurn] = useState(0)
  const [swapped, setSwapped] = useState(false)
  const [shown, setShown] = useState(0)
  const [best, setBest] = useState<number | null>(null)
  const [phase, setPhase] = useState<Phase>('setup')
  const [err, setErr] = useState('')

  useEffect(() => { document.title = 'Plot Twist: write a story blind' }, [])
  useEffect(() => {
    fetch('./cards/decks.json').then((r) => r.json()).then((all: DeckInfo[]) => {
      const vis = all.filter((d) => !d.hidden).sort((a, b) => a.order - b.order)
      setDecks(vis); setDeckIds(vis.slice(0, 2).map((d) => d.id))
    }).catch(() => setErr('Could not load the decks.'))
  }, [])

  const mine = useMemo(() => (round ? round.owner.flatMap((o, i) => (o === turn ? [i] : [])) : []), [round, turn])
  const todo = round ? mine.find((i) => round.answers[i] === null) : undefined

  const newRound = (p: Pile, n: number, hs: string[][], seen: string[]) => {
    const story = STORIES.find((x) => x.id === choice) || pickStory(seen)
    setChoice('')
    // Once every story has been told, start the cycle again.
    if (seen.length >= STORIES.length) seen = []
    const hints = blanksIn(story)
    setRound({ story, hints, owner: owners(hints.length, n), answers: hints.map(() => null) })
    const nowSeen = [...seen.filter((x) => x !== story.id), story.id]
    setPlayed(nowSeen); store.set('tw-played', JSON.stringify(nowSeen))
    const inHand = new Set(hs.flat())
    setHands(hs.map((h) => [...h, ...p.draw(HAND - h.length, inHand)]))
    setTurn(0); setShown(0); setBest(null); setSwapped(false); setPhase('pass')
  }

  const start = async () => {
    const ps = names.map((n) => n.trim()).filter(Boolean)
    store.set('tw-names', JSON.stringify(names))
    try {
      const ds: Deck[] = await Promise.all(deckIds.map((id) => fetch(`./cards/${id}.json`).then((r) => r.json())))
      const p = new Pile([...new Set(ds.flatMap((d) => d.white))])
      setPile(p); setPlayers(ps); setPoints(ps.map(() => 0))
      const hs: string[][] = []
      const used = new Set<string>()
      for (let i = 0; i < ps.length; i++) { const h = p.draw(HAND, used); h.forEach((c) => used.add(c)); hs.push(h) }
      newRound(p, ps.length, hs, played)
    } catch { setErr('Could not load the cards.') }
  }

  const play = (card: string) => {
    if (!round || todo === undefined || !pile) return
    const answers = round.answers.slice(); answers[todo] = card
    setRound({ ...round, answers })
    const hs = hands.map((h) => h.slice())
    hs[turn] = hs[turn].filter((c) => c !== card)
    hs[turn].push(...pile.draw(1, new Set(hs.flat())))
    setHands(hs)
    if (!mine.some((i) => i !== todo && answers[i] === null)) {
      if (turn + 1 < players.length) { setTurn(turn + 1); setSwapped(false); setPhase('pass') }
      else setPhase('reveal')
    }
  }
  const swap = () => {
    if (!pile || swapped) return
    const hs = hands.map((h) => h.slice())
    hs[turn] = pile.draw(HAND, new Set(hs.flat()))
    setHands(hs); setSwapped(true)
  }
  const vote = (i: number) => {
    if (!round) return
    setBest(i); const pts = points.slice(); pts[round.owner[i]]++; setPoints(pts); setPhase('done')
  }

  if (!adult) {
    return (
      <div className="tw">
        <div className="tw-gate" role="dialog" aria-modal="true" aria-labelledby="tw-gate-title">
          <p className="tw-kicker">18+ only</p>
          <h1 id="tw-gate-title">Plot Twist uses the 18+ cards</h1>
          <p>Filthy answers, horrible stories, gaalis. Grown-ups only.</p>
          <div className="tw-row">
            <button className="tw-btn hot" onClick={() => { store.set('am-18', 'yes'); setAdult(true) }}>I am 18 or older</button>
            <Link className="tw-btn" to="/">Back to the cards</Link>
          </div>
        </div>
      </div>
    )
  }

  // Story lines with the answers dropped in. Blank index runs across the whole story.
  let k = -1
  const lines = round ? round.story.lines.map((line) => {
    let before = ''
    return parse(line).map((part) => {
      if ('text' in part) { before += part.text; return { text: part.text, blank: -1 } }
      k++
      const a = round.answers[k]
      const text = a ? answer(a, before) : '____'
      before += text
      return { text, blank: k }
    })
  }) : []

  return (
    <div className="tw">
      <header className="tw-top">
        <Link to="/" className="tw-back">← Against Morality</Link>
        <span className="tw-logo">Plot <b>Twist</b></span>
      </header>
      <main className="tw-main">
        {err && <p className="tw-err">{err}</p>}

        {phase === 'setup' && (
          <>
            <section className="tw-hero">
              <p className="tw-kicker">The blind storytelling party game</p>
              <h1>Write a story.<br />Without reading it.</h1>
              <p className="tw-lede">Everyone secretly answers their own little prompts with their filthiest cards, never seeing the story they're writing. Then you read the whole horrible tale out loud together, and vote for the line that broke the room.</p>
            </section>
            <section className="tw-card">
              <h2>Who's playing?</h2>
              <div className="tw-names">
                {names.map((n, i) => (
                  <div key={i} className="tw-name">
                    <input aria-label={`Player ${i + 1}`} placeholder={`Player ${i + 1}`} value={n} maxLength={16}
                      onChange={(e) => setNames(names.map((x, j) => (j === i ? e.target.value : x)))} />
                    {names.length > 2 && <button aria-label={`Remove player ${i + 1}`} onClick={() => setNames(names.filter((_, j) => j !== i))}>×</button>}
                  </div>
                ))}
              </div>
              {names.length < 8 && <button className="tw-btn ghost" onClick={() => setNames([...names, ''])}>+ Add player</button>}
              <h2>Answer cards from</h2>
              <div className="tw-decks">
                {decks.map((d) => {
                  const on = deckIds.includes(d.id)
                  return (
                    <button key={d.id} className={'tw-deck' + (on ? ' on' : '')} aria-pressed={on} style={{ ['--acc' as string]: d.accent }}
                      onClick={() => setDeckIds(on ? (deckIds.length > 1 ? deckIds.filter((x) => x !== d.id) : deckIds) : [...deckIds, d.id])}>
                      <b>{d.name}</b><small>{d.white} answers</small>
                    </button>
                  )
                })}
              </div>
              <h2>Pick a story</h2>
              <Picker value={choice} onChange={setChoice} played={played} />
              <button className="tw-btn hot big" disabled={names.filter((n) => n.trim()).length < 2 || !deckIds.length} onClick={start}>Start a story</button>
              {names.filter((n) => n.trim()).length < 2 && <p className="tw-hint">Add at least two names.</p>}
            </section>
            <section className="tw-card">
              <h2>How to play</h2>
              <ol className="tw-rules">
                <li><b>Pass the phone.</b> Each player gets a few secret prompts, like "a terrible gift". Nobody sees the story.</li>
                <li><b>Answer blind.</b> Pick a card from your hand for each prompt. Hate your hand? Swap it once per turn.</li>
                <li><b>Read it out.</b> When everyone's done, reveal the story line by line and read it aloud, together.</li>
                <li><b>Vote.</b> Tap the line that got the biggest laugh. Its writer scores. Play another story.</li>
              </ol>
            </section>
          </>
        )}

        {round && phase === 'pass' && (
          <section className="tw-stage">
            <p className="tw-kicker">{round.story.title} · player {turn + 1} of {players.length}</p>
            <h1>Pass the phone to<br /><span className="tw-who">{players[turn]}</span></h1>
            <p className="tw-lede">No peeking, everyone else.</p>
            <button className="tw-btn hot big" onClick={() => setPhase('pick')}>I'm {players[turn]}</button>
          </section>
        )}

        {round && phase === 'pick' && todo !== undefined && (
          <section className="tw-stage">
            <p className="tw-kicker">{players[turn]} · prompt {mine.indexOf(todo) + 1} of {mine.length}</p>
            <div className="tw-prompt"><small>Play a card for</small>{round.hints[todo]}</div>
            <div className="tw-hand">
              {hands[turn].map((c) => <button key={c} className="tw-white" onClick={() => play(c)}>{c}</button>)}
            </div>
            <button className="tw-btn ghost" disabled={swapped} onClick={swap}>{swapped ? 'Hand swapped' : 'Swap my whole hand (once)'}</button>
          </section>
        )}

        {round && (phase === 'reveal' || phase === 'vote' || phase === 'done') && (
          <section className="tw-story">
            <p className="tw-kicker">{phase === 'vote' ? 'Tap the line that won the room' : 'Read it out loud, together'}</p>
            <h1>{round.story.title}</h1>
            {lines.slice(0, phase === 'reveal' ? shown + 1 : lines.length).map((parts, li) => (
              <p key={li} className="tw-line">
                {parts.map((p, pi) => p.blank < 0 ? <span key={pi}>{p.text}</span> : (
                  <button key={pi} className={'tw-fill' + (best === p.blank ? ' best' : '')} disabled={phase !== 'vote'} onClick={() => vote(p.blank)}>
                    {p.text}<sup>{players[round.owner[p.blank]]}</sup>
                  </button>
                ))}
              </p>
            ))}
            <div className="tw-row">
              {phase === 'reveal' && (shown + 1 < lines.length
                ? <button className="tw-btn hot big" onClick={() => setShown(shown + 1)}>Next line</button>
                : <button className="tw-btn hot big" onClick={() => setPhase('vote')}>Vote for the best line</button>)}
              {phase === 'done' && best !== null && (
                <>
                  <p className="tw-win"><b>{players[round.owner[best]]}</b> wrote the best line!</p>
                  <Picker value={choice} onChange={setChoice} played={played} />
                  <button className="tw-btn hot big" onClick={() => pile && newRound(pile, players.length, hands, played)}>Next story</button>
                  <button className="tw-btn" onClick={() => setPhase('setup')}>Change players</button>
                </>
              )}
            </div>
            <div className="tw-scores">
              {players.map((p, i) => <span key={i} className="tw-score">{p} <b>{points[i]}</b></span>)}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
