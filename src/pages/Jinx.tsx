import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PACKS, deal, pairs, pool, shoutCount, tileCount, winners, type PackId } from '../jinx/logic'
import '../jinx/jinx.css'

const store = {
  get: (k: string) => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* private mode */ } },
}

let ctx: AudioContext | null = null
function beep(freq: number, len = 0.12) {
  try {
    ctx ??= new AudioContext()
    void ctx.resume()
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain()
    o.type = 'square'; o.frequency.value = freq
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + len)
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len + 0.02)
  } catch { /* no audio */ }
}

type Phase = 'setup' | 'ready' | 'count' | 'judge' | 'over'
const TARGETS = [3, 5, 7]
const CHEERS = ['JINX! Filthy minds think alike.', 'Same mouth, two bodies.', 'Disgustingly in sync.', 'Get a room, you two.', 'Telepathic perverts.']
const BOOS = ['Not even close, losers.', 'Zero chemistry.', 'Your mouths are not compatible.', 'Divorce on the spot.', 'Awkward. Try again.']
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)]

export default function Jinx() {
  const [adult, setAdult] = useState(() => store.get('am-18') === 'yes')
  const [names, setNames] = useState<string[]>(() => JSON.parse(store.get('jx-names') || '["", "", ""]'))
  const [packs, setPacks] = useState<PackId[]>(['filth', 'desi', 'silly'])
  const [target, setTarget] = useState(5)
  const [phase, setPhase] = useState<Phase>('setup')
  const [players, setPlayers] = useState<string[]>([])
  const [scores, setScores] = useState<number[]>([])
  const [order, setOrder] = useState<[number, number][]>([])
  const [round, setRound] = useState(0)
  const [tiles, setTiles] = useState<string[]>([])
  const [count, setCount] = useState(3)
  const [verdict, setVerdict] = useState('')
  const timers = useRef<number[]>([])

  useEffect(() => { document.title = 'Dirty Jinx: shout it at the same time' }, [])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const words = useMemo(() => pool(packs), [packs])
  const pairCount = order.length || 1
  const pair = order[round % pairCount]
  const shout = shoutCount(round, pairCount)
  const champs = winners(scores, target)

  const start = () => {
    const ps = names.map((n) => n.trim()).filter(Boolean)
    store.set('jx-names', JSON.stringify(names))
    setPlayers(ps); setScores(ps.map(() => 0)); setOrder(pairs(ps.length)); setRound(0)
    setTiles(deal(words, tileCount(2))); setVerdict(''); setPhase('ready')
  }
  const go = () => {
    setPhase('count'); setCount(3); beep(440)
    timers.current = [
      window.setTimeout(() => { setCount(2); beep(440) }, 800),
      window.setTimeout(() => { setCount(1); beep(440) }, 1600),
      window.setTimeout(() => { setCount(0); beep(880, 0.35); setPhase('judge') }, 2400),
    ]
  }
  const judge = (hit: boolean) => {
    const s = scores.slice()
    if (hit && pair) { s[pair[0]]++; s[pair[1]]++ }
    setScores(s); setVerdict(hit ? pick(CHEERS) : pick(BOOS))
    if (winners(s, target).length) { setPhase('over'); return }
    const next = round + 1
    setRound(next)
    // A new lap of pairs means a fresh order, so the matchups keep changing.
    if (next % pairCount === 0) setOrder(pairs(players.length))
    setTiles(deal(words, tileCount(shoutCount(next, pairCount))))
    setPhase('ready')
  }
  const reshuffle = () => setTiles(deal(words, tileCount(shout)))

  if (!adult) {
    return (
      <div className="jx">
        <div className="jx-gate" role="dialog" aria-modal="true" aria-labelledby="jx-gate-title">
          <p className="jx-kicker">18+ only</p>
          <h1 id="jx-gate-title">Dirty Jinx is very rude</h1>
          <p>Lots of shouting, lots of filthy words, some Hinglish gaalis. Grown-ups only.</p>
          <div className="jx-row">
            <button className="jx-btn hot" onClick={() => { store.set('am-18', 'yes'); setAdult(true) }}>I am 18 or older</button>
            <Link className="jx-btn" to="/">Back to the cards</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="jx">
      <header className="jx-top">
        <Link to="/" className="jx-back">← Against Morality</Link>
        <span className="jx-logo">Dirty <b>Jinx</b></span>
      </header>

      {phase === 'setup' && (
        <main className="jx-main">
          <section className="jx-hero">
            <p className="jx-kicker">The shouting party game</p>
            <h1>Lock eyes.<br />Shout filth.<br />Say it together.</h1>
            <p className="jx-lede">Two players stare into each other's eyes. On three, both shout the same dirty words, in the same order, at the same time. Will it be <i>Moist Badger</i> or <i>Badger Moist</i>? Learn it in five seconds; lose your voice in five minutes.</p>
          </section>

          <section className="jx-card">
            <h2>Who's playing?</h2>
            <div className="jx-names">
              {names.map((n, i) => (
                <div key={i} className="jx-name">
                  <input aria-label={`Player ${i + 1}`} placeholder={`Player ${i + 1}`} value={n} maxLength={16}
                    onChange={(e) => setNames(names.map((x, j) => (j === i ? e.target.value : x)))} />
                  {names.length > 2 && <button aria-label={`Remove player ${i + 1}`} onClick={() => setNames(names.filter((_, j) => j !== i))}>×</button>}
                </div>
              ))}
            </div>
            {names.length < 10 && <button className="jx-btn ghost" onClick={() => setNames([...names, ''])}>+ Add player</button>}

            <h2>Word packs</h2>
            <div className="jx-packs">
              {PACKS.map((p) => {
                const on = packs.includes(p.id)
                return (
                  <button key={p.id} className={'jx-pack' + (on ? ' on' : '')} aria-pressed={on}
                    onClick={() => setPacks(on ? (packs.length > 1 ? packs.filter((x) => x !== p.id) : packs) : [...packs, p.id])}>
                    <b>{p.name}</b><small>{p.blurb}</small>
                  </button>
                )
              })}
            </div>

            <h2>First to</h2>
            <div className="jx-row">
              {TARGETS.map((t) => <button key={t} className={'jx-chip' + (t === target ? ' on' : '')} aria-pressed={t === target} onClick={() => setTarget(t)}>{t} jinxes</button>)}
            </div>

            <button className="jx-btn hot big" disabled={names.filter((n) => n.trim()).length < 2} onClick={start}>Start shouting</button>
            {names.filter((n) => n.trim()).length < 2 && <p className="jx-hint">Add at least two names.</p>}
          </section>

          <section className="jx-card">
            <h2>How to play</h2>
            <ol className="jx-rules">
              <li><b>Face off.</b> The app picks two players. They stand face to face and lock eyes. No talking, no signals.</li>
              <li><b>Read the table.</b> Both look at the words on screen, then back at each other.</li>
              <li><b>Shout.</b> Hit Go. On the beep, both shout two words from the table, in an order, at the same time.</li>
              <li><b>Jinx?</b> Same words, same order: both score. Anything else: nothing. Everyone else judges loudly.</li>
              <li><b>Escalate.</b> Once everyone has faced everyone, it's three words, then four. First to the target wins.</li>
            </ol>
          </section>
        </main>
      )}

      {phase !== 'setup' && pair && (
        <main className="jx-main">
          <div className="jx-scores">
            {players.map((p, i) => (
              <span key={i} className={'jx-score' + (pair.includes(i) && phase !== 'over' ? ' up' : '') + (champs.includes(i) ? ' champ' : '')}>{p} <b>{scores[i]}</b></span>
            ))}
          </div>

          {phase === 'over' ? (
            <section className="jx-stage over">
              <p className="jx-kicker">{verdict}</p>
              <h1>{champs.map((i) => players[i]).join(' & ')} win{champs.length === 1 ? 's' : ''}!</h1>
              <p className="jx-lede">The filthiest mind{champs.length === 1 ? '' : 's'} in the room. Everyone else, drink some water.</p>
              <div className="jx-row">
                <button className="jx-btn hot big" onClick={start}>Rematch</button>
                <button className="jx-btn" onClick={() => setPhase('setup')}>Change players</button>
              </div>
            </section>
          ) : (
            <section className="jx-stage">
              <p className="jx-kicker">Round {round + 1} · shout {shout} words</p>
              <h1 className="jx-vs"><span>{players[pair[0]]}</span> <i>vs</i> <span>{players[pair[1]]}</span></h1>
              {verdict && phase === 'ready' && <p className="jx-verdict">{verdict}</p>}

              <div className={'jx-tiles' + (phase === 'count' ? ' count' : '')}>
                {tiles.map((w) => <span key={w} className="jx-tile">{w}</span>)}
              </div>

              {phase === 'ready' && (
                <div className="jx-row">
                  <button className="jx-btn hot big" onClick={go}>Lock eyes and go</button>
                  <button className="jx-btn ghost" onClick={reshuffle}>New words</button>
                </div>
              )}
              {phase === 'count' && <div className="jx-count" aria-live="assertive">{count}</div>}
              {phase === 'judge' && (
                <>
                  <div className="jx-count shout" aria-live="assertive">SHOUT {shout}!</div>
                  <p className="jx-ask">Same words, same order?</p>
                  <div className="jx-row">
                    <button className="jx-btn hot big" onClick={() => judge(true)}>JINX! We matched</button>
                    <button className="jx-btn big" onClick={() => judge(false)}>Nope</button>
                  </div>
                </>
              )}
            </section>
          )}
        </main>
      )}
    </div>
  )
}
