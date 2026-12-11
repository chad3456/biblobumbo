/* Chaal: one small playable board per game. Every toy draws into a 600 x 400 virtual space:
   the board on the left (0-390) and a score panel on the right (400-592). */
window.TOYS = (function () {
  'use strict';
  const TAU = Math.PI * 2;
  const C = { ink: '#2b1d14', paper: '#fbf3e2', cream: '#fff8ea', red: '#d6402e', yellow: '#f2b630', green: '#2f9e5b', blue: '#2f6fd1', teal: '#1f8a83', maroon: '#8c2433', gold: '#e8b030' };
  const PC = [C.red, C.green, C.yellow, C.blue];
  const NAMES = ['You', 'Pinky Didi', 'Bunty Bhai', 'Nani'];
  const FONT = '"Baloo 2", "Chaal Deva", system-ui, sans-serif';
  const ri = n => Math.floor(Math.random() * n), pick = a => a[ri(a.length)], ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- drawing helpers ----------
  function rr(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = lw || 2; c.strokeStyle = stroke; c.stroke(); } }
  function circ(c, x, y, r, fill, stroke, lw) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = lw || 2; c.strokeStyle = stroke; c.stroke(); } }
  function line(c, x1, y1, x2, y2, w, col) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.stroke(); }
  function txt(c, s, x, y, size, col, al, wt) { c.font = (wt || 700) + ' ' + size + 'px ' + FONT; c.textAlign = al || 'center'; c.textBaseline = 'middle'; c.fillStyle = col || C.ink; c.fillText(s, x, y); }
  function wrap(c, s, x, y, mw, lh, size, col) { c.font = '600 ' + size + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'top'; c.fillStyle = col || C.ink; let ln = '', yy = y; for (const w of String(s).split(' ')) { const t = ln ? ln + ' ' + w : w; if (c.measureText(t).width > mw && ln) { c.fillText(ln, x, yy); ln = w; yy += lh; } else ln = t; } if (ln) c.fillText(ln, x, yy); return yy + lh; }
  function token(c, x, y, r, col) { circ(c, x, y + r * 0.3, r, 'rgba(0,0,0,0.25)'); circ(c, x, y, r, col, C.ink, 2); circ(c, x - r * 0.3, y - r * 0.32, r * 0.34, 'rgba(255,255,255,0.6)'); }
  function wood(c, x, y, w, h, r) { const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#e6b673'); g.addColorStop(1, '#c4863f'); rr(c, x, y, w, h, r == null ? 14 : r, g, C.ink, 3); c.save(); c.globalAlpha = 0.13; for (let i = 0; i < 12; i++) { const yy = y + (i + 0.5) * h / 12; c.beginPath(); c.moveTo(x + 8, yy); c.bezierCurveTo(x + w * 0.3, yy + 5, x + w * 0.7, yy - 5, x + w - 8, yy + 2); c.strokeStyle = '#5a3416'; c.lineWidth = 2; c.stroke(); } c.restore(); }
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  function die(c, x, y, s, n, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); rr(c, -s / 2, -s / 2, s, s, s * 0.2, '#fffdf6', C.ink, 2); for (const p of PIPS[n] || []) circ(c, p[0] * s * 0.26, p[1] * s * 0.26, s * 0.09, n === 1 ? C.red : C.ink); c.restore(); }
  function cowrie(c, x, y, s, up, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); c.beginPath(); c.ellipse(0, 0, s, s * 0.66, 0, 0, TAU); c.fillStyle = up ? '#fff4dc' : '#e2c493'; c.fill(); c.lineWidth = 2; c.strokeStyle = C.ink; c.stroke(); if (up) { c.beginPath(); c.moveTo(-s * 0.72, 0); c.quadraticCurveTo(0, -s * 0.1, s * 0.72, 0); c.lineWidth = 2.5; c.stroke(); for (let i = -3; i <= 3; i++) { line(c, i * s * 0.19, -s * 0.06, i * s * 0.19, -s * 0.22, 1.4, C.ink); line(c, i * s * 0.19, s * 0.06, i * s * 0.19, s * 0.2, 1.4, C.ink); } } else { c.beginPath(); c.ellipse(-s * 0.15, -s * 0.12, s * 0.45, s * 0.25, -0.3, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fill(); } c.restore(); }
  function cross(c, x, y, s, col) { line(c, x - s, y - s, x + s, y + s, 2.5, col || C.ink); line(c, x + s, y - s, x - s, y + s, 2.5, col || C.ink); }
  function star(c, x, y, r, col) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 1.5; c.strokeStyle = C.ink; c.stroke(); }
  // the right-hand score panel shared by every toy
  function panel(c, o) {
    rr(c, 400, 8, 192, 384, 14, C.cream, C.ink, 2); txt(c, o.title, 496, 30, 18, C.ink); line(c, 416, 46, 576, 46, 2, C.gold); let y = 66;
    for (const r of o.rows || []) { if (r.active) rr(c, 408, y - 12, 176, 24, 8, 'rgba(242,182,48,0.38)'); circ(c, 421, y, 7, r.col, C.ink, 1.5); txt(c, r.label, 434, y + 1, 14, C.ink, 'left', 600); if (r.val != null) txt(c, String(r.val), 582, y + 1, 14, C.ink, 'right', 700); y += 26; }
    if (o.draw) y = o.draw(c, y) || y; if (o.msg) wrap(c, o.msg, 496, y + 6, 172, 18, 14);
  }
  const tossBox = (c, y, h) => rr(c, 412, y, 168, h || 58, 10, '#f6e7c8', C.ink, 1.5);
  function drawDice(c, th, y, tt) { tossBox(c, y); const k = Math.max(0, 1 - tt * 2.5); th.d.forEach((d, i) => die(c, 496 + (i - (th.d.length - 1) / 2) * 52, y + 29, 34, k > 0 ? 1 + ri(6) : d, k * 3)); return y + 66; }
  function drawCowries(c, th, y, tt) { tossBox(c, y); const k = Math.max(0, 1 - tt * 2.5), n = th.ups.length, sp = 158 / n; th.ups.forEach((u, i) => cowrie(c, 420 + sp * (i + 0.5), y + 29 - k * 18 * Math.sin(i + tt * 30), Math.min(15, sp * 0.42), k > 0 ? Math.random() < 0.5 : u, (i % 2 ? 0.4 : -0.3) + k * 4)); return y + 66; }

  // ---------- a generic race engine: Ludo, Pachisi, Moksha Patam, Chowka Bhara, Business ----------
  const CAPS = ['A cut B. B is now "just taking a break".', 'A sent B home. B demands a recount.', 'A captured B. The family WhatsApp goes silent.', 'A knocked B out. Somewhere a cousin gasps.'];
  function race(cfg) {
    const names = cfg.names || NAMES, cols = cfg.colors || PC;
    const T = {
      init(S) { S.n = names.length; S.pos = Array(S.n).fill(cfg.start == null ? -1 : cfg.start); S.turn = 0; S.phase = 'idle'; S.left = 0; S.timer = 0; S.msg = cfg.hello; S.th = null; S.tt = 9; S.done = -1; S.slide = null; S.extra = false; if (cfg.setup) cfg.setup(S); },
      update(S, dt) {
        S.tt += dt; if (S.slide) { S.slide.t += dt; if (S.slide.t > 0.6) S.slide = null; }
        if (S.phase === 'moving') { S.timer += dt; if (S.timer >= 0.15) { S.timer = 0; const p = S.turn; S.pos[p] = cfg.loop ? (S.pos[p] + 1) % cfg.len : S.pos[p] + 1; S.left--; if (cfg.onStep) cfg.onStep(S, p); if (S.left <= 0) T.land(S); } }
        else if (S.phase === 'wait') { S.timer += dt; if (S.timer >= (S.done >= 0 ? 3 : 0.65)) { S.timer = 0; if (S.done >= 0) { T.init(S); return; } S.phase = 'idle'; if (S.turn !== 0) T.roll(S); } }
      },
      roll(S) {
        if (S.phase !== 'idle') return; const p = S.turn;
        if (cfg.pre) { const m = cfg.pre(S, p, names); if (m) { S.msg = m; T.next(S); return; } }
        const th = cfg.toss(); S.th = th; S.tt = 0; const n = th.n; S.extra = !!(cfg.again && cfg.again(n));
        if (S.pos[p] < 0) { if (cfg.enter(n)) { S.pos[p] = 0; S.msg = names[p] + ' threw ' + th.label + ' and is in.'; S.phase = 'wait'; S.timer = 0; if (!S.extra) S.turn = (S.turn + 1) % S.n; S.extra = false; return; } S.msg = names[p] + ' threw ' + th.label + '. ' + cfg.need; T.next(S); return; }
        if (!cfg.loop && S.pos[p] + n > cfg.len - 1) { S.msg = names[p] + ' threw ' + th.label + ' but needs an exact throw. Sulks.'; S.extra = false; T.next(S); return; }
        S.left = n; S.phase = 'moving'; S.timer = 0; S.msg = names[p] + ' threw ' + th.label + '.';
      },
      land(S) {
        const p = S.turn; let m = '';
        if (!cfg.loop && S.pos[p] >= cfg.len - 1) { S.done = p; S.msg = p === 0 ? 'You made it home! The panel demands a recount.' : names[p] + ' made it home first. Nobody claps.'; S.phase = 'wait'; S.timer = 0; return; }
        if (cfg.capture) { const k = cfg.key(p, S.pos[p]); if (k && !(cfg.safe && cfg.safe.has(k))) for (let q = 0; q < S.n; q++) if (q !== p && S.pos[q] >= 0 && cfg.key(q, S.pos[q]) === k) { S.pos[q] = -1; m += ' ' + pick(CAPS).replace('A', names[p]).replace(/B/g, names[q]); if (cfg.captureAgain) S.extra = true; } }
        if (cfg.onLand) { const r = cfg.onLand(S, p, names); if (r) m += ' ' + r; }
        S.msg += m; if (S.done >= 0 || S.extra) { S.extra = false; S.phase = 'wait'; S.timer = 0; return; } T.next(S);
      },
      next(S) { S.turn = (S.turn + 1) % S.n; S.phase = 'wait'; S.timer = 0; },
      click(S) { if (S.turn === 0 && S.phase === 'idle') T.roll(S); },
      auto(S) { if (S.turn === 0 && S.phase === 'idle') T.roll(S); },
      actions: [{ label: cfg.btn || 'Roll', fn: S => T.click(S) }],
      draw(c, S) {
        cfg.board(c, S); const groups = {};
        for (let p = 0; p < S.n; p++) { let xy = S.pos[p] < 0 ? cfg.base(p) : cfg.cell(p, S.pos[p]); if (S.slide && S.slide.p === p) { const a = cfg.cell(p, S.slide.from), b = cfg.cell(p, S.slide.to), u = ease(S.slide.t / 0.6); xy = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; } const k = Math.round(xy[0]) + ',' + Math.round(xy[1]); (groups[k] = groups[k] || []).push([p, xy]); }
        for (const k in groups) { const g = groups[k]; g.forEach((e, i) => { const p = e[0], xy = e[1], off = g.length > 1 ? (i - (g.length - 1) / 2) * 7 : 0, hop = S.phase === 'moving' && p === S.turn ? -Math.abs(Math.sin(S.timer / 0.15 * Math.PI)) * 8 : 0; token(c, xy[0] + off, xy[1] + hop - off * 0.3, cfg.tr || 9, cols[p]); }); }
        panel(c, { title: cfg.title, rows: names.map((nm, p) => ({ col: cols[p], label: nm, val: cfg.val ? cfg.val(S, p) : null, active: p === S.turn })), draw: (c, y) => S.th ? cfg.drawToss(c, S.th, y + 4, S.tt) : y + 4, msg: S.msg });
      }
    };
    return T;
  }
  const dieToss = (k) => () => { const d = Array.from({ length: k }, () => 1 + ri(6)), n = d.reduce((a, b) => a + b, 0); return { n: n, d: d, label: k > 1 ? d.join(' + ') : 'a ' + n }; };

  // ---------- Ludo ----------
  function ludo() {
    const cs = 25, o = 8, X = (c, r) => [o + c * cs + cs / 2, o + r * cs + cs / 2], track = [];
    for (let c = 1; c <= 5; c++) track.push([c, 6]); for (let r = 5; r >= 0; r--) track.push([6, r]); track.push([7, 0]); for (let r = 0; r <= 5; r++) track.push([8, r]); for (let c = 9; c <= 14; c++) track.push([c, 6]); track.push([14, 7]); track.push([14, 8]);
    for (let c = 13; c >= 9; c--) track.push([c, 8]); for (let r = 9; r <= 14; r++) track.push([8, r]); track.push([7, 14]); track.push([6, 14]); for (let r = 13; r >= 9; r--) track.push([6, r]); for (let c = 5; c >= 0; c--) track.push([c, 8]); track.push([0, 7]); track.push([0, 6]);
    const home = [[1, 2, 3, 4, 5].map(c => [c, 7]), [1, 2, 3, 4, 5].map(r => [7, r]), [13, 12, 11, 10, 9].map(c => [c, 7]), [13, 12, 11, 10, 9].map(r => [7, r])];
    const P = [0, 1, 2, 3].map(p => { const a = []; for (let i = 0; i <= 50; i++) a.push(track[(13 * p + i) % 52]); return a.concat(home[p], [[7, 7]]).map(q => X(q[0], q[1])); });
    const idx = (p, i) => (13 * p + i) % 52, SAFE = new Set([0, 8, 13, 21, 26, 34, 39, 47].map(String)), BASE = [[3, 3], [12, 3], [12, 12], [3, 12]];
    return race({ title: 'Ludo', len: 57, hello: 'Roll a six to come out. Pinky Didi is already smiling.', toss: dieToss(1), drawToss: drawDice, enter: n => n === 6, again: n => n === 6, need: 'Needs a six to come out.', capture: true, captureAgain: true, safe: SAFE,
      key: (p, i) => i <= 50 ? String(idx(p, i)) : null, cell: (p, i) => P[p][i], base: p => [o + BASE[p][0] * cs, o + BASE[p][1] * cs],
      board(c) {
        rr(c, o - 4, o - 4, cs * 15 + 8, cs * 15 + 8, 10, '#fffdf6', C.ink, 3);
        BASE.forEach((b, p) => { rr(c, o + (b[0] - 3) * cs, o + (b[1] - 3) * cs, cs * 6, cs * 6, 8, PC[p], C.ink, 2); rr(c, o + (b[0] - 2) * cs, o + (b[1] - 2) * cs, cs * 4, cs * 4, 10, '#fffdf6', C.ink, 2); });
        track.forEach((q, i) => { const st = [0, 13, 26, 39].indexOf(i); rr(c, o + q[0] * cs, o + q[1] * cs, cs, cs, 0, st >= 0 ? PC[st] : '#fffdf6', 'rgba(43,29,20,0.5)', 1); if (i % 13 === 8) star(c, o + q[0] * cs + cs / 2, o + q[1] * cs + cs / 2, 8, '#f2e1b8'); });
        home.forEach((h, p) => h.forEach(q => rr(c, o + q[0] * cs, o + q[1] * cs, cs, cs, 0, PC[p], 'rgba(43,29,20,0.5)', 1)));
        const m = [o + 7.5 * cs, o + 7.5 * cs], k = [[6, 6], [9, 6], [9, 9], [6, 9]].map(q => [o + q[0] * cs, o + q[1] * cs]), tri = [[k[3], k[0]], [k[0], k[1]], [k[1], k[2]], [k[2], k[3]]];
        tri.forEach((t, p) => { c.beginPath(); c.moveTo(t[0][0], t[0][1]); c.lineTo(t[1][0], t[1][1]); c.lineTo(m[0], m[1]); c.closePath(); c.fillStyle = PC[p]; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 1.5; c.stroke(); });
      } });
  }
  // ---------- Pachisi ----------
  function pachisi() {
    const cs = 20, o = 5, X = (c, r) => [o + c * cs + cs / 2, o + r * cs + cs / 2], loop = [];
    for (let r = 11; r <= 18; r++) loop.push([8, r]); loop.push([9, 18]); for (let r = 18; r >= 11; r--) loop.push([10, r]);
    for (let c = 11; c <= 18; c++) loop.push([c, 10]); loop.push([18, 9]); for (let c = 18; c >= 11; c--) loop.push([c, 8]);
    for (let r = 7; r >= 0; r--) loop.push([10, r]); loop.push([9, 0]); for (let r = 0; r <= 7; r++) loop.push([8, r]);
    for (let c = 7; c >= 0; c--) loop.push([c, 8]); loop.push([0, 9]); for (let c = 0; c <= 7; c++) loop.push([c, 10]);
    const mid = [[17, 16, 15, 14, 13, 12, 11].map(r => [9, r]), [17, 16, 15, 14, 13, 12, 11].map(c => [c, 9]), [1, 2, 3, 4, 5, 6, 7].map(r => [9, r]), [1, 2, 3, 4, 5, 6, 7].map(c => [c, 9])];
    const P = [0, 1, 2, 3].map(p => { const a = []; for (let i = 0; i < 68; i++) a.push(loop[(17 * p + 8 + i) % 68]); return a.concat(mid[p], [[9, 9]]).map(q => X(q[0], q[1])); });
    const key = q => q[0] + ',' + q[1], SAFE = new Set(); for (let a = 0; a < 4; a++) for (const d of [5, 8, 11]) SAFE.add(key(loop[17 * a + d]));
    const lp = [0, 1, 2, 3].map(p => { const a = []; for (let i = 0; i < 68; i++) a.push(key(loop[(17 * p + 8 + i) % 68])); return a; });
    return race({ title: 'Pachisi', len: 76, tr: 8, hello: 'Throw the cowries. A grace throw (6, 10 or 25) lets you enter.', btn: 'Throw cowries',
      toss() { const ups = Array.from({ length: 6 }, () => Math.random() < 0.5), k = ups.filter(Boolean).length, n = k === 0 ? 25 : k === 1 ? 10 : k; return { n: n, ups: ups, label: k + ' up (' + n + (n === 25 ? ', pachchis!' : '') + ')' }; },
      drawToss: drawCowries, enter: n => n === 6 || n === 10 || n === 25, again: n => n === 6 || n === 10 || n === 25, need: 'Needs a grace throw: 6, 10 or 25.', capture: true, safe: SAFE,
      key: (p, i) => i < 68 ? lp[p][i] : null, cell: (p, i) => P[p][i], base: p => { const m = X(9, 9); return [m[0] + [-1, 1, 1, -1][p] * 14, m[1] + [1, 1, -1, -1][p] * 14]; },
      board(c) {
        c.fillStyle = '#f3e2c0'; c.fillRect(0, 0, 392, 392);
        const arm = (x, y, w, h) => rr(c, o + x * cs, o + y * cs, w * cs, h * cs, 4, C.maroon, C.ink, 2.5); arm(8, 0, 3, 8); arm(8, 11, 3, 8); arm(0, 8, 8, 3); arm(11, 8, 8, 3);
        for (const q of loop.concat(...mid)) rr(c, o + q[0] * cs + 1, o + q[1] * cs + 1, cs - 2, cs - 2, 2, '#b23a3f', 'rgba(255,220,160,0.55)', 1);
        for (const k of SAFE) { const q = k.split(',').map(Number), xy = X(q[0], q[1]); cross(c, xy[0], xy[1], 6, C.gold); }
        rr(c, o + 8 * cs, o + 8 * cs, 3 * cs, 3 * cs, 4, C.gold, C.ink, 2.5); const m = X(9, 9); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; c.beginPath(); c.ellipse(m[0] + Math.cos(a) * 12, m[1] + Math.sin(a) * 12, 9, 4, a, 0, TAU); c.fillStyle = i % 2 ? C.red : C.green; c.fill(); } circ(c, m[0], m[1], 7, C.cream, C.ink, 1.5);
      } });
  }
  // ---------- Moksha Patam ----------
  function moksha() {
    const cs = 37, o = 10, SN = { 97: [21, 'Pride'], 87: [52, 'Greed'], 62: [19, 'Anger'], 54: [34, 'Lies'], 93: [73, 'Envy'], 46: [16, 'Sloth'] }, LA = { 4: [25, 'Generosity'], 13: [46, 'Faith'], 33: [49, 'Knowledge'], 42: [63, 'Kindness'], 50: [69, 'Patience'], 74: [92, 'Devotion'] };
    const sq = s => { const r = Math.floor((s - 1) / 10), cc = r % 2 === 0 ? (s - 1) % 10 : 9 - (s - 1) % 10; return [o + cc * cs + cs / 2, o + (9 - r) * cs + cs / 2]; };
    return race({ title: 'Moksha Patam', names: ['You', 'Nani'], colors: [C.red, C.blue], len: 100, start: 0, tr: 10, hello: 'Climb the virtues, avoid the vices. Square 100 is moksha.', toss: dieToss(1), drawToss: drawDice,
      cell: (p, i) => sq(i + 1), base: () => sq(1), enter: () => true,
      onLand(S, p, names) { const s = S.pos[p] + 1; if (SN[s]) { S.slide = { p: p, from: S.pos[p], to: SN[s][0] - 1, t: 0 }; S.pos[p] = SN[s][0] - 1; return 'Snake of ' + SN[s][1] + '! Down to ' + SN[s][0] + '. ' + (p === 0 ? 'Nani says "I told you."' : 'Nani blames the die.'); } if (LA[s]) { S.slide = { p: p, from: S.pos[p], to: LA[s][0] - 1, t: 0 }; S.pos[p] = LA[s][0] - 1; return 'Ladder of ' + LA[s][1] + '! Up to ' + LA[s][0] + '.'; } return ''; },
      board(c) {
        for (let s = 1; s <= 100; s++) { const xy = sq(s); rr(c, xy[0] - cs / 2, xy[1] - cs / 2, cs, cs, 0, s % 2 ? '#fbe3b0' : '#f2c980', 'rgba(43,29,20,0.35)', 1); txt(c, String(s), xy[0] - cs / 2 + 9, xy[1] - cs / 2 + 9, 9, 'rgba(43,29,20,0.6)', 'center', 600); }
        rr(c, o, o, cs * 10, cs * 10, 4, null, C.ink, 3); const m = sq(100); txt(c, 'ॐ', m[0], m[1] + 4, 20, C.maroon);
        for (const k in LA) { const a = sq(+k), b = sq(LA[k][0]), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * 7, ny = dx / L * 7; line(c, a[0] + nx, a[1] + ny, b[0] + nx, b[1] + ny, 4, '#7a4a1c'); line(c, a[0] - nx, a[1] - ny, b[0] - nx, b[1] - ny, 4, '#7a4a1c'); for (let t = 0.12; t < 1; t += 0.16) line(c, a[0] + dx * t + nx, a[1] + dy * t + ny, a[0] + dx * t - nx, a[1] + dy * t - ny, 3, '#a8692c'); }
        for (const k in SN) { const a = sq(+k), b = sq(SN[k][0]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; c.beginPath(); c.moveTo(a[0], a[1]); c.bezierCurveTo(mx + 40, a[1] + (b[1] - a[1]) * 0.2, mx - 40, a[1] + (b[1] - a[1]) * 0.8, b[0], b[1]); c.lineWidth = 9; c.strokeStyle = C.ink; c.lineCap = 'round'; c.stroke(); c.lineWidth = 6; c.strokeStyle = C.green; c.stroke(); circ(c, a[0], a[1], 7, C.green, C.ink, 2); circ(c, a[0] + 2, a[1] - 2, 1.6, C.ink); }
      } });
  }
  // ---------- Chowka Bhara ----------
  function chowka() {
    const cs = 74, o = 8, X = (c, r) => [o + c * cs + cs / 2, o + r * cs + cs / 2];
    const base0 = [[2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [4, 1], [4, 0], [3, 0], [2, 0], [1, 0], [0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 4], [1, 3], [1, 2], [1, 1], [2, 1], [3, 1], [3, 2], [3, 3], [2, 3], [2, 2]];
    const rot = (q, k) => { let [x, y] = q; for (let i = 0; i < k; i++) [x, y] = [4 - y, x]; return [x, y]; };
    const P = [0, 1, 2, 3].map(p => base0.map(q => rot(q, p))), key = q => q[0] + ',' + q[1], SAFE = new Set(['2,4', '0,2', '2,0', '4,2', '2,2']);
    return race({ title: 'Chowka Bhara', len: 25, tr: 10, hello: 'Throw four cowries. You need a chowka (4) or bhara (8) to enter.', btn: 'Throw cowries',
      toss() { const ups = Array.from({ length: 4 }, () => Math.random() < 0.5), k = ups.filter(Boolean).length, n = k === 0 ? 8 : k; return { n: n, ups: ups, label: k === 0 ? 'bhara (8)' : k === 4 ? 'chowka (4)' : String(k) }; },
      drawToss: drawCowries, enter: n => n === 4 || n === 8, again: n => n === 4 || n === 8, need: 'Needs a chowka or a bhara.', capture: true, captureAgain: true, safe: SAFE,
      key: (p, i) => key(P[p][i]), cell: (p, i) => X(P[p][i][0], P[p][i][1]), base: p => { const xy = X(P[p][0][0], P[p][0][1]), d = [[0, 26], [-26, 0], [0, -26], [26, 0]][p]; return [xy[0] + d[0], xy[1] + d[1]]; },
      board(c) {
        c.fillStyle = '#3b3b40'; c.fillRect(0, 0, 392, 392); for (let i = 0; i < 300; i++) circ(c, Math.random() * 390, Math.random() * 390, 1, 'rgba(255,255,255,0.08)');
        for (let r = 0; r < 5; r++) for (let q = 0; q < 5; q++) rr(c, o + q * cs + 3, o + r * cs + 3, cs - 6, cs - 6, 6, null, 'rgba(255,255,255,0.85)', 2.5);
        for (const k of SAFE) { const q = k.split(',').map(Number), xy = X(q[0], q[1]); cross(c, xy[0], xy[1], 26, 'rgba(255,255,255,0.85)'); }
      } });
  }
  // ---------- Business ----------
  function business() {
    const cs = 62, o = 9, cellRC = [], T = [];
    cellRC.push([5, 5]); for (let c = 4; c >= 1; c--) cellRC.push([c, 5]); cellRC.push([0, 5]); for (let r = 4; r >= 1; r--) cellRC.push([0, r]); cellRC.push([0, 0]); for (let c = 1; c <= 4; c++) cellRC.push([c, 0]); cellRC.push([5, 0]); for (let r = 1; r <= 4; r++) cellRC.push([5, r]);
    const CITY = { 1: ['Patna', 60], 2: ['Guwahati', 60], 3: ['Indore', 100], 4: ['Lucknow', 100], 6: ['Kochi', 120], 7: ['Jaipur', 140], 8: ['Amritsar', 140], 9: ['Pune', 160], 11: ['Hyderabad', 180], 12: ['Chennai', 200], 13: ['Goa', 220], 14: ['Shimla', 220], 16: ['Kolkata', 240], 17: ['Bengaluru', 260], 18: ['Delhi', 300], 19: ['Mumbai', 350] };
    const CORNER = { 0: 'START', 5: 'Stuck at Silk Board', 10: 'Chai Break', 15: 'Shaadi Season' }, GC = ['#c9372c', '#2f9e5b', '#2f6fd1', '#e8902a'];
    const X = i => [o + cellRC[i][0] * cs + cs / 2, o + cellRC[i][1] * cs + cs / 2];
    return race({ title: 'Business', len: 20, start: 0, loop: true, tr: 9, hello: 'Roll two dice. Buy cities. Charge rent. Avoid Silk Board.', toss: dieToss(2), drawToss: drawDice, enter: () => true, val: (S, p) => '₹' + S.cash[p],
      setup(S) { S.cash = [1500, 1500, 1500, 1500]; S.owner = Array(20).fill(-1); S.skip = [false, false, false, false]; },
      pre(S, p, names) { if (S.skip[p]) { S.skip[p] = false; return names[p] + ' is still stuck at Silk Board.'; } return ''; },
      onStep(S, p) { if (S.pos[p] === 0) { S.cash[p] += 200; S.salary = true; } },
      onLand(S, p, names) {
        const i = S.pos[p]; let m = S.salary ? 'Collected ₹200 salary.' : ''; S.salary = false;
        if (i === 5) { S.skip[p] = true; return m + ' Stuck at Silk Board. Misses a turn, and possibly a wedding.'; }
        if (i === 10) return m + ' Chai break. Nothing happens. Bliss.';
        if (i === 15) { let k = 0; for (let q = 0; q < 4; q++) if (q !== p) { S.cash[q] += 50; k += 50; } S.cash[p] -= k; return m + ' Shaadi season: pays ₹50 shagun to everyone.'; }
        const ct = CITY[i]; if (!ct) return m; const own = S.owner[i];
        if (own === -1) { if (S.cash[p] >= ct[1]) { S.cash[p] -= ct[1]; S.owner[i] = p; return m + ' Bought ' + ct[0] + ' for ₹' + ct[1] + '. ' + (p === 0 ? 'Disrupt Dev calls it a land bank.' : ''); } return m + ' Cannot afford ' + ct[0] + '. Looks at it longingly.'; }
        if (own === p) return m + ' Visits own ' + ct[0] + '. Feels rich.';
        const rent = Math.round(ct[1] * 0.35); S.cash[p] -= rent; S.cash[own] += rent; m += ' Pays ₹' + rent + ' rent to ' + names[own] + ' for ' + ct[0] + '.';
        if (S.cash[p] < 0) { let best = 0; for (let q = 1; q < 4; q++) if (S.cash[q] > S.cash[best]) best = q; S.done = best; m += ' ' + names[p] + ' is bankrupt. ' + names[best] + ' wins and is unbearable about it.'; }
        return m;
      },
      cell: (p, i) => X(i), base: () => X(0),
      board(c, S) {
        rr(c, o, o, cs * 6, cs * 6, 6, '#dff0e0', C.ink, 3);
        for (let i = 0; i < 20; i++) { const q = cellRC[i], x = o + q[0] * cs, y = o + q[1] * cs; rr(c, x + 1, y + 1, cs - 2, cs - 2, 3, '#fffdf4', 'rgba(43,29,20,0.6)', 1);
          if (CORNER[i] != null) { const w = CORNER[i].split(' '); w.length > 2 ? (txt(c, w.slice(0, 2).join(' '), x + cs / 2, y + cs / 2 - 8, 10, C.maroon), txt(c, w.slice(2).join(' '), x + cs / 2, y + cs / 2 + 7, 10, C.maroon)) : (txt(c, w[0], x + cs / 2, y + cs / 2 - 6, 10, C.maroon), txt(c, w[1] || '', x + cs / 2, y + cs / 2 + 8, 10, C.maroon)); if (i === 0) txt(c, '→', x + cs / 2, y + cs / 2 + 18, 14, C.maroon); continue; }
          const ct = CITY[i]; rr(c, x + 3, y + 3, cs - 6, 12, 2, GC[Math.floor(i / 5)]); txt(c, ct[0], x + cs / 2, y + 30, 10, C.ink); txt(c, '₹' + ct[1], x + cs / 2, y + 44, 10, '#6a5a4a', 'center', 600); if (S.owner && S.owner[i] >= 0) circ(c, x + cs - 9, y + cs - 9, 5, PC[S.owner[i]], C.ink, 1.5); }
        txt(c, 'BUSINESS', o + cs * 3, o + cs * 2.7, 34, C.maroon); txt(c, 'व्यापार', o + cs * 3, o + cs * 3.4, 24, C.ink);
      } });
  }

  // ---------- Carrom ----------
  function carrom() {
    const B = { x: 22, y: 22, s: 348 }, PK = [[B.x + 15, B.y + 15], [B.x + B.s - 15, B.y + 15], [B.x + 15, B.y + B.s - 15], [B.x + B.s - 15, B.y + B.s - 15]], BASE = B.y + B.s - 46, BX0 = B.x + 74, BX1 = B.x + B.s - 74;
    const moving = S => [S.st].concat(S.coins).some(q => !q.out && (Math.abs(q.vx) > 3 || Math.abs(q.vy) > 3));
    return {
      init(S) { const cx = B.x + B.s / 2, cy = B.y + B.s / 2; S.coins = [{ x: cx, y: cy, r: 9, k: 'q' }]; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; S.coins.push({ x: cx + Math.cos(a) * 19, y: cy + Math.sin(a) * 19, r: 9, k: i % 2 ? 'b' : 'w' }); } for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.26; S.coins.push({ x: cx + Math.cos(a) * 37, y: cy + Math.sin(a) * 37, r: 9, k: i % 2 ? 'w' : 'b' }); }
        S.coins.forEach(q => { q.vx = 0; q.vy = 0; }); S.st = { x: cx, y: BASE, r: 13, k: 's', vx: 0, vy: 0 }; S.score = { w: 0, b: 0 }; S.queen = 'on the board'; S.pend = false; S.aim = null; S.run = false; S.msg = 'Drag back from the striker and let go. Tap the baseline to slide it.'; S.end = 0; },
      update(S, dt) {
        if (S.end) { S.end -= dt; if (S.end <= 0) this.init(S); return; } if (!S.run) return;
        const all = [S.st].concat(S.coins).filter(q => !q.out), H = dt / 4;
        for (let k = 0; k < 4; k++) {
          for (const q of all) { if (q.out) continue; q.x += q.vx * H; q.y += q.vy * H; const d = Math.exp(-1.35 * H); q.vx *= d; q.vy *= d;
            if (q.x - q.r < B.x) { q.x = B.x + q.r; q.vx = Math.abs(q.vx) * 0.75; } if (q.x + q.r > B.x + B.s) { q.x = B.x + B.s - q.r; q.vx = -Math.abs(q.vx) * 0.75; } if (q.y - q.r < B.y) { q.y = B.y + q.r; q.vy = Math.abs(q.vy) * 0.75; } if (q.y + q.r > B.y + B.s) { q.y = B.y + B.s - q.r; q.vy = -Math.abs(q.vy) * 0.75; }
            for (const p of PK) if (Math.hypot(q.x - p[0], q.y - p[1]) < 15) { q.out = true; q.vx = q.vy = 0; S.shot[q.k] = (S.shot[q.k] || 0) + 1; } }
          for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const a = all[i], b = all[j]; if (a.out || b.out) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = a.r + b.r; if (d > 0 && d < m) { const nx = dx / d, ny = dy / d, ma = a.k === 's' ? 2 : 1, mb = b.k === 's' ? 2 : 1, ov = (m - d) / 2; a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov; const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rv < 0) { const J = -(1.9) * rv / (1 / ma + 1 / mb); a.vx -= J / ma * nx; a.vy -= J / ma * ny; b.vx += J / mb * nx; b.vy += J / mb * ny; } } }
        }
        if (!moving(S)) { S.run = false; all.forEach(q => { q.vx = q.vy = 0; }); this.settle(S); }
      },
      settle(S) {
        const sh = S.shot, m = []; S.score.w += sh.w || 0; S.score.b += sh.b || 0;
        if (sh.s) m.push('Foul! Striker in the pocket. Sharma Uncle blows his imaginary whistle.');
        if (S.pend) { if (sh.w) { S.queen = 'covered (yours)'; m.push('Queen covered. Sharma Uncle checks the angle anyway.'); } else { S.queen = 'on the board'; const q = S.coins.find(c => c.k === 'q'); q.out = false; q.x = B.x + B.s / 2; q.y = B.y + B.s / 2; m.push('Queen not covered. Back to the centre she goes.'); } S.pend = false; }
        if (sh.q) { S.pend = true; S.queen = 'pocketed, needs cover'; m.push('Queen! Pocket a white next shot to cover it.'); }
        if (sh.w && !sh.q) m.push(pick(['Clean. Bunty is recording this for the hostel group.', 'Pocketed. Nani nods once, which is a lot.', 'In. Nobody saw a thumb. Probably.']));
        if (sh.b) m.push('That was a black coin. Wrong colour, right pocket. Pinky Didi thanks you.');
        if (!m.length) m.push(pick(['Nothing went in. Bunty blames the powder.', 'A gentle tap. The coins did not notice.', 'Miss. Sharma Uncle says the board is not level.']));
        S.msg = m.join(' '); S.st = { x: S.st.out ? B.x + B.s / 2 : Math.max(BX0, Math.min(BX1, S.st.out ? 0 : S.lastX || B.x + B.s / 2)), y: BASE, r: 13, k: 's', vx: 0, vy: 0 };
        if (S.coins.filter(c => !c.out && c.k !== 'b').length === 0) { S.msg = 'Board cleared! ' + S.score.w + ' whites. Sharma Uncle demands a rematch on a different board.'; S.end = 3.5; }
      },
      shoot(S, vx, vy) { S.lastX = S.st.x; S.st.vx = vx; S.st.vy = vy; S.run = true; S.shot = {}; S.aim = null; },
      down(S, x, y) { if (S.run || S.end) return; if (Math.hypot(x - S.st.x, y - S.st.y) < 34) { S.aim = [x, y]; return; } if (Math.abs(y - BASE) < 26 && x > BX0 - 20 && x < BX1 + 20) S.st.x = Math.max(BX0, Math.min(BX1, x)); },
      move(S, x, y) { if (S.aim) S.aim = [x, y]; },
      up(S) { if (!S.aim) return; const dx = S.st.x - S.aim[0], dy = S.st.y - S.aim[1], L = Math.hypot(dx, dy); if (L < 10) { S.aim = null; return; } const pw = Math.min(L, 140) * 7.5; this.shoot(S, dx / L * pw, dy / L * pw); },
      auto(S) { if (S.run || S.end) return; S.st.x = BX0 + Math.random() * (BX1 - BX0); const t = pick(S.coins.filter(c => !c.out)); if (!t) return; const dx = t.x - S.st.x, dy = t.y - S.st.y, L = Math.hypot(dx, dy), pw = 600 + Math.random() * 300; this.shoot(S, dx / L * pw, dy / L * pw); },
      actions: [{ label: 'Random shot', fn(S) { TOYS.carrom.auto(S); } }, { label: 'New board', fn(S) { TOYS.carrom.init(S); } }],
      draw(c, S) {
        rr(c, 4, 4, 384, 384, 16, '#5a3416', C.ink, 3); rr(c, B.x, B.y, B.s, B.s, 4, '#f1d6a0'); c.save(); c.globalAlpha = 0.1; for (let i = 0; i < 30; i++) line(c, B.x, B.y + i * 12, B.x + B.s, B.y + i * 12 + 6, 1, '#7a4a1c'); c.restore();
        for (const [a, b] of [[0, 1], [1, 0]]) for (const s of [0, 1]) { const off = 46; if (a) { const y = s ? B.y + B.s - off : B.y + off; line(c, B.x + 74, y - 13, B.x + B.s - 74, y - 13, 1.5, C.ink); line(c, B.x + 74, y + 13, B.x + B.s - 74, y + 13, 1.5, C.ink); circ(c, B.x + 74, y, 13, null, C.ink, 1.5); circ(c, B.x + B.s - 74, y, 13, null, C.ink, 1.5); circ(c, B.x + 74, y, 9, '#d6402e'); circ(c, B.x + B.s - 74, y, 9, '#d6402e'); } else { const x = s ? B.x + B.s - off : B.x + off; line(c, x - 13, B.y + 74, x - 13, B.y + B.s - 74, 1.5, C.ink); line(c, x + 13, B.y + 74, x + 13, B.y + B.s - 74, 1.5, C.ink); circ(c, x, B.y + 74, 13, null, C.ink, 1.5); circ(c, x, B.y + B.s - 74, 13, null, C.ink, 1.5); circ(c, x, B.y + 74, 9, '#d6402e'); circ(c, x, B.y + B.s - 74, 9, '#d6402e'); } }
        const cx = B.x + B.s / 2, cy = B.y + B.s / 2; circ(c, cx, cy, 48, null, C.ink, 1.5); circ(c, cx, cy, 14, null, '#d6402e', 2); for (const p of PK) { line(c, p[0] + (p[0] < cx ? 24 : -24), p[1] + (p[1] < cy ? 24 : -24), p[0] + (p[0] < cx ? 80 : -80), p[1] + (p[1] < cy ? 80 : -80), 1.5, C.ink); circ(c, p[0], p[1], 16, '#1c120c', '#3a2618', 3); }
        for (const q of S.coins) if (!q.out) { circ(c, q.x, q.y + 2, q.r, 'rgba(0,0,0,0.25)'); circ(c, q.x, q.y, q.r, q.k === 'w' ? '#f6ead0' : q.k === 'b' ? '#2b2420' : '#d6402e', C.ink, 1.5); circ(c, q.x, q.y, q.r * 0.55, null, q.k === 'b' ? '#5a4a40' : 'rgba(43,29,20,0.35)', 1.2); }
        if (!S.st.out) { circ(c, S.st.x, S.st.y + 2, 13, 'rgba(0,0,0,0.3)'); circ(c, S.st.x, S.st.y, 13, '#fbf6ee', C.ink, 2); circ(c, S.st.x, S.st.y, 8, null, '#2f6fd1', 2); }
        if (S.aim) { const dx = S.st.x - S.aim[0], dy = S.st.y - S.aim[1], L = Math.min(Math.hypot(dx, dy), 140); c.setLineDash([6, 6]); line(c, S.st.x, S.st.y, S.st.x + dx / (Math.hypot(dx, dy) || 1) * L * 1.8, S.st.y + dy / (Math.hypot(dx, dy) || 1) * L * 1.8, 2.5, '#2f6fd1'); c.setLineDash([]); line(c, S.st.x, S.st.y, S.aim[0], S.aim[1], 2, 'rgba(43,29,20,0.5)'); }
        panel(c, { title: 'Carrom', rows: [{ col: '#f6ead0', label: 'Whites (yours)', val: S.score.w }, { col: '#2b2420', label: 'Blacks', val: S.score.b }, { col: '#d6402e', label: 'Queen', val: '' }], draw: (c, y) => { txt(c, S.queen, 496, y + 2, 13, C.maroon, 'center', 600); return y + 14; }, msg: S.msg });
      }
    };
  }

  // ---------- Pallanguzhi ----------
  function pallanguzhi() {
    const px = i => i < 7 ? 45 + i * 50 : 45 + (13 - i) * 50, py = i => i < 7 ? 262 : 140;
    return {
      init(S) { S.pits = Array(14).fill(5); S.store = [0, 0]; S.who = 0; S.phase = 'pick'; S.hand = 0; S.at = 0; S.timer = 0; S.steps = 0; S.msg = 'Pick a pit on your side (the bottom row).'; },
      start(S, i) { S.hand = S.pits[i]; S.pits[i] = 0; S.at = (i + 1) % 14; S.phase = 'sow'; S.timer = 0; S.steps = 0; S.from = i; },
      click(S, x, y) { if (S.phase !== 'pick' || S.who !== 0) return; for (let i = 0; i < 7; i++) if (Math.hypot(x - px(i), y - py(i)) < 24) { if (!S.pits[i]) { S.msg = 'That pit is empty. Nani raises one eyebrow.'; return; } this.start(S, i); return; } },
      auto(S) { if (S.phase === 'pick' && S.who === 0) { const ok = [0, 1, 2, 3, 4, 5, 6].filter(i => S.pits[i]); if (ok.length) this.start(S, pick(ok)); } },
      update(S, dt) {
        S.timer += dt;
        if (S.phase === 'sow' && S.timer > 0.13) { S.timer = 0; S.steps++; S.pits[S.at]++; S.hand--; if (S.hand === 0) { S.last = S.at; S.phase = 'check'; } else S.at = (S.at + 1) % 14; }
        else if (S.phase === 'check' && S.timer > 0.3) { S.timer = 0; const nx = (S.last + 1) % 14;
          if (S.pits[nx] > 0 && S.steps < 300) { S.hand = S.pits[nx]; S.pits[nx] = 0; S.at = (nx + 1) % 14; S.phase = 'sow'; S.msg = (S.who ? 'Nani' : 'You') + ' lift the next pit and keep sowing.'; }
          else { const cap = (nx + 1) % 14, got = S.pits[cap]; S.pits[cap] = 0; S.store[S.who] += got; S.msg = got ? (S.who ? 'Nani captures ' + got + ' seeds. She does not even look up.' : 'You capture ' + got + ' seeds! Nani says "beginner\'s luck".') : (S.who ? 'Nani captures nothing. She will remember this.' : 'Empty pit beyond. You capture nothing.'); S.who = 1 - S.who; S.phase = 'wait'; } }
        else if (S.phase === 'wait' && S.timer > 0.7) { S.timer = 0; const side = S.who ? [7, 8, 9, 10, 11, 12, 13] : [0, 1, 2, 3, 4, 5, 6], ok = side.filter(i => S.pits[i]);
          if (!ok.length) { for (let i = 0; i < 14; i++) { S.store[i < 7 ? 0 : 1] += S.pits[i]; S.pits[i] = 0; } S.msg = S.store[0] > S.store[1] ? 'Game over. You win ' + S.store[0] + ' to ' + S.store[1] + '. Nani asks for a rematch, which is a first.' : 'Game over. Nani wins ' + S.store[1] + ' to ' + S.store[0] + '. As foretold.'; S.phase = 'over'; return; }
          if (S.who) this.start(S, pick(ok)); else S.phase = 'pick'; }
        else if (S.phase === 'over' && S.timer > 3.5) this.init(S);
      },
      actions: [{ label: 'Sow a random pit', fn(S) { TOYS.pallanguzhi.auto(S); } }, { label: 'New game', fn(S) { TOYS.pallanguzhi.init(S); } }],
      draw(c, S) {
        c.fillStyle = '#f3e2c0'; c.fillRect(0, 0, 392, 392); wood(c, 12, 92, 366, 220, 60);
        for (let i = 0; i < 14; i++) { const x = px(i), y = py(i), hot = (S.phase === 'sow' && S.at === i); c.beginPath(); c.ellipse(x, y, 22, 26, 0, 0, TAU); c.fillStyle = hot ? '#7a4a1c' : '#9a6630'; c.fill(); c.lineWidth = 2; c.strokeStyle = C.ink; c.stroke(); c.beginPath(); c.ellipse(x, y + 3, 17, 20, 0, 0, TAU); c.fillStyle = '#6a3e18'; c.fill();
          for (let k = 0; k < Math.min(S.pits[i], 14); k++) { const a = k * 2.4, r = 3 + Math.sqrt(k) * 4; c.beginPath(); c.ellipse(x + Math.cos(a) * r, y + 3 + Math.sin(a) * r * 1.1, 4, 3, a, 0, TAU); c.fillStyle = k % 3 ? '#3a1f0e' : '#5a3418'; c.fill(); }
          txt(c, String(S.pits[i]), x, y + (i < 7 ? 40 : -40), 13, C.ink); }
        if (S.phase === 'sow' || S.phase === 'check') { const x = px(S.at), y = py(S.at); txt(c, '✋', x, y - (S.at < 7 ? 34 : -34) - 4, 20, C.ink); }
        txt(c, 'NANI', 195, 72, 16, C.maroon); txt(c, 'YOU', 195, 340, 16, C.maroon);
        panel(c, { title: 'Pallanguzhi', rows: [{ col: C.red, label: 'You', val: S.store[0], active: S.who === 0 }, { col: C.blue, label: 'Nani', val: S.store[1], active: S.who === 1 }], msg: S.msg });
      }
    };
  }

  // ---------- Aadu Puli Attam ----------
  function aadupuli() {
    const A = [195, 24], BX = [18, 135, 255, 372], F = [0.26, 0.45, 0.63, 0.81, 1.0], Y1 = 376, pts = [A], id = {}, lines = [];
    for (let r = 0; r < 5; r++) for (let i = 0; i < 4; i++) { id[r + '_' + i] = pts.length; pts.push([A[0] + (BX[i] - A[0]) * F[r], A[1] + (Y1 - A[1]) * F[r]]); }
    for (let i = 0; i < 4; i++) lines.push([0].concat([0, 1, 2, 3, 4].map(r => id[r + '_' + i])));
    const side = {}; for (const r of [1, 2]) { const y = A[1] + (Y1 - A[1]) * F[r]; side[r] = [pts.length, pts.length + 1]; pts.push([22, y]); pts.push([368, y]); }
    for (let r = 0; r < 5; r++) { const row = [0, 1, 2, 3].map(i => id[r + '_' + i]).concat(side[r] || []); row.sort((a, b) => pts[a][0] - pts[b][0]); lines.push(row); }
    const adj = pts.map(() => new Set()), tri = []; for (const L of lines) for (let i = 0; i < L.length - 1; i++) { adj[L[i]].add(L[i + 1]); adj[L[i + 1]].add(L[i]); if (i < L.length - 2) { tri.push([L[i], L[i + 1], L[i + 2]]); tri.push([L[i + 2], L[i + 1], L[i]]); } }
    const near = (x, y) => { let b = -1, d = 18; pts.forEach((p, i) => { const e = Math.hypot(p[0] - x, p[1] - y); if (e < d) { d = e; b = i; } }); return b; };
    const occ = (S, i) => S.tigers.includes(i) || S.goats.has(i);
    return {
      init(S) { S.tigers = [0, id['0_1'], id['0_2']]; S.goats = new Set(); S.placed = 0; S.cap = 0; S.sel = -1; S.phase = 'goat'; S.timer = 0; S.msg = 'You are the goats. Click an empty point to place one.'; S.jump = null; },
      goatMove(S, a, b) { S.goats.delete(a); S.goats.add(b); S.sel = -1; S.phase = 'tiger'; S.timer = 0; },
      click(S, x, y) {
        if (S.phase !== 'goat') return; const i = near(x, y); if (i < 0) return;
        if (S.placed < 15) { if (occ(S, i)) { S.msg = 'Occupied. Even goats need personal space.'; return; } S.goats.add(i); S.placed++; S.phase = 'tiger'; S.timer = 0; S.msg = 'Goat ' + S.placed + ' of 15 placed.'; return; }
        if (S.goats.has(i)) { S.sel = i; S.msg = 'Now click an empty neighbouring point.'; return; }
        if (S.sel >= 0 && !occ(S, i) && adj[S.sel].has(i)) this.goatMove(S, S.sel, i);
      },
      auto(S) { if (S.phase !== 'goat') return; if (S.placed < 15) { const e = pts.map((_, i) => i).filter(i => !occ(S, i)); const i = pick(e); S.goats.add(i); S.placed++; S.phase = 'tiger'; S.timer = 0; return; } const mv = []; for (const g of S.goats) for (const n of adj[g]) if (!occ(S, n)) mv.push([g, n]); if (mv.length) { const m = pick(mv); this.goatMove(S, m[0], m[1]); } },
      update(S, dt) {
        S.timer += dt; if (S.jump) { S.jump.t += dt; if (S.jump.t > 0.5) S.jump = null; }
        if (S.phase === 'over') { if (S.timer > 3.5) this.init(S); return; }
        if (S.phase !== 'tiger' || S.timer < 0.55) return; S.timer = 0;
        const jumps = [], moves = []; S.tigers.forEach((t, k) => { for (const q of tri) if (q[0] === t && S.goats.has(q[1]) && !occ(S, q[2])) jumps.push([k, q[1], q[2]]); for (const n of adj[t]) if (!occ(S, n)) moves.push([k, n]); });
        if (jumps.length) { const j = pick(jumps); S.jump = { from: S.tigers[j[0]], to: j[2], t: 0 }; S.tigers[j[0]] = j[2]; S.goats.delete(j[1]); S.cap++; S.msg = pick(['A tiger leaps. One goat fewer. Dev calls it "a market correction".', 'Crunch. Pinky Didi, playing the tigers, is delighted.', 'A goat is eaten. Nani says goats must stand together.']); }
        else if (moves.length) { const m = pick(moves); S.tigers[m[0]] = m[1]; S.msg = S.placed < 15 ? 'The tigers prowl. Place your next goat.' : 'The tigers prowl. Move a goat.'; }
        else { S.msg = 'The tigers are trapped! Goats win. Nani applauds the joint family.'; S.phase = 'over'; return; }
        if (S.cap >= 6) { S.msg = 'Six goats eaten. In this house, that means the tigers win.'; S.phase = 'over'; return; }
        if (S.placed >= 15) { let can = false; for (const g of S.goats) for (const n of adj[g]) if (!occ(S, n)) can = true; if (!can) { S.msg = 'The goats cannot move. Tigers win by sheer patience.'; S.phase = 'over'; return; } }
        S.phase = 'goat';
      },
      actions: [{ label: 'Goats: auto-move', fn(S) { TOYS.aadupuli.auto(S); } }, { label: 'New game', fn(S) { TOYS.aadupuli.init(S); } }],
      draw(c, S) {
        c.fillStyle = '#e9d3a3'; c.fillRect(0, 0, 392, 392); for (let i = 0; i < 260; i++) circ(c, Math.random() * 390, Math.random() * 390, 1.2, 'rgba(90,60,30,0.12)');
        for (const L of lines) { c.beginPath(); L.forEach((p, i) => i ? c.lineTo(pts[p][0], pts[p][1]) : c.moveTo(pts[p][0], pts[p][1])); c.lineWidth = 3; c.strokeStyle = '#6a3e18'; c.stroke(); }
        pts.forEach((p, i) => { const hl = S.sel >= 0 && adj[S.sel].has(i) && !occ(S, i); circ(c, p[0], p[1], hl ? 8 : 4, hl ? 'rgba(47,158,91,0.6)' : '#6a3e18'); });
        for (const g of S.goats) { const p = pts[g]; circ(c, p[0], p[1] + 2, 11, 'rgba(0,0,0,0.25)'); circ(c, p[0], p[1], 11, '#fbf6ee', g === S.sel ? C.green : C.ink, g === S.sel ? 3.5 : 2); line(c, p[0] - 5, p[1] - 8, p[0] - 9, p[1] - 15, 2.5, '#8a8078'); line(c, p[0] + 5, p[1] - 8, p[0] + 9, p[1] - 15, 2.5, '#8a8078'); circ(c, p[0] - 3, p[1] - 1, 1.4, C.ink); circ(c, p[0] + 3, p[1] - 1, 1.4, C.ink); }
        S.tigers.forEach(t => { let p = pts[t]; if (S.jump && S.jump.to === t) { const a = pts[S.jump.from], u = ease(S.jump.t / 0.5); p = [a[0] + (p[0] - a[0]) * u, a[1] + (p[1] - a[1]) * u - Math.sin(u * Math.PI) * 30]; } circ(c, p[0], p[1] + 2, 14, 'rgba(0,0,0,0.3)'); circ(c, p[0] - 9, p[1] - 10, 5, '#e8902a', C.ink, 1.5); circ(c, p[0] + 9, p[1] - 10, 5, '#e8902a', C.ink, 1.5); circ(c, p[0], p[1], 14, '#e8902a', C.ink, 2); for (const k of [-1, 0, 1]) line(c, p[0] + k * 6, p[1] - 12, p[0] + k * 5, p[1] - 5, 2.5, C.ink); circ(c, p[0] - 5, p[1] + 1, 2, C.ink); circ(c, p[0] + 5, p[1] + 1, 2, C.ink); circ(c, p[0], p[1] + 7, 3, '#fbf6ee'); });
        panel(c, { title: 'Aadu Puli Attam', rows: [{ col: '#fbf6ee', label: 'Goats placed', val: S.placed + '/15', active: S.phase === 'goat' }, { col: '#fbf6ee', label: 'Goats eaten', val: S.cap }, { col: '#e8902a', label: 'Tigers', val: 3, active: S.phase === 'tiger' }], msg: S.msg });
      }
    };
  }

  // ---------- Chaturanga ----------
  function chaturanga() {
    const cs = 45, o = 15, G = { R: 'रा', M: 'मं', G: 'ग', A: 'अ', T: 'र', P: 'प' }, NM = { R: 'Raja', M: 'Mantri', G: 'Gaja', A: 'Ashva', T: 'Ratha', P: 'Padati' };
    const moves = (S, i) => { const b = S.b, p = b[i]; if (!p) return []; const r = Math.floor(i / 8), q = i % 8, out = [], add = (rr2, qq, need) => { if (rr2 < 0 || rr2 > 7 || qq < 0 || qq > 7) return false; const t = b[rr2 * 8 + qq]; if (need === 'empty') { if (!t) out.push(rr2 * 8 + qq); return !t; } if (need === 'cap') { if (t && t.s !== p.s) out.push(rr2 * 8 + qq); return false; } if (!t) { out.push(rr2 * 8 + qq); return true; } if (t.s !== p.s) out.push(rr2 * 8 + qq); return false; };
      if (p.t === 'R') for (const d of [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]]) add(r + d[0], q + d[1]);
      if (p.t === 'M') for (const d of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) add(r + d[0], q + d[1]);
      if (p.t === 'G') for (const d of [[-2, -2], [-2, 2], [2, -2], [2, 2]]) add(r + d[0], q + d[1]);
      if (p.t === 'A') for (const d of [[-2, -1], [-2, 1], [2, -1], [2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2]]) add(r + d[0], q + d[1]);
      if (p.t === 'T') for (const d of [[-1, 0], [1, 0], [0, -1], [0, 1]]) for (let k = 1; k < 8; k++) if (!add(r + d[0] * k, q + d[1] * k)) break;
      if (p.t === 'P') { const f = p.s === 0 ? -1 : 1; add(r + f, q, 'empty'); add(r + f, q - 1, 'cap'); add(r + f, q + 1, 'cap'); }
      return out; };
    return {
      init(S) { S.b = Array(64).fill(null); const back = ['T', 'A', 'G', 'M', 'R', 'G', 'A', 'T']; for (let q = 0; q < 8; q++) { S.b[q] = { t: back[q], s: 1 }; S.b[8 + q] = { t: 'P', s: 1 }; S.b[48 + q] = { t: 'P', s: 0 }; S.b[56 + q] = { t: back[q], s: 0 }; } S.sel = -1; S.hl = []; S.turn = 0; S.timer = 0; S.over = 0; S.msg = 'Click one of your red pieces to see how it moves.'; },
      doMove(S, a, b) { const cap = S.b[b], p = S.b[a]; S.b[b] = p; S.b[a] = null; S.last = [a, b]; if (p.t === 'P' && (Math.floor(b / 8) === 0 || Math.floor(b / 8) === 7)) p.t = 'M'; S.sel = -1; S.hl = [];
        if (cap && cap.t === 'R') { S.msg = (p.s === 0 ? 'You captured the Raja! Professor Iyer allows himself a small smile.' : 'Your Raja has fallen. Professor Iyer adds a footnote.'); S.over = 3.5; return; }
        S.msg = (p.s === 0 ? 'Your ' : 'The opponent\'s ') + NM[p.t] + (cap ? ' captures a ' + NM[cap.t] + '.' : ' moves.'); S.turn = 1 - p.s; S.timer = 0; },
      click(S, x, y) { if (S.turn !== 0 || S.over) return; const q = Math.floor((x - o) / cs), r = Math.floor((y - o) / cs); if (q < 0 || q > 7 || r < 0 || r > 7) return; const i = r * 8 + q; if (S.hl.includes(i)) { this.doMove(S, S.sel, i); return; } if (S.b[i] && S.b[i].s === 0) { S.sel = i; S.hl = moves(S, i); const p = S.b[i]; S.msg = NM[p.t] + ': ' + { R: 'one square any way, like a king.', M: 'one square diagonally. A modest counsellor.', G: 'jumps exactly two squares diagonally. Do not question elephants.', A: 'the knight\'s L-shaped leap.', T: 'any distance in a straight line.', P: 'one step forward, captures diagonally forward.' }[p.t]; } },
      botMove(S, side) { const all = []; for (let i = 0; i < 64; i++) if (S.b[i] && S.b[i].s === side) for (const m of moves(S, i)) all.push([i, m, S.b[m] ? ({ R: 100, M: 3, G: 3, A: 3, T: 5, P: 1 })[S.b[m].t] : 0]); if (!all.length) { S.msg = 'No moves left. A draw by exhaustion.'; S.over = 3; return; } all.sort((a, b) => b[2] - a[2]); const best = all[0][2] > 0 && Math.random() < 0.8 ? all[0] : pick(all); this.doMove(S, best[0], best[1]); },
      update(S, dt) { if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.turn === 1) { S.timer += dt; if (S.timer > 0.6) this.botMove(S, 1); } },
      auto(S) { if (S.turn === 0 && !S.over) this.botMove(S, 0); },
      actions: [{ label: 'Let the bot move for me', fn(S) { TOYS.chaturanga.auto(S); } }, { label: 'New game', fn(S) { TOYS.chaturanga.init(S); } }],
      draw(c, S) {
        c.fillStyle = '#f3e2c0'; c.fillRect(0, 0, 392, 392); rr(c, o - 6, o - 6, cs * 8 + 12, cs * 8 + 12, 6, '#7a4a1c', C.ink, 2);
        for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) { const i = r * 8 + q; rr(c, o + q * cs, o + r * cs, cs, cs, 0, S.last && S.last.includes(i) ? '#f6dc94' : '#f8ead0', 'rgba(43,29,20,0.6)', 1); }
        for (const [q, r] of [[0, 0], [0, 7], [7, 0], [7, 7], [3, 3], [4, 4], [3, 4], [4, 3]]) cross(c, o + q * cs + cs / 2, o + r * cs + cs / 2, 9, 'rgba(140,36,51,0.35)');
        for (const i of S.hl) circ(c, o + (i % 8) * cs + cs / 2, o + Math.floor(i / 8) * cs + cs / 2, S.b[i] ? 20 : 8, 'rgba(47,158,91,0.45)');
        for (let i = 0; i < 64; i++) { const p = S.b[i]; if (!p) continue; const x = o + (i % 8) * cs + cs / 2, y = o + Math.floor(i / 8) * cs + cs / 2; circ(c, x, y + 2, 18, 'rgba(0,0,0,0.25)'); circ(c, x, y, 18, p.s === 0 ? C.red : '#2b2a3a', i === S.sel ? C.green : C.ink, i === S.sel ? 3.5 : 2); circ(c, x, y, 14, null, p.s === 0 ? '#f6c0a0' : '#8a86a0', 1.2); txt(c, G[p.t], x, y + 2, p.t === 'R' || p.t === 'M' ? 15 : 18, '#fff6e0'); }
        panel(c, { title: 'Chaturanga', rows: [{ col: C.red, label: 'You (red)', active: S.turn === 0 }, { col: '#2b2a3a', label: 'The Professor\'s bot', active: S.turn === 1 }], draw: (c, y) => { const L = [['रा', 'Raja (king)'], ['मं', 'Mantri (counsellor)'], ['ग', 'Gaja (elephant)'], ['अ', 'Ashva (horse)'], ['र', 'Ratha (chariot)'], ['प', 'Padati (soldier)']]; L.forEach((l, k) => { txt(c, l[0], 424, y + 6 + k * 19, 13, C.maroon); txt(c, l[1], 440, y + 6 + k * 19, 12, C.ink, 'left', 600); }); return y + 116; }, msg: S.msg });
      }
    };
  }
  // ---------- Chess: knight's tour ----------
  function chess() {
    const cs = 45, o = 15, K = [[-2, -1], [-2, 1], [2, -1], [2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2]];
    const tour = s => { const seen = new Set([s]), path = [s]; let cur = s; const deg = i => K.filter(d => { const r = Math.floor(i / 8) + d[0], q = i % 8 + d[1]; return r >= 0 && r < 8 && q >= 0 && q < 8 && !seen.has(r * 8 + q); }).length;
      for (let n = 1; n < 64; n++) { let best = -1, bd = 9; for (const d of K) { const r = Math.floor(cur / 8) + d[0], q = cur % 8 + d[1]; if (r < 0 || r > 7 || q < 0 || q > 7) continue; const i = r * 8 + q; if (seen.has(i)) continue; const dg = deg(i) + Math.random() * 0.5; if (dg < bd) { bd = dg; best = i; } } if (best < 0) break; seen.add(best); path.push(best); cur = best; } return path; };
    return {
      init(S) { S.path = []; S.k = 0; S.timer = 0; S.msg = 'Click any square. The knight will visit all 64 without repeating one.'; },
      start(S, i) { S.path = tour(i); S.k = 1; S.timer = 0; S.msg = 'Warnsdorff\'s rule: always jump to the square with the fewest onward moves.'; },
      click(S, x, y) { const q = Math.floor((x - o) / cs), r = Math.floor((y - o) / cs); if (q >= 0 && q < 8 && r >= 0 && r < 8) this.start(S, r * 8 + q); },
      auto(S) { if (!S.path.length || S.k >= S.path.length + 12) this.start(S, ri(64)); },
      update(S, dt) { if (!S.path.length) return; S.timer += dt; if (S.timer > 0.09) { S.timer = 0; if (S.k < S.path.length + 12) S.k++; if (S.k === S.path.length) S.msg = S.path.length === 64 ? 'All 64 squares, no repeats. Dev wants to call it an algorithm. It is one.' : 'The knight got stuck at ' + S.path.length + '. Even knights have off days.'; } },
      actions: [{ label: 'Random start', fn(S) { TOYS.chess.start(S, ri(64)); } }],
      draw(c, S) {
        c.fillStyle = '#f3e2c0'; c.fillRect(0, 0, 392, 392); rr(c, o - 6, o - 6, cs * 8 + 12, cs * 8 + 12, 6, '#5a3416', C.ink, 2);
        for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) rr(c, o + q * cs, o + r * cs, cs, cs, 0, (r + q) % 2 ? '#b98a52' : '#f2dcb0');
        const n = Math.min(S.k, S.path.length), at = i => [o + (S.path[i] % 8) * cs + cs / 2, o + Math.floor(S.path[i] / 8) * cs + cs / 2];
        if (n > 1) { c.beginPath(); for (let i = 0; i < n; i++) { const p = at(i); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.lineWidth = 2.5; c.strokeStyle = 'rgba(140,36,51,0.75)'; c.lineJoin = 'round'; c.stroke(); }
        for (let i = 0; i < n; i++) { const p = at(i); circ(c, p[0], p[1], 10, i === 0 ? C.green : '#fff8ea', C.ink, 1.2); txt(c, String(i + 1), p[0], p[1] + 1, 10, C.ink); }
        if (n) { const p = at(n - 1); txt(c, '♞', p[0], p[1] - 2, 34, C.ink); }
        panel(c, { title: 'Knight\'s tour', rows: [{ col: C.green, label: 'Squares visited', val: n + '/64' }], draw: (c, y) => wrap(c, 'Rudrata\'s ninth-century Sanskrit work on poetics lays a verse along a knight\'s path.', 496, y + 6, 172, 17, 12, '#6a5a4a'), msg: S.msg });
      }
    };
  }
  // ---------- Navakankari ----------
  function navakankari() {
    const ctr = [195, 195], H = [165, 110, 55], ORD = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]], pts = [];
    for (let s = 0; s < 3; s++) for (const d of ORD) pts.push([ctr[0] + d[0] * H[s], ctr[1] + d[1] * H[s]]);
    const MILLS = []; for (let s = 0; s < 3; s++) { const b = s * 8; MILLS.push([b, b + 1, b + 2], [b + 2, b + 3, b + 4], [b + 4, b + 5, b + 6], [b + 6, b + 7, b]); } for (const k of [1, 3, 5, 7]) MILLS.push([k, 8 + k, 16 + k]);
    const millAt = (S, i, who) => MILLS.some(m => m.includes(i) && m.every(j => S.b[j] === who));
    const near = (x, y) => { let b = -1, d = 20; pts.forEach((p, i) => { const e = Math.hypot(p[0] - x, p[1] - y); if (e < d) { d = e; b = i; } }); return b; };
    const removable = (S, who) => { const own = S.b.map((v, i) => v === who ? i : -1).filter(i => i >= 0), free = own.filter(i => !millAt(S, i, who)); return free.length ? free : own; };
    return {
      init(S) { S.b = Array(24).fill(0); S.left = [9, 9]; S.phase = 'you'; S.timer = 0; S.msg = 'Place a white pebble. Three in a line is a mill.'; },
      after(S, who, i) { if (millAt(S, i, who)) { if (who === 1) { const v = removable(S, 1); const k = pick(v); S.b[k] = 0; S.msg = 'Mill! You remove one of Nani\'s. Sharma Uncle: "Did you announce it?"'; } else { const v = removable(S, 2); if (v.length) S.b[pick(v)] = 0; S.msg = 'Nani makes a mill and removes one of yours. She hums.'; } } if (!S.left[0] && !S.left[1]) { S.msg += ' All pebbles placed. The sliding game begins, and Nani says you are not ready.'; S.phase = 'over'; S.timer = 0; return; } S.phase = who === 1 ? 'nani' : 'you'; S.timer = 0; },
      place(S, i) { S.b[i] = 1; S.left[0]--; S.msg = 'Placed. ' + S.left[0] + ' left.'; this.after(S, 1, i); },
      click(S, x, y) { if (S.phase !== 'you') return; const i = near(x, y); if (i < 0 || S.b[i]) return; this.place(S, i); },
      auto(S) { if (S.phase !== 'you') return; const e = S.b.map((v, i) => v ? -1 : i).filter(i => i >= 0); if (e.length) this.place(S, pick(e)); },
      update(S, dt) { S.timer += dt; if (S.phase === 'over' && S.timer > 4) this.init(S); if (S.phase !== 'nani' || S.timer < 0.6) return; const e = S.b.map((v, i) => v ? -1 : i).filter(i => i >= 0); let k = -1;
        for (const who of [2, 1]) { for (const i of e) { S.b[i] = who; const m = millAt(S, i, who); S.b[i] = 0; if (m) { k = i; break; } } if (k >= 0) break; }
        if (k < 0) k = pick(e); S.b[k] = 2; S.left[1]--; S.msg = 'Nani places a black pebble.'; this.after(S, 2, k); },
      actions: [{ label: 'Place for me', fn(S) { TOYS.navakankari.auto(S); } }, { label: 'New game', fn(S) { TOYS.navakankari.init(S); } }],
      draw(c, S) {
        c.fillStyle = '#d9c8a8'; c.fillRect(0, 0, 392, 392); for (let i = 0; i < 300; i++) circ(c, Math.random() * 390, Math.random() * 390, 1.2, 'rgba(60,40,20,0.12)');
        for (const s of H) rr(c, ctr[0] - s, ctr[1] - s, s * 2, s * 2, 0, null, '#4a3420', 4); for (const k of [1, 3, 5, 7]) line(c, pts[k][0], pts[k][1], pts[16 + k][0], pts[16 + k][1], 4, '#4a3420');
        pts.forEach((p, i) => { circ(c, p[0], p[1], 6, '#4a3420'); if (S.b[i]) { circ(c, p[0], p[1] + 2, 13, 'rgba(0,0,0,0.3)'); circ(c, p[0], p[1], 13, S.b[i] === 1 ? '#fbf6ee' : '#2b2420', C.ink, 2); circ(c, p[0] - 4, p[1] - 4, 4, S.b[i] === 1 ? '#ffffff' : '#5a4a40'); } });
        panel(c, { title: 'Navakankari', rows: [{ col: '#fbf6ee', label: 'You, in hand', val: S.left[0], active: S.phase === 'you' }, { col: '#2b2420', label: 'Nani, in hand', val: S.left[1], active: S.phase === 'nani' }, { col: '#fbf6ee', label: 'Yours on board', val: S.b.filter(v => v === 1).length }, { col: '#2b2420', label: 'Nani\'s on board', val: S.b.filter(v => v === 2).length }], msg: S.msg });
      }
    };
  }
  // ---------- Ganjifa ----------
  function ganjifa() {
    const SU = ['Matsya', 'Kurma', 'Varaha', 'Narasimha', 'Vamana', 'Parashurama', 'Rama', 'Krishna', 'Buddha', 'Kalki'], SC = ['#1f6fae', '#2f8a5a', '#8a4a2a', '#d0882a', '#7a3aa0', '#b8323a', '#2a8a8a', '#3a4fb0', '#c86a8a', '#4a4a4a'], EM = ['fish', 'tortoise', 'boar', 'lion', 'parasol', 'axe', 'bow', 'flute', 'lotus', 'horse'];
    function emblem(c, k, x, y, s) { c.save(); c.translate(x, y); c.fillStyle = '#fff3d6'; c.strokeStyle = C.ink; c.lineWidth = 1.6;
      const F = () => { c.fill(); c.stroke(); };
      if (k === 0) { c.beginPath(); c.ellipse(0, 0, s, s * 0.45, 0, 0, TAU); F(); c.beginPath(); c.moveTo(s * 0.9, 0); c.lineTo(s * 1.4, -s * 0.4); c.lineTo(s * 1.4, s * 0.4); c.closePath(); F(); circ(c, -s * 0.55, -s * 0.08, s * 0.08, C.ink); }
      if (k === 1) { c.beginPath(); c.ellipse(0, 0, s, s * 0.7, 0, Math.PI, TAU); c.closePath(); F(); for (const d of [-0.6, 0.6]) { c.beginPath(); c.ellipse(d * s, s * 0.12, s * 0.2, s * 0.12, 0, 0, TAU); F(); } c.beginPath(); c.ellipse(s * 1.1, -s * 0.15, s * 0.25, s * 0.18, 0, 0, TAU); F(); line(c, -s * 0.5, -s * 0.35, s * 0.5, -s * 0.35, 1.2, C.ink); }
      if (k === 2) { c.beginPath(); c.ellipse(0, 0, s * 0.8, s * 0.7, 0, 0, TAU); F(); c.beginPath(); c.ellipse(s * 0.75, s * 0.15, s * 0.32, s * 0.26, 0, 0, TAU); F(); line(c, s * 0.5, s * 0.4, s * 0.8, s * 0.7, 2, C.ink); circ(c, s * 0.1, -s * 0.2, s * 0.08, C.ink); c.beginPath(); c.moveTo(-s * 0.4, -s * 0.6); c.lineTo(-s * 0.2, -s * 1.0); c.lineTo(0, -s * 0.6); F(); }
      if (k === 3) { for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; c.beginPath(); c.moveTo(Math.cos(a - 0.2) * s * 0.7, Math.sin(a - 0.2) * s * 0.7); c.lineTo(Math.cos(a) * s * 1.15, Math.sin(a) * s * 1.15); c.lineTo(Math.cos(a + 0.2) * s * 0.7, Math.sin(a + 0.2) * s * 0.7); F(); } circ(c, 0, 0, s * 0.72, '#fff3d6', C.ink, 1.6); circ(c, -s * 0.25, -s * 0.15, s * 0.08, C.ink); circ(c, s * 0.25, -s * 0.15, s * 0.08, C.ink); c.beginPath(); c.moveTo(-s * 0.15, s * 0.2); c.lineTo(s * 0.15, s * 0.2); c.lineTo(0, s * 0.35); c.closePath(); c.fillStyle = C.ink; c.fill(); }
      if (k === 4) { c.beginPath(); c.arc(0, 0, s, Math.PI, TAU); c.closePath(); F(); line(c, 0, 0, 0, s * 1.1, 2.5, C.ink); for (const d of [-0.5, 0, 0.5]) line(c, 0, -s, d * s * 1.6, 0, 1.2, C.ink); }
      if (k === 5) { line(c, -s * 0.8, s * 0.9, s * 0.5, -s * 0.6, 3, '#6a3e18'); c.beginPath(); c.moveTo(s * 0.2, -s * 0.9); c.quadraticCurveTo(s * 1.2, -s * 0.8, s * 1.0, s * 0.1); c.lineTo(s * 0.3, -s * 0.3); c.closePath(); F(); }
      if (k === 6) { c.beginPath(); c.arc(-s * 0.3, 0, s, -1.2, 1.2); c.lineWidth = 3; c.strokeStyle = '#6a3e18'; c.stroke(); line(c, -s * 0.3 + Math.cos(1.2) * s, Math.sin(1.2) * s, -s * 0.3 + Math.cos(1.2) * s, -Math.sin(1.2) * s, 1.2, C.ink); line(c, -s * 0.2, 0, s * 1.0, 0, 2, C.ink); c.beginPath(); c.moveTo(s * 1.2, 0); c.lineTo(s * 0.95, -s * 0.15); c.lineTo(s * 0.95, s * 0.15); c.closePath(); c.fillStyle = C.ink; c.fill(); }
      if (k === 7) { c.save(); c.rotate(-0.5); rr(c, -s * 1.1, -s * 0.12, s * 2.2, s * 0.24, 4, '#e8c070', C.ink, 1.5); for (let i = 0; i < 5; i++) circ(c, -s * 0.5 + i * s * 0.25, 0, s * 0.05, C.ink); c.restore(); c.beginPath(); c.ellipse(s * 0.5, -s * 0.75, s * 0.2, s * 0.4, 0.4, 0, TAU); c.fillStyle = '#2f8a5a'; c.fill(); circ(c, s * 0.55, -s * 0.85, s * 0.1, '#2a4fb0'); }
      if (k === 8) { for (let i = -2; i <= 2; i++) { c.save(); c.rotate(i * 0.45); c.beginPath(); c.ellipse(0, -s * 0.5, s * 0.25, s * 0.6, 0, 0, TAU); c.fillStyle = i % 2 ? '#f6c0d0' : '#fff3d6'; F(); c.restore(); } }
      if (k === 9) { c.beginPath(); c.moveTo(-s * 0.6, s * 0.9); c.lineTo(-s * 0.4, -s * 0.2); c.lineTo(0, -s * 0.9); c.lineTo(s * 0.7, -s * 0.5); c.lineTo(s * 0.9, -s * 0.2); c.lineTo(s * 0.3, -s * 0.1); c.lineTo(s * 0.4, s * 0.9); c.closePath(); F(); circ(c, s * 0.2, -s * 0.5, s * 0.07, C.ink); for (let i = 0; i < 4; i++) line(c, -s * 0.35 - i * s * 0.05, -s * 0.6 + i * s * 0.25, -s * 0.65 - i * s * 0.05, -s * 0.45 + i * s * 0.25, 2.5, '#6a3e18'); }
      c.restore(); }
    function card(c, x, y, r, cd, open, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); circ(c, 0, 3, r, 'rgba(0,0,0,0.3)');
      if (!open) { circ(c, 0, 0, r, C.maroon, C.ink, 2); circ(c, 0, 0, r * 0.84, null, C.gold, 2); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; c.beginPath(); c.ellipse(Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.4, r * 0.28, r * 0.1, a, 0, TAU); c.fillStyle = C.gold; c.fill(); } circ(c, 0, 0, r * 0.14, C.gold); c.restore(); return; }
      circ(c, 0, 0, r, SC[cd.s], C.ink, 2); circ(c, 0, 0, r * 0.88, null, C.gold, 2.5);
      if (cd.n <= 10) { for (let i = 0; i < cd.n; i++) { const a = -Math.PI / 2 + i / cd.n * TAU; circ(c, Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72, r * 0.07, '#fff3d6', C.ink, 1); } emblem(c, cd.s, 0, 0, r * 0.32); }
      else { circ(c, 0, -r * 0.05, r * 0.3, '#f0c8a0', C.ink, 1.5); if (cd.n === 11) { c.beginPath(); c.moveTo(-r * 0.3, -r * 0.3); c.lineTo(-r * 0.2, -r * 0.6); c.lineTo(0, -r * 0.4); c.lineTo(r * 0.2, -r * 0.6); c.lineTo(r * 0.3, -r * 0.3); c.closePath(); c.fillStyle = C.gold; c.fill(); c.stroke(); } else { c.beginPath(); c.ellipse(0, -r * 0.36, r * 0.32, r * 0.16, 0, 0, TAU); c.fillStyle = '#e8eef4'; c.fill(); c.stroke(); } circ(c, -r * 0.1, -r * 0.08, r * 0.03, C.ink); circ(c, r * 0.1, -r * 0.08, r * 0.03, C.ink); emblem(c, cd.s, 0, r * 0.55, r * 0.16); }
      c.restore(); }
    return {
      init(S) { const deck = []; for (let s = 0; s < 10; s++) for (let n = 1; n <= 12; n++) deck.push({ s: s, n: n }); S.hand = shuffle(deck).slice(0, 7); S.open = [false, false, false, false, false, false, false]; S.t = 0; S.zoom = -1; S.msg = 'Click a card to turn it over. Click again to look closer.'; },
      pos(i) { return [195 + (i - 3) * 50, 236 + Math.abs(i - 3) * 13, (i - 3) * 0.13]; },
      click(S, x, y) { if (S.zoom >= 0) { S.zoom = -1; return; } for (let i = 6; i >= 0; i--) { const p = this.pos(i); if (Math.hypot(x - p[0], y - p[1]) < 46) { if (!S.open[i]) { S.open[i] = true; const cd = S.hand[i]; S.msg = SU[cd.s] + ' suit, ' + (cd.n <= 10 ? cd.n : cd.n === 11 ? 'Raja' : 'Mantri') + '. ' + pick(['Professor Iyer approves.', 'Bunty asks how to shuffle a circle.', 'Nani says her mother\'s set was nicer.']); } else S.zoom = i; return; } } },
      auto(S) { const k = S.open.indexOf(false); if (k < 0) this.init(S); else S.open[k] = true; },
      update(S, dt) { S.t += dt; },
      actions: [{ label: 'Deal again', fn(S) { TOYS.ganjifa.init(S); } }, { label: 'Turn the next card', fn(S) { TOYS.ganjifa.auto(S); } }],
      draw(c, S) {
        const g = c.createRadialGradient(195, 200, 20, 195, 200, 260); g.addColorStop(0, '#2f6a4a'); g.addColorStop(1, '#173a28'); c.fillStyle = g; c.fillRect(0, 0, 392, 392);
        for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.beginPath(); c.ellipse(195 + Math.cos(a) * 150, 80 + Math.sin(a) * 30, 14, 5, a, 0, TAU); c.fillStyle = 'rgba(232,176,48,0.25)'; c.fill(); }
        txt(c, 'DASHAVATARA GANJIFA', 195, 40, 16, C.gold);
        for (let i = 0; i < 7; i++) { const p = this.pos(i), u = ease((S.t - i * 0.1) / 0.4); if (u <= 0) continue; card(c, 195 + (p[0] - 195) * u, 60 + (p[1] - 60) * u, 46, S.hand[i], S.open[i], p[2] * u); }
        if (S.zoom >= 0) { c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(0, 0, 392, 392); card(c, 195, 190, 150, S.hand[S.zoom], true, 0); }
        const cd = S.zoom >= 0 ? S.hand[S.zoom] : null;
        panel(c, { title: 'Ganjifa', rows: [{ col: C.gold, label: 'Cards turned', val: S.open.filter(Boolean).length + '/7' }], draw: (c, y) => { if (cd) { txt(c, SU[cd.s], 496, y + 10, 16, SC[cd.s]); txt(c, 'emblem: ' + EM[cd.s], 496, y + 30, 12, C.ink, 'center', 600); return y + 44; } return wrap(c, 'Ten suits, one for each avatar of Vishnu: fish, tortoise, boar, lion, dwarf, axe, bow, and onward.', 496, y + 4, 172, 17, 12, '#6a5a4a'); }, msg: S.msg });
      }
    };
  }
  // ---------- Scrabble ----------
  function scrabble() {
    const cs = 24, o = 15, V = { A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10 };
    const WORDS = ['JUNGLE', 'SHAMPOO', 'THUG', 'AVATAR', 'GURU', 'KARMA', 'YOGA', 'BAZAAR', 'PUNDIT', 'CHUTNEY', 'BANGLE', 'LOOT', 'CHEETAH', 'PYJAMA', 'DINGHY', 'KHAKI'];
    const TW = [[0, 0], [0, 7], [0, 14], [7, 0], [7, 14], [14, 0], [14, 7], [14, 14]], TL = [[1, 5], [1, 9], [5, 1], [5, 5], [5, 9], [5, 13], [9, 1], [9, 5], [9, 9], [9, 13], [13, 5], [13, 9]];
    const DL = [[0, 3], [0, 11], [2, 6], [2, 8], [3, 0], [3, 7], [3, 14], [6, 2], [6, 6], [6, 8], [6, 12], [7, 3], [7, 11], [8, 2], [8, 6], [8, 8], [8, 12], [11, 0], [11, 7], [11, 14], [12, 6], [12, 8], [14, 3], [14, 11]];
    const prem = {}; TW.forEach(q => prem[q] = 'TW'); TL.forEach(q => prem[q] = 'TL'); DL.forEach(q => prem[q] = 'DL'); for (let i = 1; i < 14; i++) if (i < 5 || i > 9) { prem[[i, i]] = 'DW'; prem[[i, 14 - i]] = 'DW'; } prem[[7, 7]] = 'DW';
    const PC2 = { TW: '#d6402e', DW: '#f0a0a0', TL: '#2f6fd1', DL: '#a8d0f0' };
    function spot(S, w) { for (let t = 0; t < 200; t++) { const dir = ri(2), r = S.count ? ri(15) : 7, q = S.count ? ri(15 - w.length + 1) : 7 - Math.floor(w.length / 2); const cells = []; for (let k = 0; k < w.length; k++) cells.push(dir ? [q + k, r] : [r, q + k]); if (cells.some(([a, b]) => a > 14 || b > 14)) continue; const ok = cells.every(([a, b]) => { for (const d of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) if (S.board[[a + d[0], b + d[1]]]) return false; return true; }); if (ok) return cells; } return null; }
    return {
      init(S) { S.board = {}; S.count = 0; S.total = 0; S.rack = null; S.fly = null; S.used = []; S.msg = 'Press Play to draw a rack.'; },
      play(S) {
        if (S.fly) return;
        if (!S.rack) { let left = WORDS.filter(w => !S.used.includes(w)); if (!left.length) { S.used = []; left = WORDS; } const w = pick(left); const extra = 'AEIORSTNL'.split(''); const rack = w.split(''); while (rack.length < 7) rack.push(pick(extra)); S.rack = shuffle(rack); S.word = w; S.msg = 'Rack drawn. Somewhere in there is a word English borrowed from India. Press Play again.'; return; }
        const w = S.word, cells = spot(S, w); if (!cells || S.count >= 7) { this.init(S); S.msg = 'Board full of borrowed words. New board.'; return; }
        let sum = 0, mul = 1; cells.forEach((q, k) => { const p = prem[q], v = V[w[k]]; sum += p === 'DL' ? v * 2 : p === 'TL' ? v * 3 : v; if (p === 'DW') mul *= 2; if (p === 'TW') mul *= 3; }); const sc = sum * mul; S.total += sc; S.count++; S.used = (S.used || []).concat(w);
        S.fly = { cells: cells, w: w, t: 0 }; S.msg = w + ' for ' + sc + '. ' + pick(['Sharma Uncle challenges. The dictionary agrees with you. He says "for now".', 'Professor Iyer: "English borrowed that from us. You are welcome, England."', 'Bunty tries to add ARRE. Rejected again.', 'Valid. Sharma Uncle checks a second dictionary anyway.']); S.rack = null;
      },
      click(S) { this.play(S); }, auto(S) { this.play(S); },
      update(S, dt) { if (S.fly) { S.fly.t += dt; if (S.fly.t > 0.9) { S.fly.cells.forEach((q, k) => S.board[q] = S.fly.w[k]); S.fly = null; } } },
      actions: [{ label: 'Play', fn(S) { TOYS.scrabble.play(S); } }, { label: 'New board', fn(S) { TOYS.scrabble.init(S); } }],
      draw(c, S) {
        c.fillStyle = '#3a6a52'; c.fillRect(0, 0, 392, 392);
        const tile = (x, y, L, s) => { rr(c, x - s / 2, y - s / 2, s, s, 3, '#f6deb0', C.ink, 1.2); txt(c, L, x, y + 1, s * 0.6, C.ink); txt(c, String(V[L]), x + s * 0.32, y + s * 0.3, s * 0.26, C.ink); };
        for (let r = 0; r < 15; r++) for (let q = 0; q < 15; q++) { const p = prem[[q, r]]; rr(c, o + q * cs, o + r * cs, cs - 1, cs - 1, 2, p ? PC2[p] : '#f2ead6'); if (p && !S.board[[q, r]]) txt(c, q === 7 && r === 7 ? '★' : p, o + q * cs + cs / 2, o + r * cs + cs / 2 + 1, 8, '#fff', 'center', 700); }
        for (const k in S.board) { const [q, r] = k.split(',').map(Number); tile(o + q * cs + cs / 2, o + r * cs + cs / 2, S.board[k], cs - 2); }
        if (S.fly) S.fly.cells.forEach((q, k) => { const u = ease(S.fly.t / 0.9 - k * 0.05), x0 = 430 + k * 24, y0 = 200; tile(x0 + (o + q[0] * cs + cs / 2 - x0) * u, y0 + (o + q[1] * cs + cs / 2 - y0) * u, S.fly.w[k], cs - 2); });
        panel(c, { title: 'Scrabble', rows: [{ col: C.gold, label: 'Score', val: S.total }, { col: C.green, label: 'Words played', val: S.count }], draw: (c, y) => { rr(c, 412, y + 4, 168, 36, 6, '#7a4a1c'); if (S.rack) S.rack.forEach((L, k) => tile(426 + k * 23.5, y + 22, L, 21)); return y + 46; }, msg: S.msg });
      }
    };
  }
  // ---------- Catan ----------
  function catan() {
    const RES = { wood: ['#2f7a3a', 'Wood', 'for the pandal'], sheep: ['#9fd07a', 'Sheep', 'for Nani\'s sweater'], wheat: ['#e8c040', 'Wheat', 'for the atta'], brick: ['#c8642e', 'Brick', 'for the extension Dad never finishes'], ore: ['#8a8a96', 'Ore', 'for nothing, nobody has ore'], desert: ['#e8d8a8', 'Desert', 'where the robber lives'] };
    const s = 38, w = Math.sqrt(3) * s, rows = [3, 4, 5, 4, 3], spots = []; rows.forEach((n, r) => { for (let k = 0; k < n; k++) spots.push([195 + (k - (n - 1) / 2) * w, 200 + (r - 2) * 1.5 * s]); });
    const hex = (c, x, y, sx, fill) => { c.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; c.lineTo(x + Math.cos(a) * s * sx, y + Math.sin(a) * s); } c.closePath(); c.fillStyle = fill; c.fill(); c.lineWidth = 3; c.strokeStyle = '#f6e6c0'; c.stroke(); };
    return {
      init(S) { const t = shuffle(['wood', 'wood', 'wood', 'wood', 'sheep', 'sheep', 'sheep', 'sheep', 'wheat', 'wheat', 'wheat', 'wheat', 'brick', 'brick', 'brick', 'ore', 'ore', 'ore', 'desert']), n = shuffle([2, 3, 3, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11, 11, 12]); let k = 0; S.tiles = t.map(r => ({ r: r, n: r === 'desert' ? 0 : n[k++] })); S.t = 0; S.msg = pick(['Dev offers two sheep for one ore. Nobody has ore.', 'Bunty builds a road to nowhere and calls it vision.', 'Pinky Didi moves the robber onto your wheat. Personally.']); },
      click(S) { this.init(S); }, auto(S) { this.init(S); }, update(S, dt) { S.t += dt; },
      actions: [{ label: 'Reshuffle the island', fn(S) { TOYS.catan.init(S); } }],
      draw(c, S) {
        c.fillStyle = '#2f7ab8'; c.fillRect(0, 0, 392, 392); for (let i = 0; i < 40; i++) { const x = (i * 97) % 390, y = (i * 53) % 390; c.beginPath(); c.arc(x, y, 8, 0.2, 2.8); c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 2; c.stroke(); }
        S.tiles.forEach((tl, i) => { const p = spots[i], u = ease((S.t - i * 0.04) / 0.35), sx = Math.max(0.05, Math.abs(Math.cos((1 - u) * Math.PI))); hex(c, p[0], p[1], sx, u < 0.5 ? '#d8c8a0' : RES[tl.r][0]); if (u >= 1) { if (tl.n) { circ(c, p[0], p[1], 13, '#fbf3e2', C.ink, 1.5); txt(c, String(tl.n), p[0], p[1] + 1, 13, tl.n === 6 || tl.n === 8 ? C.red : C.ink); } else { circ(c, p[0], p[1] - 2, 9, '#3a3a40'); circ(c, p[0], p[1] - 12, 6, '#3a3a40'); } } });
        const counts = {}; S.tiles.forEach(t => counts[t.r] = (counts[t.r] || 0) + 1);
        panel(c, { title: 'Catan', rows: ['wood', 'sheep', 'wheat', 'brick', 'ore'].map(k => ({ col: RES[k][0], label: RES[k][1], val: counts[k] })), draw: (c, y) => wrap(c, 'Wood ' + RES.wood[2] + ', brick ' + RES.brick[2] + ', ore ' + RES.ore[2] + '.', 496, y + 4, 172, 16, 12, '#6a5a4a'), msg: S.msg });
      }
    };
  }
  // ---------- Codenames ----------
  function codenames() {
    const KEY = { r: ['PLATFORM', 'TICKET', 'BERTH', 'MEHENDI', 'BARAAT', 'SANGEET', 'UMBRELLA', 'PAKORA', 'PUDDLE'], b: ['CRICKET', 'RICKSHAW', 'SAMOSA', 'TEMPLE', 'PEACOCK', 'MANGO', 'KITE', 'BOLLYWOOD'], n: ['TIFFIN', 'SCOOTER', 'RANGOLI', 'HELMET', 'PILLOW', 'CHALK', 'LANTERN'], x: ['IN-LAWS'] };
    const CLUES = [['TRAIN', ['PLATFORM', 'TICKET', 'BERTH']], ['WEDDING', ['MEHENDI', 'BARAAT', 'SANGEET']], ['MONSOON', ['UMBRELLA', 'PAKORA', 'PUDDLE']]];
    const team = w => Object.keys(KEY).find(k => KEY[k].includes(w)), COL = { r: C.red, b: C.blue, n: '#e8d8b8', x: '#1c1c22' }, cw = 74, ch = 62, ox = 10, oy = 36;
    return {
      init(S) { S.grid = shuffle([].concat(KEY.r, KEY.b, KEY.n, KEY.x)); S.open = new Set(); S.clue = 0; S.over = 0; S.found = 0; S.msg = 'Pinky Didi\'s clue for red is below. Click the cards she means.'; },
      reveal(S, i) { const w = S.grid[i]; if (S.open.has(i) || S.over) return; S.open.add(i); const t = team(w), cl = CLUES[S.clue];
        if (t === 'x') { S.msg = 'IN-LAWS. The assassin. Game over. In fairness, it often is.'; S.over = 3.5; return; }
        if (t === 'r') { S.found++; if (cl[1].includes(w)) { S.msg = 'Correct! ' + w + ' is red.'; if (cl[1].every(x => S.open.has(S.grid.indexOf(x)))) { S.clue++; if (S.clue >= CLUES.length) { S.msg = 'All of Pinky\'s clues solved. She claims full credit.'; S.over = 3.5; } else S.msg += ' New clue.'; } } else S.msg = 'Red, but not what Pinky meant. She takes the point anyway.'; return; }
        S.msg = t === 'b' ? w + ' belongs to the blue team. Pinky stares into your soul.' : w + ' is a bystander. Like Bunty at every wedding.'; },
      click(S, x, y) { const q = Math.floor((x - ox) / cw), r = Math.floor((y - oy) / ch); if (q >= 0 && q < 5 && r >= 0 && r < 5) this.reveal(S, r * 5 + q); },
      auto(S) { const shut = S.grid.map((w, i) => S.open.has(i) ? -1 : i).filter(i => i >= 0 && S.grid[i] !== 'IN-LAWS'); if (!shut.length || S.over) return; const cl = CLUES[Math.min(S.clue, 2)], good = shut.filter(i => cl[1].includes(S.grid[i])); this.reveal(S, good.length && Math.random() < 0.7 ? pick(good) : pick(shut)); },
      update(S, dt) { if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); } },
      actions: [{ label: 'Guess for me', fn(S) { TOYS.codenames.auto(S); } }, { label: 'New grid', fn(S) { TOYS.codenames.init(S); } }],
      draw(c, S) {
        c.fillStyle = '#2a2440'; c.fillRect(0, 0, 392, 392); const cl = CLUES[Math.min(S.clue, 2)]; rr(c, 10, 6, 372, 24, 8, C.red); txt(c, 'Pinky Didi: "' + cl[0] + ', 3"', 196, 19, 14, '#fff6e0');
        S.grid.forEach((w, i) => { const x = ox + (i % 5) * cw, y = oy + Math.floor(i / 5) * ch, open = S.open.has(i), t = team(w); rr(c, x + 3, y + 3, cw - 6, ch - 6, 6, open ? COL[t] : '#f2e2c4', C.ink, 1.5); if (open) { txt(c, t === 'x' ? '☠' : t === 'n' ? '🧍' : '🕵', x + cw / 2, y + ch / 2 - 8, 16, C.ink); txt(c, w, x + cw / 2, y + ch / 2 + 14, w.length > 8 ? 8 : 10, t === 'x' ? '#fff' : C.ink); } else txt(c, w, x + cw / 2, y + ch / 2, w.length > 8 ? 9 : 11, C.ink); });
        panel(c, { title: 'Codenames', rows: [{ col: C.red, label: 'Red found', val: S.found + '/9' }, { col: C.blue, label: 'Blue agents', val: 8 }, { col: '#1c1c22', label: 'Assassin', val: 1 }], msg: S.msg });
      }
    };
  }

  const TOYS = { moksha: moksha(), ludo: ludo(), pachisi: pachisi(), carrom: carrom(), pallanguzhi: pallanguzhi(), aadupuli: aadupuli(), chaturanga: chaturanga(), chess: chess(), navakankari: navakankari(), chowka: chowka(), ganjifa: ganjifa(), business: business(), scrabble: scrabble(), catan: catan(), codenames: codenames() };
  // shared with toys2.js and toys3.js, which add the modern shelf
  Object.defineProperty(TOYS, '_h', { value: { TAU, C, PC, NAMES, FONT, ri, pick, ease, shuffle, rr, circ, line, txt, wrap, token, wood, die, cross, star, panel } });
  window.TOYS = TOYS; return TOYS;
})();
