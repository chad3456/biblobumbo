import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { initialSvg } from '../cards/initial'
import { BLANK, Game, fillParts, RANDO, type Deck, type DeckInfo } from '../cards/engine'
import { Link } from 'react-router-dom'
import '../cards/cardgame.css'
import { DhAlbum, DhReveal, DhTrivia } from '../cards/DhCards'
import { loadAlbum, nextUnlock, portraitSvg, posterFor, saveAlbum, type Character } from '../cards/dhurandhar'

const FLOWER = '<svg viewBox="0 0 20 20" class="dh-flower" aria-hidden="true"><g fill="#db2777"><circle cx="10" cy="4" r="3.2"/><circle cx="16" cy="10" r="3.2"/><circle cx="10" cy="16" r="3.2"/><circle cx="4" cy="10" r="3.2"/></g><circle cx="10" cy="10" r="3" fill="#facc15"/></svg>'

const store = {
  get(k: string) { try { return localStorage.getItem(k) } catch { return null } },
  set(k: string, v: string) { try { localStorage.setItem(k, v) } catch { /* private mode */ } },
}
const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
const fmt = (n: number) => n.toLocaleString('en-IN')

function Logo() {
  return (
    <span className="am-logo" aria-hidden>
      <i className="am-logo-w" />
      <i className="am-logo-b" />
    </span>
  )
}

/** A black card, with answers filled in and highlighted once the round is decided. */
function BlackCard({ text: full, answers, need, big, dh }: { text: string; answers?: string[]; need: number; big?: boolean; dh?: boolean }) {
  // The illuminated initial replaces the first letter when the card opens with one.
  // Dhurandhar cards print a sketch poster instead.
  const dropped = !dh && /^[A-Za-z0-9]/.test(full)
  const text = dropped ? full.slice(1) : full
  let body: React.ReactNode = text
  if (answers) {
    if (text.includes(BLANK)) {
      const parts = text.split(BLANK)
      body = parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <mark>{(answers[i] || BLANK).replace(/\.$/, '')}</mark>}
        </span>
      ))
    } else body = <>{text} {answers.map((a, i) => <mark key={i}>{a} </mark>)}</>
  } else if (text.includes(BLANK)) {
    const parts = text.split(BLANK)
    body = parts.map((p, i) => <span key={i}>{p}{i < parts.length - 1 && <span className="am-blank" />}</span>)
  }
  return (
    <div className={'am-card am-black' + (big ? ' big' : '') + (dh ? ' dh' : '')}>
      {dh && <>
        <span className="dh-title dh-deva" aria-hidden>धुरंधर</span>
        <span className="dh-poster" aria-hidden dangerouslySetInnerHTML={{ __html: portraitSvg(posterFor(full)) }} />
      </>}
      <p>
        {!dh && <span className="am-initial" dangerouslySetInnerHTML={{ __html: initialSvg(full) }} />}
        {dropped && <span className="am-sr">{full[0]}</span>}
        {body}
      </p>
      <footer><Logo /> {dh ? <span className="dh-who">Starring {posterFor(full).name}</span> : 'Against Morality'} {need > 1 && <b className="am-pick">PICK {need}</b>}</footer>
    </div>
  )
}

function WhiteCard({ text, onClick, selected, order, dim, owner, win, hidden, black, dh }: {
  text: string; dh?: boolean; onClick?: () => void; selected?: boolean; order?: number; dim?: boolean; owner?: string; win?: boolean; hidden?: boolean
  /** When set, show the whole sentence with this play dropped in, so the punchline lands. */
  black?: { card: string; answers: string[] }
}) {
  const cls = 'am-card am-white' + (selected ? ' sel' : '') + (dim ? ' dim' : '') + (win ? ' win' : '') + (hidden ? ' face-down' : '') + (onClick ? ' tap' : '') + (black ? ' said' : '') + (dh ? ' dh' : '')
  const inner = (
    <>
      {hidden ? <p /> : black ? (
        <p>{fillParts(black.card, black.answers).map((part, i) => (part.hit ? <strong key={i}>{part.text}</strong> : <span key={i}>{part.text}</span>))}</p>
      ) : <p>{text}</p>}
      {dh ? <footer>Admit one · Lyari <span className="dh-deva">धुरंधर</span></footer> : <footer><Logo /> Against Morality</footer>}
      {dh && !hidden && <span dangerouslySetInnerHTML={{ __html: FLOWER }} />}
      {order ? <span className="am-order">{order}</span> : null}
      {owner && <span className="am-owner">{owner}</span>}
    </>
  )
  return onClick ? <button type="button" className={cls} onClick={onClick} aria-pressed={selected}>{inner}</button> : <div className={cls}>{inner}</div>
}

function Hero({ total, count, onPlay }: { total: number; count: number; onPlay: () => void }) {
  return (
    <section className="am-hero">
      <div className="am-hero-copy">
        <p className="am-kicker">The party card game</p>
        <h1>Serious questions.<br />Terrible answers.</h1>
        <p className="am-lede">
          The black card asks something grand. Everyone answers with their worst white card. The judge picks the biggest laugh.
          {count < 20 ? <>{count === 1 ? 'One deck' : count === 2 ? 'Two decks' : `${count} decks`}, strictly 18+ and zero filter{total ? `, ${fmt(total)} original cards` : ''}.</> : <>Twenty decks: one clean enough for Dadi, nineteen strictly 18+ and deeply unholy{total ? `, ${fmt(total)} original cards` : ''}, and new ones written every day.</>}
        </p>
        <div className="am-cta">
          <button className="am-btn primary" onClick={onPlay}>Play now, free</button>
          <button className="am-btn" onClick={() => scrollTo('decks')}>See the decks</button>
        </div>
      </div>
      <div className="am-fan" aria-hidden>
        <div className="am-fan-b"><BlackCard text="Descartes doubted everything except ____." need={1} /></div>
        <div className="am-fan-w1"><WhiteCard text="Mom's chappal." /></div>
        <div className="am-fan-w2"><WhiteCard text="A plastic bag full of plastic bags." /></div>
      </div>
    </section>
  )
}

function Decks({ decks, current, onPick }: { decks: DeckInfo[]; current: string; onPick: (id: string) => void }) {
  return (
    <section className="am-section" id="decks">
      <div className="am-head">
        <h2>Pick your poison</h2>
        <p>{decks.length === 1 ? 'One room. No filter.' : decks.length < 20 ? 'Same rules, very different rooms.' : 'Same rules, twenty very different rooms.'}</p>
      </div>
      <div className="am-decks">
        {decks.map((d) => (
          <button key={d.id} className={'am-deck' + (d.id === current ? ' on' : '')} style={{ ['--acc' as string]: d.accent }} onClick={() => onPick(d.id)}>
            <span className="am-deck-top"><span className="am-dot" /> <b>{d.name}</b> <span className={'am-age' + (d.gate ? ' hot' : '')}>{d.age}</span></span>
            <span className="am-deck-tag">{d.tag}</span>
            <span className="am-deck-blurb">{d.blurb}</span>
            <span className="am-deck-count">{fmt(d.black)} black · {fmt(d.white)} white</span>
          </button>
        ))}
      </div>
    </section>
  )
}

function Table({ deck, decks, onDeck }: { deck: Deck; decks: DeckInfo[]; onDeck: (id: string) => void }) {
  const game = useMemo(() => new Game(deck), [deck])
  const [, bump] = useReducer((x: number) => x + 1, 0)
  const [shown, setShown] = useState(0)
  const timers = useRef<number[]>([])
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)) }
  const g = game

  // Reveal answers one by one, then let a bot judge decide.
  const reveal = useCallback(() => {
    clear()
    setShown(0)
    const n = g.played.length
    for (let i = 1; i <= n; i++) later(() => setShown(i), 450 * i)
    if (g.phase === 'reveal') later(() => { g.botJudge(); bump() }, 450 * n + 1100)
  }, [g])

  useEffect(() => {
    if (g.phase === 'judge' || g.phase === 'reveal') reveal()
    return clear
  }, [g, reveal])

  const act = (fn: () => void) => { fn(); bump(); if (g.phase === 'reveal' || g.phase === 'judge') reveal() }
  const next = () => act(() => g.next())
  const showOwners = g.phase === 'done' || g.phase === 'over'
  const you = g.players[0]
  const answers = g.winner >= 0 ? g.played[g.winner].cards : undefined
  const youJudge = g.judge === 0
  const canPlay = g.phase === 'play' && !youJudge

  // Dhurandhar collector's edition: win a round or crack a trivia question to unlock a character card.
  const dh = deck.theme === 'dhurandhar'
  const [album, setAlbum] = useState<string[]>(() => (dh ? loadAlbum() : []))
  const [reveal2, setReveal2] = useState<{ c: Character; title: string } | null>(null)
  const [quiz, setQuiz] = useState<{ round: string; seed: number } | null>(null)
  const rewarded = useRef('')
  const quizzed = useRef('')
  const roundDone = g.phase === 'done' || g.phase === 'over'
  const roundKey = g.black + '|' + g.players.map((p) => p.score).join(',')
  const albumRef = useRef(album)
  const award = useCallback((title: string) => {
    const c = nextUnlock(albumRef.current)
    if (!c) { setReveal2({ c: posterFor(title), title: 'Album complete! You have every card' }); return }
    const next = [...albumRef.current, c.id]
    albumRef.current = next
    saveAlbum(next)
    setAlbum(next)
    setReveal2({ c, title })
  }, [])
  useEffect(() => {
    if (!dh || !roundDone || g.winner < 0 || rewarded.current === roundKey) return
    rewarded.current = roundKey
    if (g.played[g.winner].p === 0) award('You won the round! New character unlocked')
  }, [dh, roundDone, roundKey, g, award])

  return (
    <section className={'am-section am-table-wrap' + (dh ? ' am-dh' : '')} id="play" style={{ ['--acc' as string]: deck.accent }}>
      <div className="am-head row">
        <div>
          <h2>Play {deck.name}</h2>
          <p>{deck.tag}. You against three bots. First to 5 black cards wins.</p>
        </div>
        <div className="am-chips" role="tablist" aria-label="Deck">
          {decks.map((d) => (
            <button key={d.id} role="tab" aria-selected={d.id === deck.id} className={'am-chip' + (d.id === deck.id ? ' on' : '')} style={{ ['--acc' as string]: d.accent }} onClick={() => onDeck(d.id)}>
              {d.name}
            </button>
          ))}
        </div>
      </div>

      <div className="am-table">
        <div className="am-score">
          {g.players.slice(0, g.rando ? 5 : 4).map((p, i) => (
            <div key={i} className={'am-seat' + (i === g.judge ? ' judge' : '') + (i === 0 ? ' you' : '')}>
              <span className="am-name">{p.name}</span>
              <span className="am-pts">{p.score}</span>
              {i === g.judge && <span className="am-role">Judge</span>}
            </div>
          ))}
        </div>

        <div className="am-stage">
          <BlackCard text={g.black} need={g.need} answers={answers} big dh={dh} />
          <div className="am-side">
            <p className="am-note" aria-live="polite">{g.note}</p>
            {g.line && (
              <div className="am-bubble">
                <b>{g.short(g.line.who)}</b> {g.line.text}
              </div>
            )}
            {(g.phase === 'done' || g.phase === 'over') && g.quip && <div className="am-quip">“{g.quip}”</div>}
            <div className="am-actions">
              {(g.phase === 'done' || g.phase === 'over') && <button className="am-btn primary" onClick={() => { setQuiz(null); next() }}>{g.phase === 'over' ? 'Play again' : 'Next round'}</button>}
              {dh && roundDone && quizzed.current !== roundKey && !quiz && (
                <button className="am-btn dh-trivia-btn" onClick={() => { quizzed.current = roundKey; setQuiz({ round: roundKey, seed: Math.floor(Math.random() * 1e6) }) }}>Bonus trivia: win a card</button>
              )}
              {canPlay && <button className="am-btn" onClick={() => act(() => g.swap())}>Swap my hand</button>}
              {(canPlay || g.phase === 'judge') && <button className="am-btn" onClick={() => act(() => g.auto())}>{g.phase === 'judge' ? 'Pick for me' : 'Play for me'}</button>}
              <label className="am-toggle">
                <input type="checkbox" checked={g.rando} onChange={() => { g.rando = !g.rando; bump() }} />
                <span>House rule: {g.players[RANDO].name} plays a random card</span>
              </label>
            </div>
            {dh && quiz && quiz.round === roundKey && (
              <DhTrivia key={quiz.seed} seed={quiz.seed} onRight={() => award('Sahi jawab! New character unlocked')} onClose={() => setQuiz(null)} />
            )}
          </div>
        </div>

        {g.played.length > 0 && (
          <div className="am-played">
            <p className="am-label">{g.phase === 'judge' ? 'Tap the funniest answer' : showOwners ? 'Answers' : 'Answers, read aloud'}</p>
            <div className="am-row">
              {g.played.map((pl, k) => (
                <WhiteCard
                  key={k}
                  text={pl.cards.join(' / ')}
                  black={{ card: g.black, answers: pl.cards }}
                  dh={dh}
                  hidden={k >= shown && !showOwners}
                  win={k === g.winner}
                  owner={showOwners ? (pl.p === 0 ? 'You' : g.short(pl.p)) : undefined}
                  onClick={g.phase === 'judge' && k < shown ? () => act(() => g.pick(k)) : undefined}
                />
              ))}
            </div>
          </div>
        )}

        <div className="am-hand">
          <p className="am-label">
            {youJudge ? 'Your hand (you are judging this round)' : canPlay ? (g.need > 1 ? `Your hand: tap ${g.need} cards, in order` : 'Your hand: tap a card to play it') : 'Your hand'}
          </p>
          <div className="am-row am-hand-row">
            {you.hand.map((c, i) => {
              const o = g.sel.indexOf(i)
              return (
                <WhiteCard
                  key={c}
                  text={c}
                  dh={dh}
                  dim={!canPlay}
                  selected={o >= 0}
                  order={o >= 0 && g.need > 1 ? o + 1 : 0}
                  onClick={canPlay ? () => act(() => { g.choose(i) }) : undefined}
                />
              )
            })}
          </div>
        </div>
      </div>
      {dh && <DhAlbum have={album} onOpen={(c) => setReveal2({ c, title: 'From your album' })} />}
      {reveal2 && <DhReveal c={reveal2.c} title={reveal2.title} onClose={() => setReveal2(null)} />}
    </section>
  )
}

function Gate({ deck, onYes, onNo }: { deck: DeckInfo; onYes: () => void; onNo: () => void }) {
  return (
    <div className="am-gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <div className="am-gate-box">
        <p className="am-kicker">{deck.age} only</p>
        <h3 id="gate-title">{deck.name} is for grown-ups</h3>
        <p>{deck.blurb}</p>
        <div className="am-cta">
          <button className="am-btn primary" onClick={onYes}>I am 18 or older</button>
          <button className="am-btn" onClick={onNo}>Take me to Family</button>
        </div>
      </div>
    </div>
  )
}

export default function CardGame() {
  const [decks, setDecks] = useState<DeckInfo[]>([])
  const [deckId, setDeckId] = useState(() => store.get('am-deck') || 'family')
  const [deck, setDeck] = useState<Deck | null>(null)
  const [gate, setGate] = useState<DeckInfo | null>(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    document.body.classList.add('am-body')
    document.title = 'Against Morality: the party card game'
    fetch('./cards/decks.json').then((r) => r.json()).then((all: DeckInfo[]) => setDecks(all.filter((d) => !d.hidden))).catch(() => setErr('Could not load the decks.'))
    return () => document.body.classList.remove('am-body')
  }, [])

  const info = decks.find((d) => d.id === deckId)
  const allowed = !!info && (!info.gate || store.get('am-18') === 'yes')
  const free = decks.find((d) => !d.gate)
  useEffect(() => { if (decks.length && !info) setDeckId((free || decks[0]).id) }, [decks, info, free])
  useEffect(() => { if (info && !allowed) { if (free) setDeckId(free.id); else setGate(info) } }, [info, allowed, free])
  useEffect(() => {
    if (!info || !allowed) return
    let live = true
    fetch(`./cards/${info.id}.json`).then((r) => r.json()).then((d: Deck) => live && setDeck(d)).catch(() => setErr('Could not load that deck.'))
    return () => { live = false }
  }, [info, allowed])

  const choose = (id: string, jump = true) => {
    const d = decks.find((x) => x.id === id)
    if (!d) return
    if (d.gate && store.get('am-18') !== 'yes') { setGate(d); return }
    setDeckId(id)
    store.set('am-deck', id)
    if (jump) setTimeout(() => scrollTo('play'), 30)
  }
  const total = decks.reduce((a, d) => a + d.black + d.white, 0)

  return (
    <div className="am">
      <header className="am-top">
        <button className="am-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Logo /> Against Morality</button>
        <nav>
          <button onClick={() => scrollTo('decks')}>Decks</button>
          <button onClick={() => scrollTo('rules')}>How to play</button>
          <button onClick={() => scrollTo('print')}>Print</button>
          <Link className="am-navlink" to="/twist">Plot Twist</Link>
          <Link className="am-navlink" to="/jinx">Dirty Jinx</Link>
          <Link className="am-navlink" to="/shelf">The Shelf</Link>
          <button className="am-btn primary sm" onClick={() => scrollTo('play')}>Play</button>
        </nav>
      </header>

      <main>
        <Hero total={total} count={decks.length} onPlay={() => scrollTo('play')} />
        {decks.length > 0 && <Decks decks={decks} current={deckId} onPick={(id) => choose(id)} />}
        {err && <p className="am-err">{err}</p>}
        {deck && info && allowed && deck.id === info.id ? (
          <Table key={deck.id} deck={deck} decks={decks} onDeck={(id) => choose(id, false)} />
        ) : (
          <section className="am-section" id="play">
            {info && !allowed && !free
              ? <p className="am-loading">This deck is 18+ only. <button className="am-btn primary sm" onClick={() => setGate(info)}>I'm 18 or older</button></p>
              : <p className="am-loading">Shuffling the deck…</p>}
          </section>
        )}

        <section className="am-section" id="rules">
          <div className="am-head"><h2>How to play</h2><p>Learn it in thirty seconds. Regret it for years.</p></div>
          <ol className="am-steps">
            <li><b>Deal.</b> Everyone holds white answer cards. One player is the judge and turns over a black card.</li>
            <li><b>Answer.</b> Everyone else plays their funniest white card. PICK 2 cards take two, in the order they should be read.</li>
            <li><b>Judge.</b> The judge reads each finished sentence out loud, then picks the biggest laugh. That player keeps the black card.</li>
            <li><b>Repeat.</b> The judge moves left. First to five black cards wins. Arguing about the judge's taste is encouraged.</li>
          </ol>
        </section>

        <section className="am-section" id="print">
          <div className="am-head"><h2>Print and play</h2><p>Every deck as cut-out cards on A4. Bring it to the party, the hostel or the wedding.</p></div>
          <div className="am-prints">
            {decks.map((d) => (
              <a key={d.id} className="am-print" style={{ ['--acc' as string]: d.accent }} href={`./print.html?deck=${d.id}`} target="_blank" rel="noopener">
                <span className="am-dot" /> {d.name} <small>{fmt(d.black + d.white)} cards</small>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="am-foot">
        <p><Logo /> Against Morality. Every card is original, and a card-writing agent adds new ones every day.</p>
        <p className="am-small">Inspired by the fill-in-the-blank party format. The Adults deck is for 18+ only. No politics were harmed outside the Pop Culture deck.</p>
      </footer>

      {gate && (
        <Gate
          deck={gate}
          onYes={() => { store.set('am-18', 'yes'); const id = gate.id; setGate(null); setDeckId(id); store.set('am-deck', id); setTimeout(() => scrollTo('play'), 30) }}
          onNo={() => { setGate(null); if (free) choose(free.id) }}
        />
      )}
    </div>
  )
}
