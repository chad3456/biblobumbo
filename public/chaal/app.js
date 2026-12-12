/* Chaal: the page. Filters (mood thali, railway stations, drama slider), live cards, the game room, Versus and Settle-it. */
(function () {
  'use strict';
  const D = window.CHAAL, T = window.TOYS, NS = 'http://www.w3.org/2000/svg';
  const $ = s => document.querySelector(s), pick = a => a[Math.floor(Math.random() * a.length)];
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const sv = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const byId = Object.fromEntries(D.GAMES.map(g => [g.id, g])), CAT = Object.fromEntries(D.CATS.map(c => [c.id, c])), REG = Object.fromEntries(D.REGIONS.map(r => [r.id, r]));
  const F = { cat: null, region: null, drama: 5, shelf: null };
  const SH = Object.fromEntries((D.SHELVES || []).map(x => [x.id, x]));
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.fonts && document.fonts.load) { document.fonts.load('700 20px "Chaal Deva"', 'रा'); document.fonts.load('700 20px "Baloo 2"', 'A'); }

  // ---------- canvases ----------
  function sizeCanvas(cv) { const dpr = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth || 600; cv.width = Math.round(w * dpr); cv.height = Math.round(w * dpr * 2 / 3); }
  function paint(cv, toy, S) { const c = cv.getContext('2d'), k = cv.width / 600; c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, 600, 400); c.fillStyle = '#fbf3e2'; c.fillRect(0, 0, 600, 400); toy.draw(c, S); }
  const live = [];   // {id, cv, S, acc, on}
  function addLive(cv, id, every) { const S = {}; T[id].init(S); const L = { id: id, cv: cv, S: S, acc: Math.random(), every: every || 1.5, on: false }; live.push(L); return L; }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { const L = live.find(l => l.cv === e.target); if (L) L.on = e.isIntersecting; }), { rootMargin: '100px' }) : null;

  // ---------- hero showcase ----------
  const heroCv = $('#heroCanvas'), heroOrder = ['carrom', 'chaigaram', 'ludo', 'sequence', 'pallanguzhi', 'dixit', 'aadupuli', 'azul', 'chaturanga', 'shasn', 'moksha', 'rajamantri', 'ganjifa', 'jenga', 'pachisi', 'dobble', 'catan'].filter(id => T[id] && byId[id]);
  let heroI = 0, heroL = null, heroT = 0;
  function heroNext() { const id = heroOrder[heroI++ % heroOrder.length]; if (heroL) live.splice(live.indexOf(heroL), 1); heroL = addLive(heroCv, id, 1.1); heroL.on = true; heroT = 0; $('#heroNow').textContent = byId[id].name; $('#heroNow').onclick = () => openGame(id); }

  // ---------- the mood thali ----------
  const counts = id => D.GAMES.filter(g => g.cats.includes(id)).length;
  function buildThali() {
    const svg = $('#thali'); svg.innerHTML = '';
    const defs = sv('defs', {}, svg), g1 = sv('radialGradient', { id: 'steel', cx: '45%', cy: '40%', r: '65%' }, defs); [['0', '#ffffff'], ['0.55', '#d6d9de'], ['1', '#9ea4ad']].forEach(s => sv('stop', { offset: s[0], 'stop-color': s[1] }, g1));
    const g2 = sv('radialGradient', { id: 'kat', cx: '40%', cy: '35%', r: '70%' }, defs); [['0', '#f4f6f8'], ['1', '#a8aeb8']].forEach(s => sv('stop', { offset: s[0], 'stop-color': s[1] }, g2));
    const g3 = sv('radialGradient', { id: 'dal', cx: '45%', cy: '40%', r: '60%' }, defs); [['0', '#ffd66a'], ['1', '#e09a1e']].forEach(s => sv('stop', { offset: s[0], 'stop-color': s[1] }, g3));
    sv('circle', { cx: 260, cy: 266, r: 252, fill: 'rgba(43,29,20,0.18)' }, svg); sv('circle', { cx: 260, cy: 260, r: 252, fill: 'url(#steel)', stroke: '#7d838c', 'stroke-width': 3 }, svg); sv('circle', { cx: 260, cy: 260, r: 226, fill: 'none', stroke: 'rgba(255,255,255,0.7)', 'stroke-width': 2 }, svg);
    const badges = [];
    const make = (x, y, r, cat, label, emoji, n) => {
      const g = sv('g', { class: 'katori' + (F.cat === cat ? ' on' : ''), tabindex: 0, role: 'button', 'aria-pressed': F.cat === cat, 'aria-label': label + (n != null ? ', ' + n + ' games' : '') }, svg);
      sv('circle', { cx: x, cy: y + 5, r: r, fill: 'rgba(43,29,20,0.22)' }, g); sv('circle', { cx: x, cy: y, r: r, fill: 'url(#kat)', stroke: '#6e747d', 'stroke-width': 2.5 }, g); sv('circle', { class: 'fill', cx: x, cy: y, r: r - 9, fill: F.cat === cat ? 'url(#dal)' : '#e9ecef', stroke: 'rgba(0,0,0,0.12)' }, g);
      const sm = r < 55, t = sv('text', { x: x, y: y - (label.length > 14 ? (sm ? 12 : 14) : 8), 'text-anchor': 'middle', class: 'k-emoji' + (sm ? ' sm' : '') }, g); t.textContent = emoji;
      const words = label.split(' '), lines = []; let ln = ''; words.forEach(w => { if ((ln + ' ' + w).trim().length > 11 && ln) { lines.push(ln); ln = w; } else ln = (ln + ' ' + w).trim(); }); lines.push(ln);
      lines.slice(0, 3).forEach((l, i) => { const tt = sv('text', { x: x, y: y + (sm ? 9 + i * 12 : 13 + i * 14), 'text-anchor': 'middle', class: 'k-label' + (sm ? ' sm' : '') }, g); tt.textContent = l; });
      if (n != null) badges.push([x + r * 0.72, y - r * 0.72, n]);
      const act = () => { F.cat = F.cat === cat ? null : cat; buildThali(); apply(); };
      g.addEventListener('click', act); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
      g.addEventListener('mouseenter', () => showTip(cat)); g.addEventListener('focus', () => showTip(cat)); g.addEventListener('mouseleave', () => showTip(F.cat));
    };
    const many = D.CATS.length > 9, ringR = many ? 180 : 168, kr = many ? 48 : 58;
    D.CATS.forEach((c, i) => { const a = -Math.PI / 2 + i / D.CATS.length * Math.PI * 2; make(260 + Math.cos(a) * ringR, 260 + Math.sin(a) * ringR, kr, c.id, c.name, c.emoji, counts(c.id)); });
    make(260, 260, 66, null, 'Sab kuch (everything)', '🍛', null); const bg = sv('g', { 'aria-hidden': 'true', 'pointer-events': 'none' }, svg); badges.forEach(q => { sv('circle', { cx: q[0], cy: q[1], r: 12, fill: '#d6402e', stroke: '#fff', 'stroke-width': 2 }, bg); const b = sv('text', { x: q[0], y: q[1] + 4, 'text-anchor': 'middle', class: 'k-badge' }, bg); b.textContent = q[2]; }); showTip(F.cat);
  }
  function showTip(cat) { const c = cat ? CAT[cat] : null; $('#thaliTip').innerHTML = c ? '<b>' + c.emoji + ' ' + esc(c.name) + '</b> ' + esc(c.line) : '<b>🍛 Sab kuch.</b> Every katori is a mood. Tap one to fill your plate.'; }

  // ---------- the railway line ----------
  let trainAt = 0, trainTo = 0, path = null, stops = [];
  function buildRail() {
    const svg = $('#rail'); svg.innerHTML = '';
    path = sv('path', { d: 'M 20 190 C 120 120, 170 230, 260 180 S 400 110, 470 170 S 590 230, 630 150', fill: 'none', stroke: 'none' }, svg);
    const L = path.getTotalLength(); for (let s = 0; s < L; s += 14) { const p = path.getPointAtLength(s), q = path.getPointAtLength(Math.min(L, s + 1)), a = Math.atan2(q.y - p.y, q.x - p.x) + Math.PI / 2; sv('line', { x1: p.x - Math.cos(a) * 11, y1: p.y - Math.sin(a) * 11, x2: p.x + Math.cos(a) * 11, y2: p.y + Math.sin(a) * 11, stroke: '#8a5a3a', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg); }
    for (const off of [-6, 6]) { const d = []; for (let s = 0; s <= L; s += 6) { const p = path.getPointAtLength(s), q = path.getPointAtLength(Math.min(L, s + 1)), a = Math.atan2(q.y - p.y, q.x - p.x) + Math.PI / 2; d.push((s ? 'L' : 'M') + (p.x + Math.cos(a) * off).toFixed(1) + ' ' + (p.y + Math.sin(a) * off).toFixed(1)); } sv('path', { d: d.join(' '), fill: 'none', stroke: '#5a5f66', 'stroke-width': 3 }, svg); }
    stops = D.REGIONS.map((r, i) => L * (0.07 + i * 0.215));
    D.REGIONS.forEach((r, i) => {
      const p = path.getPointAtLength(stops[i]), up = true, by = p.y - 96, on = F.region === r.id, n = D.GAMES.filter(g => g.regions.includes(r.id)).length;
      const g = sv('g', { class: 'station' + (on ? ' on' : ''), tabindex: 0, role: 'button', 'aria-pressed': on, 'aria-label': r.en + ' station, ' + n + ' games' }, svg);
      sv('line', { x1: p.x - 30, y1: by + 30, x2: p.x - 30, y2: up ? p.y - 10 : by + 62, stroke: '#2b1d14', 'stroke-width': 3 }, g); sv('line', { x1: p.x + 30, y1: by + 30, x2: p.x + 30, y2: up ? p.y - 10 : by + 62, stroke: '#2b1d14', 'stroke-width': 3 }, g);
      sv('rect', { x: p.x - 54, y: by, width: 108, height: 52, rx: 4, fill: on ? '#ffd23a' : '#f6c21a', stroke: '#1c1c1c', 'stroke-width': 3 }, g);
      const t1 = sv('text', { x: p.x, y: by + 22, 'text-anchor': 'middle', class: 's-hi' }, g); t1.textContent = r.hi; const t2 = sv('text', { x: p.x, y: by + 43, 'text-anchor': 'middle', class: 's-en' }, g); t2.textContent = r.en;
      sv('circle', { cx: p.x, cy: p.y, r: 7, fill: on ? '#d6402e' : '#fff', stroke: '#2b1d14', 'stroke-width': 2.5 }, g);
      const act = () => { F.region = F.region === r.id ? null : r.id; trainTo = F.region ? stops[i] : trainAt; buildRail(); apply(); };
      g.addEventListener('click', act); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    });
    const tr = sv('g', { id: 'train' }, svg);
    sv('rect', { x: -26, y: -20, width: 40, height: 20, rx: 3, fill: '#1f6fae', stroke: '#1c1c1c', 'stroke-width': 2 }, tr); sv('rect', { x: 8, y: -30, width: 16, height: 30, rx: 2, fill: '#c9372c', stroke: '#1c1c1c', 'stroke-width': 2 }, tr); sv('rect', { x: -22, y: -32, width: 8, height: 13, fill: '#2b1d14' }, tr);
    sv('rect', { x: -24, y: -12, width: 34, height: 4, fill: '#f6c21a' }, tr); for (const x of [-18, -2, 16]) sv('circle', { cx: x, cy: 2, r: 6, fill: '#2b1d14', stroke: '#888', 'stroke-width': 1.5 }, tr); sv('circle', { class: 'smoke', cx: -18, cy: -40, r: 6, fill: '#ddd', opacity: 0.8 }, tr);
    placeTrain();
  }
  function placeTrain() { const tr = $('#train'); if (!tr || !path) return; const L = path.getTotalLength(), p = path.getPointAtLength(Math.max(0, Math.min(L, trainAt))), q = path.getPointAtLength(Math.max(0, Math.min(L, trainAt + 2))), a = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI; tr.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ',' + (p.y - 4).toFixed(1) + ') rotate(' + a.toFixed(1) + ')'); }

  // ---------- cards ----------
  const cards = {};
  function stars(n, icon) { let s = ''; for (let i = 0; i < 5; i++) s += '<i class="' + (i < n ? 'on' : '') + '">' + icon + '</i>'; return s; }
  function topRec(g) { return g.recs.slice().sort((a, b) => b[1] - a[1])[0]; }
  function buildGrid() {
    const grid = $('#grid');
    D.GAMES.forEach(g => {
      const r = topRec(g), cr = D.CRITICS[r[0]], card = el('article', 'card');
      card.innerHTML = '<button class="card-open" aria-label="Open ' + esc(g.name) + '"><canvas aria-hidden="true"></canvas><span class="play-badge">▶ Play</span></button>' +
        '<div class="card-body"><div class="card-top"><h3>' + esc(g.name) + '</h3>' + (g.local ? '<span class="local">' + esc(g.local) + '</span>' : '') + '</div>' +
        '<p class="aka">' + esc(g.aka) + '</p><div class="chips">' + (SH[g.shelf] ? '<span class="shelf-tag s-' + g.shelf + '">' + esc(SH[g.shelf].name) + '</span>' : '') + g.regions.map(id => '<span class="sign">' + esc(REG[id].en) + '</span>').join('') + g.cats.map(id => '<span class="cat" title="' + esc(CAT[id].name) + '">' + CAT[id].emoji + '</span>').join('') + '</div>' +
        '<div class="meters"><span title="Friendship damage">' + stars(g.stats.damage, '💔') + '</span><span title="Nani advantage">' + stars(g.stats.nani, '👵') + '</span></div>' +
        '<p class="pick"><span class="av" style="background:' + cr.color + '">' + cr.emoji + '</span><span><b>' + esc(cr.name) + ' ' + r[1] + '/10</b> ' + esc(r[2]) + '</span></p></div>';
      card.querySelector('.card-open').addEventListener('click', () => openGame(g.id)); card.querySelector('.pick').addEventListener('click', () => openGame(g.id));
      $('#grid').appendChild(card); const cv = card.querySelector('canvas'); cards[g.id] = { el: card, L: addLive(cv, g.id, 1.6) }; if (io) io.observe(cv); else cards[g.id].L.on = true;
    });
    requestAnimationFrame(() => live.forEach(l => sizeCanvas(l.cv)));
  }
  const EMPTY = ['No game is this specific. Try fewer opinions.', 'Even Sharma Uncle could not find a game that fits. Loosen a filter.', 'Zero matches. Nani suggests you simply talk to each other.'];
  function apply() {
    let n = 0; D.GAMES.forEach(g => { const ok = (!F.shelf || g.shelf === F.shelf) && (!F.cat || g.cats.includes(F.cat)) && (!F.region || g.regions.includes(F.region)) && g.stats.damage <= F.drama; cards[g.id].el.classList.toggle('hide', !ok); if (ok) n++; });
    const parts = []; if (F.shelf) parts.push('📚 ' + SH[F.shelf].name); if (F.cat) parts.push(CAT[F.cat].emoji + ' ' + CAT[F.cat].name); if (F.region) parts.push('🚉 ' + REG[F.region].en); if (F.drama < 5) parts.push('drama up to "' + D.DRAMA[F.drama] + '"');
    $('#filterText').innerHTML = n ? '<b>' + n + ' game' + (n > 1 ? 's' : '') + '</b> ' + (parts.length ? 'for ' + esc(parts.join(' · ')) : 'on the menu') + '. ' + esc(n > 8 ? 'Nani is pleased.' : n > 3 ? 'A tidy shortlist.' : 'Slim pickings, strong opinions.') : esc(pick(EMPTY));
    $('#clear').hidden = !parts.length; $('#empty').hidden = n > 0;
  }
  function buildShelves() {
    const bar = $('#shelves'); if (!bar || !D.SHELVES) return; bar.innerHTML = '';
    [{ id: null, name: 'Whole cupboard', line: 'Every game we have' }].concat(D.SHELVES).forEach(sh => {
      const n = D.GAMES.filter(g => !sh.id || g.shelf === sh.id).length, b = el('button', 'shelf-btn' + (F.shelf === sh.id ? ' on' : ''), '<b>' + esc(sh.name) + ' <span class="n">' + n + '</span></b><small>' + esc(sh.line) + '</small>');
      b.setAttribute('aria-pressed', F.shelf === sh.id); b.addEventListener('click', () => { F.shelf = sh.id; buildShelves(); apply(); }); bar.appendChild(b);
    });
  }
  function buildDrama() { const r = $('#drama'), lab = $('#dramaLabel'); const set = () => { F.drama = +r.value; lab.textContent = D.DRAMA[F.drama]; r.setAttribute('aria-valuetext', D.DRAMA[F.drama]); apply(); }; r.addEventListener('input', set); set(); }

  // ---------- the game room ----------
  const modal = $('#modal'), big = $('#big'); let room = null, banterTok = 0;
  function openGame(id) {
    const g = byId[id], toy = T[id], S = {}; toy.init(S); room = { id: id, g: g, toy: toy, S: S };
    $('#mName').textContent = g.name; $('#mLocal').textContent = g.local || ''; $('#mMeta').innerHTML = esc(g.aka) + ' · ' + g.players[0] + (g.players[1] > g.players[0] ? '–' + g.players[1] : '') + ' players · about ' + (g.mins >= 120 ? Math.round(g.mins / 60) + ' hours' : g.mins + ' minutes') + ' · ' + g.regions.map(r => REG[r].en.toLowerCase()).join(', ');
    $('#mHint').textContent = g.hint;
    const act = $('#mActions'); act.innerHTML = ''; (toy.actions || []).forEach(a => { const b = el('button', 'btn', esc(a.label)); b.addEventListener('click', () => a.fn(room.S)); act.appendChild(b); });
    $('#mRecs').innerHTML = g.recs.map(r => { const c = D.CRITICS[r[0]]; return '<div class="rec"><span class="av" style="background:' + c.color + '">' + c.emoji + '</span><div><b>' + esc(c.name) + '</b> <span class="score">' + r[1] + '/10</span><p>' + esc(r[2]) + '</p></div></div>'; }).join('');
    $('#mStats').innerHTML = D.STATS.map(s => '<div class="stat"><span>' + s[2] + ' ' + esc(s[1]) + '</span><span class="bar"><i style="width:' + g.stats[s[0]] * 20 + '%"></i></span></div>').join('');
    $('#mFacts').innerHTML = g.facts.map(f => '<li>' + esc(f) + '</li>').join('') + (g.src && g.src.length ? '<li class="src">Sources: ' + g.src.map(u => '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(/^https?:/.test(u) ? u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] : 'print-and-play deck') + '</a>').join(', ') + '</li>' : '');
    $('#mCats').innerHTML = g.cats.map(c => '<span class="tag">' + CAT[c].emoji + ' ' + esc(CAT[c].name) + '</span>').join('');
    if (modal.showModal) modal.showModal(); else modal.setAttribute('open', ''); document.body.classList.add('locked');
    requestAnimationFrame(() => { sizeCanvas(big); paint(big, toy, S); }); runBanter();
    try { history.replaceState(null, '', '#game=' + id); } catch (e) { }
  }
  function closeGame() { room = null; banterTok++; if (modal.close) modal.close(); else modal.removeAttribute('open'); document.body.classList.remove('locked'); try { history.replaceState(null, '', '#games'); } catch (e) { } }
  $('#mClose').addEventListener('click', closeGame); modal.addEventListener('cancel', e => { e.preventDefault(); closeGame(); }); modal.addEventListener('click', e => { if (e.target === modal) closeGame(); });
  function runBanter() {
    const tok = ++banterTok, box = $('#mBanter'), lines = room.g.banter; box.innerHTML = ''; let i = 0;
    const step = () => { if (tok !== banterTok || i >= lines.length) return; const ln = lines[i++], c = D.CRITICS[ln[0]], side = ['pinky', 'bunty', 'dev'].includes(ln[0]) ? 'r' : 'l';
      const row = el('div', 'msg ' + side, '<span class="av" style="background:' + c.color + '">' + c.emoji + '</span><div class="bubble"><b>' + esc(c.name) + '</b><span class="typing">···</span></div>'); box.appendChild(row); box.scrollTop = box.scrollHeight;
      setTimeout(() => { if (tok !== banterTok) return; row.querySelector('.typing').outerHTML = '<p>' + esc(ln[1]) + '</p>'; box.scrollTop = box.scrollHeight; setTimeout(step, reduce ? 200 : 650); }, reduce ? 100 : 700 + ln[1].length * 12); };
    step();
  }
  $('#mReplay').addEventListener('click', runBanter);
  const vpt = e => { const r = big.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 600, (e.clientY - r.top) / r.height * 400]; };
  big.addEventListener('pointerdown', e => { if (!room) return; const [x, y] = vpt(e); if (room.toy.down) { big.setPointerCapture(e.pointerId); room.toy.down(room.S, x, y); } else if (room.toy.click) room.toy.click(room.S, x, y); });
  big.addEventListener('pointermove', e => { if (room && room.toy.move) { const [x, y] = vpt(e); room.toy.move(room.S, x, y); } });
  big.addEventListener('pointerup', e => { if (room && room.toy.up) room.toy.up(room.S); });
  big.addEventListener('keydown', e => { if (room && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const a = room.toy.actions && room.toy.actions[0]; if (a) a.fn(room.S); } });

  // ---------- Versus ----------
  const W = {
    nani: g => g.stats.nani * 2 + (g.cats.includes('powercut') ? 3 : 0) + (g.cats.includes('nani') ? 2 : 0),
    sharma: g => g.stats.rules * 2 + (g.cats.includes('lawyer') ? 3 : 0),
    pinky: g => g.stats.damage * 2 + (g.cats.includes('enders') ? 3 : 0),
    bunty: g => (g.cats.includes('hostel') ? 4 : 0) + (g.cats.includes('berth') ? 2 : 0) + g.stats.chai - (g.mins > 90 ? 3 : 0),
    iyer: g => (g.cats.includes('royal') ? 4 : 0) + (g.cats.includes('brain') ? 2 : 0) + (g.regions.includes('everywhere') ? 0 : 1),
    dev: g => (g.cats.includes('brain') ? 3 : 0) + g.stats.rules * 0.5 + (g.players[1] >= 4 ? 1 : 0) + (['business', 'catan', 'chess', 'splendor', 'chaigaram', 'shasn'].includes(g.id) ? 3 : 0)
  };
  const SAY = {
    nani: (w, l) => w + '. I can beat all of you at it without my glasses.', sharma: (w, l) => w + ', on a technicality. ' + l + ' has a loophole I will not discuss.',
    pinky: (w, l) => w + '. More captures, more tears, more me.', bunty: (w, l) => w + '. Can I play it at 3 AM on a mattress? Then yes.',
    iyer: (w, l) => w + '. Older, wiser, and better footnoted than ' + l + '.', dev: (w, l) => w + '. Better unit economics than ' + l + '.'
  };
  function buildVersus() {
    const a = $('#vsA'), b = $('#vsB'); D.GAMES.forEach(g => { a.add(new Option(g.name, g.id)); b.add(new Option(g.name, g.id)); }); a.value = 'ludo'; b.value = 'chess';
    $('#vsSwap').addEventListener('click', () => { const t = a.value; a.value = b.value; b.value = t; });
    $('#vsGo').addEventListener('click', () => {
      const A = byId[a.value], B = byId[b.value], out = $('#vsOut'); out.innerHTML = '';
      if (A === B) { out.innerHTML = '<p class="verdict">Pick two different games. Even Sharma Uncle needs an opponent.</p>'; return; }
      let va = 0, vb = 0; const rows = Object.keys(D.CRITICS).map(k => { const sa = W[k](A), sb = W[k](B), c = D.CRITICS[k]; let line; if (Math.abs(sa - sb) < 0.6) line = 'Refuses to choose between ' + A.name + ' and ' + B.name + '. Asks for chai instead.'; else if (sa > sb) { va++; line = SAY[k](A.name, B.name); } else { vb++; line = SAY[k](B.name, A.name); } return { c: c, line: line, w: Math.abs(sa - sb) < 0.6 ? 0 : sa > sb ? 1 : 2 }; });
      rows.forEach((r, i) => { const d = el('div', 'vote v' + r.w, '<span class="av" style="background:' + r.c.color + '">' + r.c.emoji + '</span><div><b>' + esc(r.c.name) + '</b><p>' + esc(r.line) + '</p></div>'); d.style.animationDelay = (reduce ? 0 : i * 0.35) + 's'; out.appendChild(d); });
      const v = el('p', 'verdict', va === vb ? 'A ' + va + '–' + vb + ' tie. The family plays both, and nobody speaks at dinner.' : '<b>' + esc((va > vb ? A : B).name) + '</b> wins ' + Math.max(va, vb) + '–' + Math.min(va, vb) + '. ' + esc((va > vb ? B : A).name) + ' fans have left the group chat.');
      v.style.animationDelay = (reduce ? 0 : rows.length * 0.35) + 's'; out.appendChild(v);
    });
  }

  // ---------- Settle it ----------
  function buildSettle() {
    const pl = $('#sPlayers'), lab = $('#sPlayersLab'); pl.addEventListener('input', () => { lab.textContent = pl.value + (pl.value === '1' ? ' (just you)' : pl.value === '8' ? ' (the whole khandaan)' : ''); }); pl.dispatchEvent(new Event('input'));
    const box = $('#cowries'); for (let i = 0; i < 6; i++) box.appendChild(el('span', 'cw'));
    $('#sGo').addEventListener('click', () => {
      const n = +pl.value, nani = $('#sNani').checked, cut = $('#sCut').checked, peace = $('#sPeace').checked, tm = +$('#sTime').value, out = $('#sOut');
      let c = D.GAMES.filter(g => n >= g.players[0] && n <= g.players[1] && (!cut || g.cats.includes('powercut')) && (!peace || g.stats.damage <= 2) && g.mins <= tm);
      box.classList.remove('throw'); void box.offsetWidth; box.classList.add('throw'); box.querySelectorAll('.cw').forEach(e => e.classList.toggle('up', Math.random() < 0.5));
      out.innerHTML = '<p class="muted">The cowries are deciding…</p>';
      setTimeout(() => {
        if (!c.length) { out.innerHTML = '<p class="verdict">' + esc(n === 1 ? 'One player? Play chess against your reflection. It will also blame the lighting.' : pick(['Nothing fits. Nani suggests antakshari. It needs no board.', 'No game survives these conditions. Try a longer evening or more relatives.'])) + '</p>'; return; }
        const pool = []; c.forEach(g => { const w = 1 + (nani ? g.stats.nani * 2 : 0) + (peace ? 3 - g.stats.damage : 0); for (let i = 0; i < w; i++) pool.push(g); }); const g = pick(pool), r = pick(g.recs), cr = D.CRITICS[r[0]];
        out.innerHTML = '<div class="result"><div><p class="muted">Tonight you are playing</p><h3>' + esc(g.name) + '</h3><p class="quote"><span class="av" style="background:' + cr.color + '">' + cr.emoji + '</span><span><b>' + esc(cr.name) + ':</b> ' + esc(r[2]) + '</span></p></div><button class="btn big" id="sOpen">Open the board</button></div>';
        $('#sOpen').addEventListener('click', () => openGame(g.id));
      }, reduce ? 50 : 1100);
    });
  }
  function buildPanel() {
    $('#critics').innerHTML = Object.keys(D.CRITICS).map(k => { const c = D.CRITICS[k], fav = D.GAMES.slice().sort((a, b) => W[k](b) - W[k](a))[0]; return '<article class="critic"><span class="av big" style="background:' + c.color + '">' + c.emoji + '</span><h3>' + esc(c.name) + '</h3><p>' + esc(c.bio) + '</p><p class="muted">Loves: ' + esc(c.loves) + '</p><button class="link" data-g="' + fav.id + '">Favourite: ' + esc(fav.name) + ' →</button></article>'; }).join('');
    $('#critics').querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => openGame(b.dataset.g)));
  }

  // ---------- the loop ----------
  let last = performance.now(), acc = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; acc += dt;
    if (heroL) { heroT += dt; if (heroT > 9 && !reduce) heroNext(); }
    if (trainAt !== trainTo) { const d = trainTo - trainAt; trainAt += Math.sign(d) * Math.min(Math.abs(d), dt * 260); placeTrain(); }
    if (room) { room.toy.update && room.toy.update(room.S, dt); paint(big, room.toy, room.S); }
    if (acc >= 1 / 30) { const step = acc; acc = 0;
      for (const L of live) { if (!L.on || (cards[L.id] && cards[L.id].el.classList.contains('hide') && L !== heroL)) continue; if (room && L !== heroL) continue; const toy = T[L.id]; if (!reduce) { toy.update && toy.update(L.S, step); L.acc += step; if (L.acc > L.every) { L.acc = 0; toy.auto && toy.auto(L.S); } } if (L.cv.width < 10) sizeCanvas(L.cv); paint(L.cv, toy, L.S); } }
    requestAnimationFrame(frame);
  }

  buildThali(); buildRail(); trainAt = trainTo = stops[2]; placeTrain(); buildGrid(); buildShelves(); buildDrama(); buildVersus(); buildSettle(); buildPanel(); heroNext(); apply();
  $('#clear').addEventListener('click', () => { F.cat = null; F.region = null; F.shelf = null; buildShelves(); $('#drama').value = 5; $('#drama').dispatchEvent(new Event('input')); buildThali(); buildRail(); apply(); });
  $('#surprise').addEventListener('click', () => openGame(pick(D.GAMES).id));
  window.addEventListener('resize', () => { live.forEach(l => sizeCanvas(l.cv)); if (room) sizeCanvas(big); });
  const m = location.hash.match(/game=(\w+)/); if (m && byId[m[1]]) openGame(m[1]);
  requestAnimationFrame(frame);
})();
