import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ITEMS, TASTES, CITIES, STORES, storeLink, amazonSearch, score, type Item, type Kind, type City } from '../shelf/data'
import { ARCHETYPES, QUESTIONS, tally } from '../shelf/test'
import '../cards/cardgame.css'
import '../shelf/shelf.css'

const RUPEES = ['', '₹', '₹₹', '₹₹₹', '₹₹₹₹']
const PRICE_HINT = ['', 'under ₹1,000', '₹1,000–3,000', '₹3,000–6,000', 'over ₹6,000']
const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

function toggle<T>(set: Set<T>, v: T): Set<T> {
  const n = new Set(set)
  if (n.has(v)) n.delete(v)
  else n.add(v)
  return n
}

function ItemCard({ item, match }: { item: Item; match: number }) {
  return (
    <article className="sf-item">
      <header>
        <h3>{item.title}</h3>
        <span className="sf-price" title={`Rough price: ${PRICE_HINT[item.price]}`}>{RUPEES[item.price]}</span>
      </header>
      <p className="sf-by">{item.by}</p>
      <p className="sf-blurb">{item.blurb}</p>
      <div className="sf-meta">
        {item.kind === 'game' && item.players && (
          <>
            <span>{item.players[0] === item.players[1] ? item.players[0] : `${item.players[0]}–${item.players[1]}`} players</span>
            <span>{item.minutes![0] === item.minutes![1] ? item.minutes![0] : `${item.minutes![0]}–${item.minutes![1]}`} min</span>
            <span>{['', 'Light', 'Medium', 'Heavy'][item.weight!]}</span>
          </>
        )}
        {item.kind === 'comic' && <span>{{ one: 'One sitting', few: 'A few volumes', long: 'Long series' }[item.length!]}</span>}
        {item.indian && <span className="sf-flag">Indian</span>}
        {item.mature && <span className="sf-mature">18+</span>}
        {match > 0 && <span className="sf-match">{match} match{match > 1 ? 'es' : ''}</span>}
      </div>
      <footer>
        <a href={amazonSearch(item)} target="_blank" rel="noopener noreferrer">Find on Amazon.in</a>
        <button type="button" onClick={() => scrollTo('buy')}>Shops near you</button>
      </footer>
    </article>
  )
}

function Explore() {
  const [kind, setKind] = useState<Kind>('comic')
  const [tastes, setTastes] = useState<Set<string>>(new Set())
  const [genres, setGenres] = useState<Set<string>>(new Set())
  const [indianOnly, setIndianOnly] = useState(false)
  const [hideMature, setHideMature] = useState(false)
  const [players, setPlayers] = useState(0)
  const [maxTime, setMaxTime] = useState(0)
  const [weight, setWeight] = useState(0)

  const pool = ITEMS.filter((i) => i.kind === kind)
  const genreList = useMemo(() => {
    const counts = new Map<string, number>()
    for (const i of pool) for (const t of i.tags) counts.set(t, (counts.get(t) || 0) + 1)
    return [...counts].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).map(([t]) => t)
  }, [kind]) // eslint-disable-line react-hooks/exhaustive-deps

  const want = useMemo(() => {
    const s = new Set<string>(genres)
    for (const id of tastes) for (const t of TASTES.find((x) => x.id === id)?.tags || []) s.add(t)
    return s
  }, [tastes, genres])

  const results = pool
    .filter((i) => !indianOnly || i.indian)
    .filter((i) => !hideMature || !i.mature)
    .filter((i) => !genres.size || [...genres].every((gn) => i.tags.includes(gn)))
    .filter((i) => kind !== 'game' || !players || (i.players![0] <= players && i.players![1] >= players))
    .filter((i) => kind !== 'game' || !maxTime || i.minutes![0] <= maxTime)
    .filter((i) => kind !== 'game' || !weight || i.weight === weight)
    .map((i) => ({ i, m: score(i, want) }))
    .filter(({ m }) => !tastes.size || m > 0)
    .sort((a, b) => b.m - a.m)

  const switchKind = (k: Kind) => { setKind(k); setGenres(new Set()) }
  const reset = () => { setTastes(new Set()); setGenres(new Set()); setIndianOnly(false); setHideMature(false); setPlayers(0); setMaxTime(0); setWeight(0) }

  return (
    <section className="am-section" id="explore">
      <div className="am-head row">
        <div><h2>Find your next obsession</h2><p>Pick what you already love. We'll match the shelf to your taste.</p></div>
        <div className="sf-tabs" role="tablist" aria-label="What to explore">
          <button role="tab" aria-selected={kind === 'comic'} className={kind === 'comic' ? 'on' : ''} onClick={() => switchKind('comic')}>Comics and manga</button>
          <button role="tab" aria-selected={kind === 'game'} className={kind === 'game' ? 'on' : ''} onClick={() => switchKind('game')}>Board games</button>
        </div>
      </div>

      <div className="sf-filters">
        <p className="am-label">If you loved…</p>
        <div className="am-chips">
          {TASTES.map((t) => (
            <button key={t.id} className={'am-chip' + (tastes.has(t.id) ? ' on' : '')} aria-pressed={tastes.has(t.id)} onClick={() => setTastes(toggle(tastes, t.id))}>{t.label}</button>
          ))}
        </div>
        <p className="am-label">Genre</p>
        <div className="am-chips">
          {genreList.map((t) => (
            <button key={t} className={'am-chip' + (genres.has(t) ? ' on' : '')} aria-pressed={genres.has(t)} onClick={() => setGenres(toggle(genres, t))}>{t}</button>
          ))}
        </div>
        <div className="sf-row">
          {kind === 'game' && (
            <>
              <label>Players
                <select value={players} onChange={(e) => setPlayers(+e.target.value)}>
                  <option value={0}>Any</option>
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
              <label>Time
                <select value={maxTime} onChange={(e) => setMaxTime(+e.target.value)}>
                  <option value={0}>Any</option>
                  <option value={20}>Under 20 min</option>
                  <option value={45}>Under 45 min</option>
                  <option value={90}>Under 90 min</option>
                </select>
              </label>
              <label>Weight
                <select value={weight} onChange={(e) => setWeight(+e.target.value)}>
                  <option value={0}>Any</option>
                  <option value={1}>Light</option>
                  <option value={2}>Medium</option>
                  <option value={3}>Heavy</option>
                </select>
              </label>
            </>
          )}
          <label className="am-toggle"><input type="checkbox" checked={indianOnly} onChange={(e) => setIndianOnly(e.target.checked)} /> Indian only</label>
          <label className="am-toggle"><input type="checkbox" checked={hideMature} onChange={(e) => setHideMature(e.target.checked)} /> Hide 18+</label>
          <button className="am-btn sm" onClick={reset}>Reset</button>
        </div>
      </div>

      <p className="sf-count" aria-live="polite">{results.length} {kind === 'comic' ? 'books' : 'games'}{want.size ? ', best matches first' : ''}</p>
      {results.length ? (
        <div className="sf-grid">{results.map(({ i, m }) => <ItemCard key={i.id} item={i} match={m} />)}</div>
      ) : (
        <p className="am-loading">Nothing fits all of that. Try removing a filter.</p>
      )}
      <p className="am-small sf-note">Price bands are rough Indian retail ranges and vary by edition and seller.</p>
    </section>
  )
}

function WhereToBuy() {
  const [city, setCity] = useState<City>('Online')
  const [kind, setKind] = useState<'all' | Kind>('all')
  const list = STORES.filter((s) => s.city === city && (kind === 'all' || s.sells.includes(kind)))
  const TYPE = { online: 'Online', shop: 'Shop', cafe: 'Café', market: 'Market' }
  return (
    <section className="am-section" id="buy">
      <div className="am-head"><h2>Where to buy in India</h2><p>Trusted online stores, plus bookshops, game shops and board game cafés city by city.</p></div>
      <div className="am-chips sf-cities">
        {CITIES.map((c) => <button key={c} className={'am-chip' + (city === c ? ' on' : '')} aria-pressed={city === c} onClick={() => setCity(c)}>{c}</button>)}
      </div>
      <div className="am-chips">
        {(['all', 'comic', 'game'] as const).map((k) => (
          <button key={k} className={'am-chip' + (kind === k ? ' on' : '')} aria-pressed={kind === k} onClick={() => setKind(k)}>{{ all: 'Everything', comic: 'Comics', game: 'Board games' }[k]}</button>
        ))}
      </div>
      <div className="sf-stores">
        {list.map((s) => (
          <a key={s.name + s.city} className="sf-store" href={storeLink(s)} target="_blank" rel="noopener noreferrer">
            <span className="sf-store-top"><b>{s.name}</b><span className="sf-type">{TYPE[s.type]}</span></span>
            {s.area && <span className="sf-area">{s.area}</span>}
            <span className="sf-store-note">{s.note}</span>
            <span className="sf-sells">{s.sells.map((k) => (k === 'comic' ? 'Comics' : 'Board games')).join(' · ')} <span aria-hidden>↗</span></span>
          </a>
        ))}
        {!list.length && <p className="am-loading">No listings for that yet.</p>}
      </div>
      <p className="am-small sf-note">
        Listings come from public directories and community recommendations, checked in December 2026. Shops move and close, so call ahead.
        Links open the store's own site where we know it, or a Google Maps or web search otherwise. Comic Con India also runs yearly shows in several cities.
      </p>
    </section>
  )
}

function MoralityTest() {
  const [answers, setAnswers] = useState<number[]>([])
  const step = answers.length
  const done = step >= QUESTIONS.length
  const q = QUESTIONS[step]
  const result = done ? tally(answers) : []
  const top = done ? ARCHETYPES[result[0].hero] : null
  const second = done ? ARCHETYPES[result[1].hero] : null
  const touchedCare = answers.some((_, i) => QUESTIONS[i].care)

  return (
    <section className="am-section" id="test">
      <div className="am-head"><h2>The Hero Morality Test</h2><p>Fourteen hard choices from the comics and the films. No right answers, only honest ones.</p></div>
      <div className="sf-test">
        {!done && q && (
          <>
            <div className="sf-progress" aria-hidden><i style={{ width: `${(step / QUESTIONS.length) * 100}%` }} /></div>
            <p className="am-label">Question {step + 1} of {QUESTIONS.length} · {q.from}</p>
            <p className="sf-setup">{q.setup}</p>
            <h3 className="sf-ask">{q.ask}</h3>
            <div className="sf-options">
              {q.options.map((o, i) => (
                <button key={i} className="sf-option" onClick={() => setAnswers([...answers, i])}>{o.text}</button>
              ))}
            </div>
            {step > 0 && <button className="am-btn sm sf-back" onClick={() => setAnswers(answers.slice(0, -1))}>Back</button>}
          </>
        )}
        {done && top && second && (
          <div className="sf-result">
            <p className="am-label">Your moral compass points to</p>
            <h3>{top.name}</h3>
            <p className="sf-creed">{top.creed}</p>
            <p>{top.philosophy}</p>
            <div className="sf-two">
              <div><b>Your strength</b><p>{top.light}</p></div>
              <div><b>Watch out for</b><p>{top.shadow}</p></div>
            </div>
            <p><b>A little of {second.name} too:</b> {second.creed.toLowerCase()}. {second.philosophy}</p>
            <p><b>Read next:</b> {top.read}</p>
            <div className="sf-bars">
              {result.map((r) => (
                <div key={r.hero} className="sf-bar">
                  <span>{ARCHETYPES[r.hero].name}</span>
                  <i style={{ width: `${Math.max(r.pct, 2)}%` }} />
                  <em>{r.pct}%</em>
                </div>
              ))}
            </div>
            {touchedCare && (
              <p className="sf-care">
                Some of these questions were about grief, failure and feeling low. If any of them felt close to home, you don't have to carry it alone.
                In India you can call Tele-MANAS, the government's free, 24/7 mental health helpline, on <a href="tel:14416">14416</a>, in many languages.
              </p>
            )}
            <button className="am-btn" onClick={() => setAnswers([])}>Take it again</button>
          </div>
        )}
      </div>
    </section>
  )
}

export default function Shelf() {
  useEffect(() => {
    document.body.classList.add('am-body')
    const t = document.title
    document.title = 'The Shelf: comics, board games and a hero morality test'
    return () => { document.body.classList.remove('am-body'); document.title = t }
  }, [])
  return (
    <div className="am shelf">
      <header className="am-top">
        <Link className="am-brand" to="/">← Against Morality</Link>
        <nav>
          <button onClick={() => scrollTo('explore')}>Explore</button>
          <button onClick={() => scrollTo('buy')}>Where to buy</button>
          <button className="am-btn primary sm" onClick={() => scrollTo('test')}>Morality test</button>
        </nav>
      </header>
      <main>
        <section className="sf-hero">
          <p className="am-kicker">The Shelf</p>
          <h1>Comics, board games and a hard look in the mirror.</h1>
          <p className="am-lede">Find graphic novels, manga and board games that fit your taste, see where to buy them in India, then find out which hero your conscience really belongs to.</p>
          <div className="am-cta">
            <button className="am-btn primary" onClick={() => scrollTo('explore')}>Start exploring</button>
            <button className="am-btn" onClick={() => scrollTo('test')}>Take the morality test</button>
          </div>
        </section>
        <Explore />
        <WhereToBuy />
        <MoralityTest />
      </main>
      <footer className="am-foot">
        <p>The Shelf is part of Against Morality. Recommendations are our own; we're not paid by any store or publisher.</p>
        <p className="am-small">Marvel characters belong to Marvel. The test is a fan-made thought experiment, not a psychological assessment.</p>
      </footer>
    </div>
  )
}
