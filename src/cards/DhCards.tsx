import { useMemo, useState } from 'react'
import { CHARACTERS, RARITY_COLOR, TRIVIA, portraitSvg, type Character } from './dhurandhar'
import './dhurandhar.css'

/** A collectible character card: sketch poster on top, trivia on the back half. */
export function DhCharCard({ c, locked, big }: { c: Character; locked?: boolean; big?: boolean }) {
  return (
    <div className={'dh-char' + (locked ? ' locked' : '') + (big ? ' big' : '')} style={{ ['--rar' as string]: RARITY_COLOR[c.rarity], ['--bg' as string]: c.look.bg }}>
      <div className="dh-char-art" dangerouslySetInnerHTML={{ __html: portraitSvg(c) }} />
      <div className="dh-char-body">
        <span className="dh-rar">{locked ? 'Locked' : c.rarity}</span>
        <b>{locked ? '? ? ?' : c.name}</b>
        <small>{locked ? 'Win a round or crack a trivia question' : `${c.actor} · ${c.role}`}</small>
        {big && !locked && <ul>{c.facts.map((f) => <li key={f}>{f}</li>)}</ul>}
      </div>
      <span className="dh-stamp">धुरंधर</span>
    </div>
  )
}

export function DhAlbum({ have, onOpen }: { have: string[]; onOpen: (c: Character) => void }) {
  return (
    <section className="dh-album" aria-labelledby="dh-album-title">
      <div className="dh-album-head">
        <h3 id="dh-album-title">Your Dhurandhar album</h3>
        <span className="dh-count">{have.length} / {CHARACTERS.length} collected</span>
      </div>
      <p className="dh-album-sub">Win a round, or answer a bonus trivia question right, to unlock a character card. Tap a collected card to read its trivia.</p>
      <div className="dh-album-grid">
        {CHARACTERS.map((c) => {
          const got = have.includes(c.id)
          return got ? (
            <button key={c.id} type="button" className="dh-slot" onClick={() => onOpen(c)} aria-label={`${c.name}, read trivia`}><DhCharCard c={c} /></button>
          ) : (
            <div key={c.id} className="dh-slot"><DhCharCard c={c} locked /></div>
          )
        })}
      </div>
    </section>
  )
}

/** The unlock (or view) pop-up, with the big card and its trivia. */
export function DhReveal({ c, title, onClose }: { c: Character; title: string; onClose: () => void }) {
  return (
    <div className="am-gate dh-reveal" role="dialog" aria-modal="true" aria-labelledby="dh-reveal-title" onClick={onClose}>
      <div className="dh-reveal-box" onClick={(e) => e.stopPropagation()}>
        <p className="dh-kicker" id="dh-reveal-title">{title}</p>
        <DhCharCard c={c} big />
        <button className="am-btn primary" onClick={onClose} autoFocus>Back to the table</button>
      </div>
    </div>
  )
}

/** One bonus trivia question. Calls onRight when answered correctly. */
export function DhTrivia({ seed, onRight, onClose }: { seed: number; onRight: () => void; onClose: () => void }) {
  const t = useMemo(() => TRIVIA[seed % TRIVIA.length], [seed])
  const [pick, setPick] = useState(-1)
  const done = pick >= 0
  return (
    <div className="dh-trivia" role="group" aria-labelledby="dh-q">
      <p className="dh-kicker">Bonus trivia · win a character card</p>
      <p className="dh-q" id="dh-q">{t.q}</p>
      <div className="dh-opts">
        {t.options.map((o, i) => (
          <button
            key={o}
            type="button"
            disabled={done}
            className={'dh-opt' + (done && i === t.answer ? ' right' : '') + (done && i === pick && i !== t.answer ? ' wrong' : '')}
            onClick={() => { setPick(i); if (i === t.answer) onRight() }}
          >{o}</button>
        ))}
      </div>
      {done && (
        <p className="dh-verdict" aria-live="polite">
          {pick === t.answer ? 'Sahi jawab! Check your new card.' : `Galat. It's ${t.options[t.answer]}. Picture abhi baaki hai.`}
          <button type="button" className="am-btn sm" onClick={onClose}>Close</button>
        </p>
      )}
    </div>
  )
}
