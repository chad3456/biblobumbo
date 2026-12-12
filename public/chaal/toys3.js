/* Chaal, modern shelf, part two: Azul, UNO, Jenga, Taboo, Pictionary, Dobble, Mafia, Raja Mantri Chor Sipahi, Bluff, Wavelength.
   Simplified homages with our own art. */
(function () {
  'use strict';
  const TOYS = window.TOYS, H = TOYS._h;
  const { TAU, C, ri, pick, ease, shuffle, rr, circ, line, txt, wrap, token, star, cross, panel } = H;
  const hit = (bs, x, y) => bs.find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
  function button(c, b, on, dim) { rr(c, b.x, b.y + 3, b.w, b.h, 10, 'rgba(0,0,0,0.25)'); rr(c, b.x, b.y, b.w, b.h, 10, dim ? '#d9cfbd' : on ? C.gold : (b.col || '#fff4dc'), C.ink, 2); txt(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.size || 15, dim ? '#8a7d6a' : C.ink); }
  const bg = (c, col) => { c.fillStyle = col; c.fillRect(0, 0, 392, 400); };

  // ---------- Azul (homage) ----------
  function azul() {
    const TC = ['#2f6fd1', '#f2b630', '#d6402e', '#2b2b2b', '#1f8a83'], FL = [-1, -1, -2, -2, -2, -3, -3], CS = 30;
    const FP = i => [40 + i * 78, 46], wallCol = (r, k) => (k + r) % 5;
    const board = () => ({ lines: [0, 1, 2, 3, 4].map(() => [-1, 0]), wall: [0, 1, 2, 3, 4].map(() => [0, 0, 0, 0, 0]), floor: 0, score: 0 });
    function tileD(c, x, y, s, k) { rr(c, x, y, s, s, 4, TC[k], C.ink, 1.5); rr(c, x + 3, y + 3, s - 6, s * 0.3, 2, 'rgba(255,255,255,0.28)'); if (k === 1) circ(c, x + s / 2, y + s / 2 + 2, s * 0.14, '#fff4dc'); if (k === 4) { line(c, x + 5, y + s / 2, x + s - 5, y + s / 2, 1.5, 'rgba(255,255,255,0.6)'); line(c, x + s / 2, y + 5, x + s / 2, y + s - 5, 1.5, 'rgba(255,255,255,0.6)'); } }
    return {
      init(S) { S.bag = []; for (let k = 0; k < 5; k++) for (let n = 0; n < 20; n++) S.bag.push(k); shuffle(S.bag); S.b = [board(), board()]; S.round = 1; S.turn = 0; S.wait = 0; S.over = 0; S.flash = 0; this.fill(S); S.msg = 'Tap a tile in a factory: you take every tile of that colour.'; },
      fill(S) { S.fac = []; for (let i = 0; i < 5; i++) { if (S.bag.length < 4) { for (let k = 0; k < 5; k++) for (let n = 0; n < 8; n++) S.bag.push(k); shuffle(S.bag); } S.fac.push(S.bag.splice(0, 4)); } S.mid = []; },
      fits(B, r, k) { const L = B.lines[r]; return L[1] < r + 1 && (L[0] < 0 || L[0] === k) && !B.wall[r][wallCol(r, k)]; },
      place(B, k, n) { for (let r = 0; r < 5 && n > 0; r++) if (this.fits(B, r, k)) { const L = B.lines[r], put = Math.min(n, r + 1 - L[1]); L[0] = k; L[1] += put; n -= put; } B.floor += n; return n; },
      take(S, w, src, k) { const arr = src < 0 ? S.mid : S.fac[src], n = arr.filter(x => x === k).length; if (!n) return false; if (src >= 0) { S.mid.push(...arr.filter(x => x !== k)); S.fac[src] = []; } else S.mid = S.mid.filter(x => x !== k); S.mid.sort(); const spill = this.place(S.b[w], k, n); return [n, spill]; },
      score(B, r, cc) { let h = 1, v = 1; for (let x = cc - 1; x >= 0 && B.wall[r][x]; x--) h++; for (let x = cc + 1; x < 5 && B.wall[r][x]; x++) h++; for (let y = r - 1; y >= 0 && B.wall[y][cc]; y--) v++; for (let y = r + 1; y < 5 && B.wall[y][cc]; y++) v++; return (h > 1 && v > 1) ? h + v : h > 1 ? h : v; },
      endRound(S) {
        let done = false; S.b.forEach(B => { B.lines.forEach((L, r) => { if (L[1] === r + 1) { const cc = wallCol(r, L[0]); B.wall[r][cc] = 1; B.score += this.score(B, r, cc); B.lines[r] = [-1, 0]; } }); for (let i = 0; i < Math.min(7, B.floor); i++) B.score += FL[i]; B.score = Math.max(0, B.score); B.floor = 0; if (B.wall.some(row => row.every(Boolean))) done = true; });
        if (done || S.round >= 5) { S.b.forEach(B => { B.score += 2 * B.wall.filter(row => row.every(Boolean)).length; }); const a = S.b[0].score, n = S.b[1].score; S.msg = 'Final: you ' + a + ', Nani ' + n + '. ' + (a > n ? 'Your wall is a masterpiece.' : a < n ? 'Nani wins. She has been tiling since 1962.' : 'A tie. Nani says she let you.'); S.over = 5; return; }
        S.round++; this.fill(S); S.msg = 'Round ' + S.round + '. Walls scored.'; S.flash = 1;
      },
      after(S, w) { if (S.fac.every(f => !f.length) && !S.mid.length) { this.endRound(S); if (S.over) return; } S.turn = 1 - w; if (S.turn === 1) S.wait = 0.8; },
      options(S) { const o = []; S.fac.forEach((f, i) => new Set(f).forEach(k => o.push([i, k, f.filter(x => x === k).length]))); new Set(S.mid).forEach(k => o.push([-1, k, S.mid.filter(x => x === k).length])); return o; },
      best(S, w) { const B = S.b[w]; let best = null; for (const [src, k, n] of this.options(S)) { let room = 0; for (let r = 0; r < 5; r++) if (this.fits(B, r, k)) room += r + 1 - B.lines[r][1]; const sc = Math.min(n, room) - Math.max(0, n - room) * 2 + Math.random() * 0.5; if (!best || sc > best.sc) best = { sc: sc, src: src, k: k }; } return best; },
      bot(S) { const o = this.best(S, 1); if (!o) return this.after(S, 1); const [n, sp] = this.take(S, 1, o.src, o.k); S.msg = 'Nani took ' + n + ' tile' + (n > 1 ? 's' : '') + (sp ? ', and ' + sp + ' fell on the floor. "On purpose," she says.' : '.'); this.after(S, 1); },
      update(S, dt) { if (S.flash > 0) S.flash -= dt; if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.bot(S); } },
      mine(S, src, k) { const r = this.take(S, 0, src, k); if (!r) return; S.msg = 'You took ' + r[0] + '.' + (r[1] ? ' ' + r[1] + ' went to the floor line. Ouch.' : ''); this.after(S, 0); },
      click(S, x, y) {
        if (S.turn !== 0 || S.over) return;
        for (let i = 0; i < 5; i++) { const [fx, fy] = FP(i); S.fac[i].forEach((k, j) => { const tx = fx - 19 + (j % 2) * 20, ty = fy - 19 + Math.floor(j / 2) * 20; if (x >= tx && x <= tx + 18 && y >= ty && y <= ty + 18) this.mine(S, i, k); }); if (S.turn !== 0) return; }
        S.mid.forEach((k, j) => { const tx = 10 + j * 22; if (x >= tx && x <= tx + 20 && y >= 104 && y <= 124 && S.turn === 0) this.mine(S, -1, k); });
      },
      auto(S) { if (S.turn !== 0 || S.over) return; const o = this.best(S, 0); if (o) this.mine(S, o.src, o.k); },
      actions: [{ label: 'Pick for me', fn(S) { TOYS.azul.auto(S); } }, { label: 'New game', fn(S) { TOYS.azul.init(S); } }],
      draw(c, S) {
        bg(c, '#e9dfc9'); const B = S.b[0];
        for (let i = 0; i < 5; i++) { const [fx, fy] = FP(i); circ(c, fx, fy + 3, 34, 'rgba(0,0,0,0.2)'); circ(c, fx, fy, 34, '#f6efe0', C.ink, 2); S.fac[i].forEach((k, j) => tileD(c, fx - 19 + (j % 2) * 20, fy - 19 + Math.floor(j / 2) * 20, 18, k)); }
        txt(c, S.mid.length ? 'Centre' : 'Centre (empty)', 10, 94, 11, '#6a5a4a', 'left'); S.mid.forEach((k, j) => tileD(c, 10 + j * 22, 104, 20, k));
        for (let r = 0; r < 5; r++) { const y = 140 + r * 34, L = B.lines[r]; for (let j = 0; j <= r; j++) { const x = 190 - (j + 1) * CS - j * 2; if (j < L[1]) tileD(c, x, y, CS, L[0]); else rr(c, x, y, CS, CS, 4, '#d9ccb2', 'rgba(0,0,0,0.25)', 1); } }
        for (let r = 0; r < 5; r++) for (let q = 0; q < 5; q++) { const x = 210 + q * 34, y = 140 + r * 34, k = (q - r + 5) % 5; if (B.wall[r][q]) tileD(c, x, y, CS, k); else { rr(c, x, y, CS, CS, 4, TC[k], null); c.save(); c.globalAlpha = 0.72; rr(c, x, y, CS, CS, 4, '#efe6d2', 'rgba(0,0,0,0.25)', 1); c.restore(); } }
        line(c, 200, 140, 200, 306, 2, '#b8a888');
        txt(c, 'Floor', 10, 328, 11, '#6a5a4a', 'left'); for (let i = 0; i < 7; i++) { rr(c, 46 + i * 34, 316, CS, CS, 4, i < B.floor ? '#8a7a6a' : '#efe6d2', 'rgba(0,0,0,0.3)', 1); txt(c, String(FL[i]), 61 + i * 34, 331, 11, i < B.floor ? '#fff' : '#9a8a7a'); }
        txt(c, 'Tiles fill the first pattern line that can take them.', 196, 372, 11, '#6a5a4a', 'center', 600);
        panel(c, { title: 'Azul · round ' + S.round, rows: [{ col: TC[0], label: 'You', val: B.score, active: S.turn === 0 }, { col: TC[4], label: 'Nani', val: S.b[1].score, active: S.turn === 1 }], msg: S.msg });
      }
    };
  }

  // ---------- UNO ----------
  function uno() {
    const CC = { r: '#d6402e', y: '#f2b630', g: '#2f9e5b', b: '#2f6fd1', w: '#2b1d14' }, CN = { r: 'red', y: 'yellow', g: 'green', b: 'blue' }, WHO = ['You', 'Pinky Didi', 'Bunty Bhai', 'Sharma Uncle'];
    const LBL = { skip: '⊘', rev: '⇄', d2: '+2', w: 'W', w4: '+4' };
    const mk = () => { const d = []; for (const c of 'rygb') { d.push({ c: c, v: '0' }); for (const v of ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'skip', 'rev', 'd2']) d.push({ c: c, v: v }, { c: c, v: v }); } for (let i = 0; i < 4; i++) d.push({ c: 'w', v: 'w' }, { c: 'w', v: 'w4' }); return shuffle(d); };
    function ucard(c, x, y, w, h, cd, sel, colr) { y -= sel ? 10 : 0; rr(c, x, y, w, h, 6, '#fff', C.ink, 2); rr(c, x + 3, y + 3, w - 6, h - 6, 4, CC[cd.c]); c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(-0.5); c.beginPath(); c.ellipse(0, 0, w * 0.36, h * 0.36, 0, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.restore(); if (cd.c === 'w') { const q = [['r', -1, -1], ['y', 1, -1], ['g', -1, 1], ['b', 1, 1]]; q.forEach(([k, a, b]) => circ(c, x + w / 2 + a * w * 0.12, y + h / 2 + b * h * 0.1, w * 0.1, CC[k])); } txt(c, LBL[cd.v] || cd.v, x + w / 2, y + h / 2 + 1, cd.c === 'w' && cd.v === 'w' ? 0.1 : w * 0.38, cd.c === 'w' ? C.ink : CC[cd.c]); if (colr) circ(c, x + w - 8, y + 8, 6, CC[colr], '#fff', 1.5); }
    const HY = 300, DK = { x: 96, y: 130, w: 60, h: 88 };
    const hp = (S, i) => { const n = S.h[0].length, sp = Math.min(48, 330 / Math.max(1, n - 1)); return { x: 8 + i * sp, y: HY, w: 44, h: 66 }; };
    return {
      init(S) { S.deck = mk(); S.h = [0, 1, 2, 3].map(() => S.deck.splice(0, 7)); let t; do { t = S.deck.pop(); if (t.c === 'w' || isNaN(+t.v)) S.deck.unshift(t); } while (t.c === 'w' || isNaN(+t.v)); S.top = t; S.col = t.c; S.turn = 0; S.dir = 1; S.drew = false; S.wait = 0; S.over = 0; S.msg = 'Match the colour or the number. Tap the deck to draw.'; },
      ok(S, cd) { return cd.c === 'w' || cd.c === S.col || cd.v === S.top.v; },
      deal(S, p, n) { for (let i = 0; i < n; i++) { if (!S.deck.length) S.deck = mk(); S.h[p].push(S.deck.pop()); } },
      nx(S, k) { return (S.turn + S.dir * (k || 1) + 8) % 4; },
      play(S, p, i) {
        const cd = S.h[p].splice(i, 1)[0]; S.top = cd; S.drew = false; let m = (p === 0 ? 'You' : WHO[p]) + ' played ' + (cd.c === 'w' ? '' : CN[cd.c] + ' ') + (LBL[cd.v] || cd.v) + '.';
        if (cd.c === 'w') { const cnt = {}; S.h[p].forEach(x => { if (x.c !== 'w') cnt[x.c] = (cnt[x.c] || 0) + 1; }); S.col = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0] || pick('rygb'); m += ' Colour is now ' + CN[S.col] + '.'; } else S.col = cd.c;
        if (!S.h[p].length) { S.msg = m + (p === 0 ? ' You are out of cards. You win! Sharma Uncle checks the rulebook.' : ' ' + WHO[p] + ' wins. Loudly.'); S.over = 3.5; return; }
        if (S.h[p].length === 1) m += ' "UNO!"';
        let step = 1; if (cd.v === 'skip') { step = 2; m += ' ' + WHO[this.nx(S)] + ' is skipped.'; } else if (cd.v === 'rev') S.dir *= -1; else if (cd.v === 'd2' || cd.v === 'w4') { const v = this.nx(S); this.deal(S, v, cd.v === 'd2' ? 2 : 4); m += ' ' + WHO[v] + ' draws ' + (cd.v === 'd2' ? 2 : 4) + '. No stacking, says Sharma Uncle.'; step = 2; }
        S.msg = m; S.turn = this.nx(S, step); if (S.turn !== 0) S.wait = 0.9;
      },
      bot(S) { const p = S.turn, h = S.h[p]; let i = h.findIndex(cd => cd.c === S.col && this.ok(S, cd)); if (i < 0) i = h.findIndex(cd => cd.c !== 'w' && this.ok(S, cd)); if (i < 0) i = h.findIndex(cd => this.ok(S, cd)); if (i >= 0) return this.play(S, p, i); this.deal(S, p, 1); const last = h.length - 1; if (this.ok(S, h[last])) return this.play(S, p, last); S.msg = WHO[p] + ' drew a card and passed.'; S.turn = this.nx(S); if (S.turn !== 0) S.wait = 0.9; },
      update(S, dt) { if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.turn !== 0 && S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.bot(S); } },
      click(S, x, y) {
        if (S.turn !== 0 || S.over) return;
        if (hit([DK], x, y)) { if (S.drew) { S.drew = false; S.msg = 'You passed.'; S.turn = this.nx(S); S.wait = 0.9; return; } this.deal(S, 0, 1); S.drew = true; S.msg = this.ok(S, S.h[0][S.h[0].length - 1]) ? 'You drew a playable card. Play it, or tap the deck to pass.' : 'Nothing useful. Tap the deck again to pass.'; return; }
        for (let i = S.h[0].length - 1; i >= 0; i--) { const b = hp(S, i); if (x >= b.x && x <= b.x + b.w && y >= b.y - 10 && y <= b.y + b.h) { if (this.ok(S, S.h[0][i])) this.play(S, 0, i); else S.msg = 'That does not match ' + CN[S.col] + ' or ' + (LBL[S.top.v] || S.top.v) + '.'; return; } }
      },
      auto(S) { if (S.turn !== 0 || S.over) return; const i = S.h[0].findIndex(cd => this.ok(S, cd)); if (i >= 0) return this.play(S, 0, i); this.deal(S, 0, 1); S.msg = 'You drew and passed.'; S.turn = this.nx(S); S.wait = 0.9; },
      actions: [{ label: 'Play for me', fn(S) { TOYS.uno.auto(S); } }, { label: 'New game', fn(S) { TOYS.uno.init(S); } }],
      draw(c, S) {
        bg(c, '#1d4f3a'); circ(c, 196, 180, 150, 'rgba(255,255,255,0.05)');
        [1, 2, 3].forEach((p, j) => { const x = 70 + j * 126; txt(c, WHO[p], x, 18, 13, '#fff'); const n = S.h[p].length; for (let k = 0; k < n; k++) { const a = (k - (n - 1) / 2) * 0.09; c.save(); c.translate(x, 80); c.rotate(a); rr(c, -14, -40, 28, 40, 4, '#2b1d14', '#fff', 1.5); c.restore(); } txt(c, n + ' card' + (n === 1 ? ' · UNO!' : 's'), x, 96, 12, n === 1 ? C.gold : '#d8e8d8'); });
        for (let k = 0; k < 3; k++) rr(c, DK.x + k * 2, DK.y - k * 2, DK.w, DK.h, 6, '#2b1d14', '#fff', 2); txt(c, 'UNO', DK.x + DK.w / 2 + 4, DK.y + DK.h / 2 - 4, 18, C.gold); txt(c, S.drew ? 'pass' : 'draw', DK.x + DK.w / 2 + 4, DK.y + DK.h - 14, 11, '#fff');
        ucard(c, 200, 128, 64, 92, S.top, false, S.top.c === 'w' ? S.col : null); circ(c, 300, 174, 16, CC[S.col], '#fff', 3); txt(c, S.dir > 0 ? '↻' : '↺', 340, 174, 26, '#fff');
        S.h[0].forEach((cd, i) => { const b = hp(S, i); ucard(c, b.x, b.y, b.w, b.h, cd, S.turn === 0 && this.ok(S, cd)); });
        panel(c, { title: 'UNO', rows: WHO.map((n, p) => ({ col: ['#d6402e', '#c2459a', '#2f6fd1', '#8c6d4f'][p], label: n, val: S.h[p].length, active: S.turn === p })), msg: S.msg });
      }
    };
  }

  // ---------- Jenga ----------
  function jenga() {
    const BW = 52;
    return {
      init(S) { S.L = []; for (let i = 0; i < 18; i++) S.L.push([1, 1, 1]); S.top = []; S.turn = 0; S.pulled = [0, 0]; S.wob = 0; S.t = 0; S.anim = null; S.fall = null; S.wait = 0; S.msg = 'Tap a block to pull it. Not from the top two rows.'; },
      h: S => Math.min(13, 360 / (S.L.length + 1)),
      bx: (S, i, q) => 196 - BW * 1.5 + q * BW, by: (S, i) => 386 - (i + 1) * Math.min(13, 360 / (S.L.length + 1)),
      can(S, i, q) { return !S.anim && !S.fall && i < S.L.length - 2 && S.L[i][q]; },
      pull(S, i, q) {
        S.L[i][q] = 0; const row = S.L[i], risk = 0.015 + S.pulled[0] * 0.004 + S.pulled[1] * 0.004 + (row.join('') === '100' || row.join('') === '001' ? 0.55 : 0) + (row.join('') === '000' ? 1 : 0);
        S.pulled[S.turn]++; S.wob = 1; S.anim = { i: i, q: q, t: 0, risk: risk };
      },
      collapse(S) { const hh = this.h(S); S.fall = []; S.L.forEach((row, i) => row.forEach((b, q) => { if (b) S.fall.push({ x: this.bx(S, i, q), y: this.by(S, i), vx: (Math.random() - 0.5) * 140 + (q - 1) * 60, vy: -Math.random() * 60, r: 0, vr: (Math.random() - 0.5) * 6, h: hh }); })); S.top.forEach((b, q) => S.fall.push({ x: this.bx(S, 0, q), y: this.by(S, S.L.length), vx: (Math.random() - 0.5) * 200, vy: -50, r: 0, vr: 4, h: hh })); S.msg = (S.turn === 0 ? 'You' : 'Bunty Bhai') + ' knocked it over after ' + (S.pulled[0] + S.pulled[1]) + ' pulls. ' + (S.turn === 0 ? 'Bunty is already telling everyone.' : 'Bunty blames the fan.'); S.wait = 3.5; },
      update(S, dt) {
        S.t += dt; S.wob = Math.max(0, S.wob - dt * 0.8);
        if (S.fall) { S.fall.forEach(b => { b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt; if (b.y > 386 - b.h) { b.y = 386 - b.h; b.vy *= -0.3; b.vx *= 0.8; b.vr *= 0.7; } }); S.wait -= dt; if (S.wait <= 0) this.init(S); return; }
        if (S.anim) { const a = S.anim; a.t += dt; if (a.t > 0.9) { S.anim = null; if (Math.random() < a.risk) return this.collapse(S); S.top.push(1); if (S.top.length === 3) { S.L.push([1, 1, 1]); S.top = []; } S.turn = 1 - S.turn; S.msg = S.turn === 1 ? 'Steady. Bunty Bhai\'s turn.' : 'Bunty survived. Your turn.'; if (S.turn === 1) S.wait = 1; } return; }
        if (S.turn === 1 && S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.botMove(S); }
      },
      moves(S) { const m = []; for (let i = 0; i < S.L.length - 2; i++) S.L[i].forEach((b, q) => { if (b) { const r = S.L[i].slice(); r[q] = 0; const bad = r.join('') === '100' || r.join('') === '001' || r.join('') === '000'; m.push([i, q, bad ? -5 : q === 1 ? 2 : 1]); } }); return m; },
      botMove(S) { const m = this.moves(S); if (!m.length) return; m.sort((a, b) => b[2] - a[2] + Math.random() - 0.5); this.pull(S, m[0][0], m[0][1]); },
      click(S, x, y) { if (S.turn !== 0) return; const hh = this.h(S); for (let i = 0; i < S.L.length; i++) { const yy = this.by(S, i); if (y >= yy && y <= yy + hh) { const q = Math.floor((x - this.bx(S, i, 0)) / BW); if (q >= 0 && q < 3) { if (this.can(S, i, q)) this.pull(S, i, q); else if (i >= S.L.length - 2) S.msg = 'Not from the top two rows. Sharma Uncle is watching.'; } return; } } },
      auto(S) { if (S.turn === 0 && !S.anim && !S.fall) this.botMove(S); },
      actions: [{ label: 'Pull a safe-looking block', fn(S) { TOYS.jenga.auto(S); } }, { label: 'Rebuild the tower', fn(S) { TOYS.jenga.init(S); } }],
      draw(c, S) {
        bg(c, '#d9e8f2'); rr(c, 0, 386, 392, 14, 0, '#8a6a4a'); const hh = this.h(S);
        const blk = (x, y, w, h, odd, sel) => { const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, odd ? '#e8c48a' : '#f2d29a'); g.addColorStop(1, odd ? '#c99a5a' : '#d8ae6e'); rr(c, x, y, w, h, 2, g, sel ? C.red : '#7a5530', sel ? 2.5 : 1); if (odd) for (let k = 1; k < 4; k++) line(c, x + k * w / 4, y + 2, x + k * w / 4, y + h - 2, 0.8, 'rgba(120,80,40,0.35)'); else line(c, x + 4, y + h / 2, x + w - 4, y + h / 2, 0.8, 'rgba(120,80,40,0.35)'); };
        if (S.fall) { S.fall.forEach(b => { c.save(); c.translate(b.x + BW / 2, b.y + b.h / 2); c.rotate(b.r); blk(-BW / 2, -b.h / 2, BW - 2, b.h - 1, 0); c.restore(); }); }
        else {
          c.save(); c.translate(196, 386); c.rotate(Math.sin(S.t * 9) * S.wob * 0.02); c.translate(-196, -386);
          S.L.forEach((row, i) => row.forEach((b, q) => { if (!b) return; const an = S.anim && S.anim.i === i && S.anim.q === q; if (an) return; blk(this.bx(S, i, q), this.by(S, i), BW - 2, hh - 1, i % 2, false); }));
          S.top.forEach((b, q) => blk(this.bx(S, 0, q), this.by(S, S.L.length), BW - 2, hh - 1, S.L.length % 2, false));
          if (S.anim) { const a = S.anim, u = ease(a.t / 0.9), x0 = this.bx(S, a.i, a.q), y0 = this.by(S, a.i), x1 = this.bx(S, 0, S.top.length), y1 = this.by(S, S.L.length); const x = u < 0.4 ? x0 + (a.q === 0 ? -1 : 1) * u * 150 : x0 + (a.q === 0 ? -1 : 1) * 60 * (1 - (u - 0.4) / 0.6) + (x1 - x0) * ((u - 0.4) / 0.6), y = u < 0.4 ? y0 : y0 + (y1 - y0) * ease((u - 0.4) / 0.6); blk(x, y, BW - 2, hh - 1, 1, true); }
          c.restore();
        }
        panel(c, { title: 'Jenga', rows: [{ col: C.red, label: 'Your pulls', val: S.pulled[0], active: S.turn === 0 }, { col: C.blue, label: 'Bunty\'s pulls', val: S.pulled[1], active: S.turn === 1 }, { col: C.gold, label: 'Tower height', val: S.L.length }], draw: (c, y) => wrap(c, 'A row resting on one edge block is asking for trouble.', 496, y + 4, 172, 16, 12, '#6a5a4a'), msg: S.msg });
      }
    };
  }

  // ---------- Taboo ----------
  function taboo() {
    const CARDS = [['PAKORA', ['FRIED', 'RAIN', 'BESAN', 'SNACK', 'ONION'], ['The sky is crying and you want this with chai.', 'Dunk it in green chutney.', 'Kadhai. Oil. Crunch.'], ['SAMOSA', 'JALEBI', 'DHOKLA']],
      ['TRAFFIC', ['CAR', 'HORN', 'JAM', 'ROAD', 'SIGNAL'], ['Why everyone in Bengaluru is late.', 'Two hours to move two kilometres.', 'The reason your Uber says 4 minutes for 40 minutes.'], ['PARKING', 'METRO', 'TOLL']],
      ['CRICKET', ['BAT', 'BALL', 'WICKET', 'MATCH', 'OVER'], ['The real religion on Sunday afternoons.', 'Eleven players, a billion opinions.', 'The gully version uses a dustbin as stumps.'], ['FOOTBALL', 'KABADDI', 'CARROM']],
      ['WEDDING', ['SHAADI', 'BRIDE', 'GROOM', 'BARAAT', 'MARRIAGE'], ['Three days, nine functions, one horse.', 'Relatives you met once, all at once.', 'The DJ plays the same five songs.'], ['BIRTHDAY', 'DIWALI', 'HOLI']],
      ['MONSOON', ['RAIN', 'CLOUD', 'UMBRELLA', 'WET', 'SEASON'], ['Mumbai locals slow down, and so does life.', 'Paper boats and potholes return.', 'Peacocks dance and the electricity leaves.'], ['SUMMER', 'WINTER', 'CYCLONE']],
      ['AUTO', ['RICKSHAW', 'METER', 'THREE', 'DRIVER', 'RIDE'], ['"Bhaiya, meter se chaloge?"', 'It never goes exactly where you want to go.', 'Zero suspension, maximum opinions.'], ['TAXI', 'BUS', 'SCOOTER']],
      ['CHAI', ['TEA', 'MILK', 'SUGAR', 'CUP', 'GINGER'], ['The answer to every problem, served in a cutting glass.', 'Boil it four times. Then once more.', 'Nani\'s cure for sadness, fever and politics.'], ['COFFEE', 'LASSI', 'NIMBU PANI']]];
    const OB = [0, 1, 2, 3].map(i => ({ i: i, x: 12 + (i % 2) * 188, y: 268 + Math.floor(i / 2) * 60, w: 180, h: 50 })), LIM = 30;
    return {
      init(S) { S.deck = shuffle(CARDS.slice()); S.k = 0; S.pts = 0; S.n = 0; this.deal(S); },
      deal(S) { const cd = S.deck[S.k % S.deck.length]; S.card = cd; S.opts = shuffle([cd[0]].concat(cd[3])); S.wrong = []; S.t = 0; S.done = 0; S.buzz = Math.random() < 0.35 ? 6 + Math.random() * 12 : -1; S.bz = 0; S.msg = 'Pinky Didi is describing a word. Guess it before the timer runs out.'; },
      guess(S, i) { if (S.done || S.wrong.includes(i)) return; if (S.opts[i] === S.card[0]) { S.pts++; S.msg = 'YES! ' + S.card[0] + '. Pinky Didi screams. Neighbours complain.'; S.done = 2.4; S.n++; } else { S.wrong.push(i); S.msg = 'Not ' + S.opts[i] + '. Pinky Didi glares and talks faster.'; } },
      update(S, dt) {
        S.t += dt; if (S.bz > 0) S.bz -= dt;
        if (S.buzz > 0 && S.t > S.buzz && !S.done) { S.buzz = -1; S.bz = 2; S.msg = 'BZZZ! Sharma Uncle says she said a taboo word. She did not. The argument costs you three seconds.'; S.t += 3; }
        if (S.done) { S.done -= dt; if (S.done <= 0) { S.k++; this.deal(S); } return; }
        if (S.t >= LIM) { S.msg = 'Time! It was ' + S.card[0] + '. Pinky Didi needs a minute.'; S.done = 2.6; S.n++; }
      },
      click(S, x, y) { const b = hit(OB, x, y); if (b) this.guess(S, b.i); },
      auto(S) { if (S.done) return; const left = [0, 1, 2, 3].filter(i => !S.wrong.includes(i)); this.guess(S, Math.random() < 0.5 ? S.opts.indexOf(S.card[0]) : pick(left)); },
      actions: [{ label: 'Pass this card', fn(S) { S.k++; TOYS.taboo.deal(S); } }],
      draw(c, S) {
        bg(c, '#f6e2c8'); const shown = Math.min(3, 1 + Math.floor(S.t / 5));
        circ(c, 40, 52, 24, '#c2459a', C.ink, 2); txt(c, '💁‍♀️', 40, 54, 22); txt(c, 'Pinky Didi', 40, 90, 11, C.ink);
        rr(c, 74, 12, 306, 168, 14, '#fff', C.ink, 2); c.beginPath(); c.moveTo(74, 44); c.lineTo(62, 52); c.lineTo(74, 58); c.fillStyle = '#fff'; c.fill();
        let y = 24; for (let k = 0; k < shown; k++) y = wrap(c, '“' + S.card[2][k] + '”', 227, y, 286, 18, 15, C.ink) + 6;
        if (S.done) { rr(c, 96, 40, 262, 130, 12, '#7a2bbf', C.ink, 3); txt(c, S.card[0], 227, 70, 24, '#fff'); S.card[1].forEach((w, k) => txt(c, w, 227, 96 + k * 14, 11, '#e8d0f0')); }
        const f = 1 - Math.min(1, S.t / LIM); rr(c, 12, 196, 368, 14, 7, '#e4d0aa'); rr(c, 12, 196, 368 * f, 14, 7, f > 0.3 ? C.green : C.red); txt(c, '⏳ ' + Math.max(0, Math.ceil(LIM - S.t)) + 's', 196, 226, 14, C.ink);
        if (S.bz > 0) { rr(c, 236, 214, 144, 40, 10, C.red, C.ink, 2); txt(c, 'BZZZ! 🔔', 308, 234, 16, '#fff'); }
        OB.forEach(b => { const w = S.opts[b.i], dead = S.wrong.includes(b.i), win = S.done && w === S.card[0]; button(c, Object.assign({ label: w, col: win ? '#bfe6c9' : '#fff4dc' }, b), false, dead); });
        panel(c, { title: 'Taboo', rows: [{ col: C.green, label: 'Guessed', val: S.pts + '/' + S.n }, { col: '#8c6d4f', label: 'Sharma\'s buzzer', val: S.bz > 0 ? 'BZZZ' : 'armed' }], msg: S.msg });
      }
    };
  }

  // ---------- Pictionary ----------
  function pictionary() {
    const ring = (cx, cy, r, a0, a1, n) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; };
    const DOODLE = {
      sun: () => [ring(196, 200, 50, 0, TAU, 28)].concat([0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = k * TAU / 8; return [[196 + Math.cos(a) * 64, 200 + Math.sin(a) * 64], [196 + Math.cos(a) * 100, 200 + Math.sin(a) * 100]]; })),
      kite: () => [[[196, 90], [256, 180], [196, 290], [136, 180], [196, 90]], [[196, 90], [196, 290]], [[136, 180], [256, 180]], [[196, 290], [206, 310], [186, 330], [206, 350], [190, 372]]],
      house: () => [[[120, 330], [120, 200], [272, 200], [272, 330], [120, 330]], [[108, 210], [196, 110], [284, 210]], [[180, 330], [180, 270], [214, 270], [214, 330]], [[136, 226], [166, 226], [166, 252], [136, 252], [136, 226]]],
      mango: () => [ring(196, 220, 70, -2.6, 3.6, 30).map(([x, y], i) => [x + Math.sin(i / 5) * 8, y + (y - 220) * 0.2]), [[220, 150], [252, 112], [280, 120], [246, 146], [220, 150]]],
      umbrella: () => [ring(196, 210, 110, Math.PI, TAU, 26), [[86, 210], [123, 195], [159, 210], [196, 195], [233, 210], [269, 195], [306, 210]], [[196, 210], [196, 330]].concat(ring(176, 330, 20, 0, Math.PI, 10))],
      diya: () => [[[110, 250], [140, 300], [252, 300], [282, 250], [110, 250]], [[196, 240], [176, 200], [196, 150], [216, 200], [196, 240]]],
      'cricket bat': () => [[[176, 120], [216, 120], [220, 330], [172, 330], [176, 120]], [[188, 120], [188, 60], [204, 60], [204, 120]]],
      'pressure cooker': () => [[[110, 200], [110, 330], [282, 330], [282, 200], [110, 200]], [[100, 200], [292, 200]], [[180, 200], [180, 170], [212, 170], [212, 200]], [[196, 170], [196, 140]], [[282, 220], [370, 210]]]
    };
    const WORDS = Object.keys(DOODLE), WRONG = ['A rocket?', 'Is that... Nani?', 'A samosa!', 'Modern art.', 'A very sad cloud.', 'Bunty after exams.', 'The map of my colony.', 'An onion, emotionally.', 'Dev\'s startup logo?'], GU = ['Bunty Bhai', 'Nani', 'Iyer Sir'];
    const len = st => st.reduce((a, s) => a + s.reduce((b, p, i) => i ? b + Math.hypot(p[0] - s[i - 1][0], p[1] - s[i - 1][1]) : b, 0), 0);
    return {
      init(S) { S.w = 0; S.pts = 0; this.fresh(S); },
      fresh(S) { S.word = WORDS[S.w % WORDS.length]; S.strokes = []; S.cur = null; S.g = null; S.demo = null; S.msg = 'Draw "' + S.word + '" on the board, then press Done.'; },
      done(S) { if (S.g) return; const ink = len(S.strokes), good = ink > 220 && Math.random() < Math.min(0.85, ink / 900 + 0.2); const lines = shuffle(WRONG.slice()).slice(0, 2).map((w, k) => [GU[k], w]); lines.push([GU[2], good ? 'It is a ' + S.word + '. Obviously.' : pick(WRONG)]); S.g = { lines: lines, t: 0, good: good }; S.msg = ink < 30 ? 'An empty board. Bold choice.' : 'The panel is guessing…'; },
      update(S, dt) {
        if (S.demo) { const d = S.demo; d.t += dt; const all = d.src, tot = all.reduce((a, s) => a + s.length, 0), n = Math.floor(d.t * 26); let k = 0; S.strokes = all.map(s => { const take = Math.max(0, Math.min(s.length, n - k)); k += s.length; return s.slice(0, take); }).filter(s => s.length); if (n >= tot + 8) { S.demo = null; this.done(S); S.g.good = true; S.g.lines[2] = [GU[2], 'It is a ' + S.word + '. Obviously.']; } }
        if (S.g) { S.g.t += dt; if (S.g.t > 3.4 && !S.g.scored) { S.g.scored = 1; if (S.g.good) S.pts++; S.msg = S.g.good ? 'Iyer Sir got it! A point for your art.' : 'Nobody got it. It was "' + S.word + '". The panel blames the artist.'; } if (S.g.t > 6) { S.w++; this.fresh(S); } }
      },
      inBoard: (x, y) => x > 6 && x < 386 && y > 40 && y < 390,
      down(S, x, y) { if (S.g || S.demo || !this.inBoard(x, y)) return; S.cur = [[x, y]]; S.strokes.push(S.cur); },
      move(S, x, y) { if (!S.cur || !this.inBoard(x, y)) return; const l = S.cur[S.cur.length - 1]; if (Math.hypot(x - l[0], y - l[1]) > 2) S.cur.push([x, y]); },
      up(S) { S.cur = null; },
      auto(S) { if (!S.demo && !S.g) { S.strokes = []; S.demo = { t: 0, src: DOODLE[S.word]().map(s => { const out = []; for (let i = 1; i < s.length; i++) { const a = s[i - 1], b = s[i], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 12)); for (let k = 0; k < n; k++) out.push([a[0] + (b[0] - a[0]) * k / n + (Math.random() - 0.5) * 1.5, a[1] + (b[1] - a[1]) * k / n + (Math.random() - 0.5) * 1.5]); } out.push(s[s.length - 1]); return out; }) }; } },
      actions: [{ label: 'Done, let them guess', fn(S) { TOYS.pictionary.done(S); } }, { label: 'Clear', fn(S) { if (!S.g) S.strokes = []; } }, { label: 'Show me how', fn(S) { TOYS.pictionary.auto(S); } }, { label: 'New word', fn(S) { S.w++; TOYS.pictionary.fresh(S); } }],
      draw(c, S) {
        bg(c, '#cfd8dc'); rr(c, 6, 40, 380, 350, 10, '#fffef8', '#8a9aa0', 3); rr(c, 6, 6, 380, 28, 8, '#2b1d14'); txt(c, 'Draw: ' + S.word.toUpperCase(), 196, 21, 15, C.gold);
        c.lineCap = 'round'; c.lineJoin = 'round'; S.strokes.forEach(s => { if (s.length < 2) { circ(c, s[0][0], s[0][1], 2, '#1a3a8a'); return; } c.beginPath(); c.moveTo(s[0][0], s[0][1]); s.forEach(p => c.lineTo(p[0], p[1])); c.strokeStyle = '#1a3a8a'; c.lineWidth = 4; c.stroke(); });
        if (!S.strokes.length && !S.demo) txt(c, '✏️ draw here', 196, 215, 16, '#b0b8bc');
        if (S.g) S.g.lines.forEach((ln, k) => { if (S.g.t < k * 1.1) return; const y = 52 + k * 40; rr(c, 20, y, 352, 32, 10, k === 2 && S.g.good && S.g.t > 2.2 ? '#bfe6c9' : '#fff4dc', C.ink, 1.5); txt(c, ln[0] + ': ' + ln[1], 196, y + 17, 13, C.ink); });
        panel(c, { title: 'Pictionary', rows: [{ col: C.blue, label: 'Points', val: S.pts }, { col: C.gold, label: 'Word', val: (S.w % WORDS.length) + 1 + '/' + WORDS.length }], msg: S.msg });
      }
    };
  }

  // ---------- Dobble ----------
  function dobble() {
    const SYM = ['🥭', '🪁', '🛺', '🐘', '🦚', '🪔', '🍵', '🏏', '🌶️', '🥥', '🪷', '🚂', '🐄', '🍋', '☂️', '🥁', '🌙', '⭐', '🛕', '🧿', '🍌', '🐒', '🐯', '🌸'];
    const CX = [98, 294], CY = 200, R = 92;
    function layout(syms) { const out = [{ s: syms[0], x: 0, y: 0, z: 26 + ri(12), r: Math.random() * TAU }]; for (let i = 1; i < 8; i++) { const a = i / 7 * TAU + Math.random() * 0.3; out.push({ s: syms[i], x: Math.cos(a) * 58, y: Math.sin(a) * 58, z: 22 + ri(14), r: Math.random() * TAU }); } return out; }
    return {
      init(S) { S.sc = [0, 0]; S.t = 0; this.deal(S); },
      deal(S) { const pool = shuffle(SYM.slice()), shared = pool[0], a = shuffle([shared].concat(pool.slice(1, 8))), b = shuffle([shared].concat(pool.slice(8, 15))); S.shared = shared; S.cards = [layout(a), layout(b)]; S.bt = 2.8 + Math.random() * 3.2; S.freeze = 0; S.flash = 0; S.win = null; S.msg = 'Find the one symbol both cards share. Bunty Bhai is already looking.'; },
      found(S, who) { S.sc[who]++; S.win = who; S.flash = 1; S.msg = (who === 0 ? 'You spotted ' : 'Bunty Bhai shouted ') + S.shared + (who === 0 ? ' first!' : ' first. Insufferable.'); if (S.sc[who] >= 5) { S.msg += who === 0 ? ' Five rounds. You win!' : ' He wins. He will mention it at dinner.'; S.over = 3; } },
      update(S, dt) { S.t += dt; if (S.freeze > 0) S.freeze -= dt; if (S.flash > 0) { S.flash -= dt; if (S.flash <= 0) { if (S.over) { S.over = 0; this.init(S); } else this.deal(S); } return; } S.bt -= dt; if (S.bt <= 0) this.found(S, 1); },
      click(S, x, y) {
        if (S.flash > 0) return; if (S.freeze > 0) { S.msg = 'Frozen for a second. Penalty for wild guessing.'; return; }
        for (let k = 0; k < 2; k++) for (const it of S.cards[k]) if (Math.hypot(x - CX[k] - it.x, y - CY - it.y) < it.z * 0.6) { if (it.s === S.shared) this.found(S, 0); else { S.freeze = 1; S.msg = it.s + ' is only on one card. One-second penalty.'; } return; }
      },
      auto(S) { if (S.flash <= 0) this.found(S, Math.random() < 0.5 ? 0 : 1); },
      actions: [{ label: 'Give me a hint', fn(S) { S.msg = 'Hint: it is on the left card somewhere near... ' + (Math.abs(S.cards[0].find(i => i.s === S.shared).x) < 20 ? 'the middle.' : 'the edge.'); } }, { label: 'New game', fn(S) { TOYS.dobble.init(S); } }],
      draw(c, S) {
        bg(c, '#ffe7c2'); for (let k = 0; k < 2; k++) { circ(c, CX[k], CY + 5, R, 'rgba(0,0,0,0.18)'); circ(c, CX[k], CY, R, '#fff', C.ink, 3);
          S.cards[k].forEach(it => { const hot = S.flash > 0 && it.s === S.shared; if (hot) circ(c, CX[k] + it.x, CY + it.y, it.z * 0.75, S.win === 0 ? '#bfe6c9' : '#ffd0d0'); c.save(); c.translate(CX[k] + it.x, CY + it.y); c.rotate(it.r); c.font = it.z + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(it.s, 0, 0); c.restore(); }); }
        const f = Math.max(0, Math.min(1, S.bt / 6)); txt(c, 'Bunty Bhai is scanning…', 196, 322, 13, '#6a5a4a'); rr(c, 96, 336, 200, 10, 5, '#e4d0aa'); rr(c, 96, 336, 200 * f, 10, 5, C.blue);
        if (S.freeze > 0) txt(c, '❄️ frozen', 196, 40, 18, C.blue);
        panel(c, { title: 'Dobble', rows: [{ col: C.red, label: 'You', val: S.sc[0] }, { col: C.blue, label: 'Bunty Bhai', val: S.sc[1] }], draw: (c, y) => wrap(c, 'First to 5. Any two cards share exactly one symbol.', 496, y + 4, 172, 16, 12, '#6a5a4a'), msg: S.msg });
      }
    };
  }

  // ---------- Mafia ----------
  function mafia() {
    const P = [['You', '#d6402e'], ['Pinky', '#c2459a'], ['Bunty', '#f2b630'], ['Nani', '#2f9e5b'], ['Sharma', '#8c6d4f'], ['Iyer', '#2f6fd1'], ['Dev', '#7a4cc2'], ['Chhotu', '#1f8a83']];
    const pos = i => { const a = -Math.PI / 2 + i / 8 * TAU; return [196 + Math.cos(a) * 150, 200 + Math.sin(a) * 150]; };
    const SAY = ['A says B was "too quiet" at dinner.', 'A thinks B\'s alibi is "very convenient".', 'A points at B. No reason. Just vibes.', 'A says B laughed at the wrong moment.', 'A swears they saw B near the fridge at midnight.'];
    return {
      init(S) { const bots = shuffle([1, 2, 3, 4, 5, 6, 7]); S.maf = bots.slice(0, 2); S.alive = Array(8).fill(1); S.ph = 'night'; S.t = 0; S.lines = []; S.day = 0; S.over = 0; S.out = null; S.msg = 'Night falls. Everyone close your eyes. Especially Bunty.'; },
      villagers: S => S.alive.filter((a, i) => a && !S.maf.includes(i)).length, mafAlive: S => S.maf.filter(i => S.alive[i]).length,
      night(S) {
        const vic = S.alive.map((a, i) => a && !S.maf.includes(i) ? i : -1).filter(i => i >= 0), safe = vic.filter(i => i !== 0), tg = pick(safe.length && Math.random() > 0.12 ? safe : vic); S.alive[tg] = 0; S.out = tg;
        if (tg === 0) { S.msg = 'The Mafia came for you in the night. They were ' + S.maf.map(i => P[i][0]).join(' and ') + '.'; S.ph = 'over'; S.over = 4; return; }
        if (this.mafAlive(S) >= this.villagers(S)) { S.msg = P[tg][0] + ' was taken. The Mafia now outnumber you. It was ' + S.maf.map(i => P[i][0]).join(' and ') + '.'; S.ph = 'over'; S.over = 4; return; }
        S.day++; S.ph = 'day'; const al = S.alive.map((a, i) => a ? i : -1).filter(i => i > 0); S.lines = [];
        for (let k = 0; k < 2; k++) { const a = pick(al), cand = al.filter(i => i !== a && (S.maf.includes(a) ? !S.maf.includes(i) : true)), b = pick(cand.length ? cand : al); S.lines.push(pick(SAY).replace('A', P[a][0]).replace('B', P[b][0])); }
        if (S.alive[3]) { const hunch = Math.random() < 0.55 ? pick(S.maf.filter(i => S.alive[i])) : pick(al.filter(i => i !== 3)); S.lines.push('Nani has a hunch about ' + P[hunch][0] + '.'); S.hunch = hunch; } else S.hunch = null;
        S.msg = 'Day ' + S.day + '. ' + P[tg][0] + ' was found "napping permanently". Tap someone to vote them out.';
      },
      vote(S, i) {
        if (S.ph !== 'day' || !S.alive[i] || i === 0) return; S.alive[i] = 0; S.out = i; const m = S.maf.includes(i);
        if (!this.mafAlive(S)) { S.msg = P[i][0] + ' was Mafia, the last one. The village wins! Nani says she knew all along.'; S.ph = 'over'; S.over = 4; return; }
        if (this.mafAlive(S) >= this.villagers(S)) { S.msg = P[i][0] + ' was ' + (m ? 'Mafia, but' : 'innocent, and') + ' the Mafia now outnumber you. It was ' + S.maf.map(k => P[k][0]).join(' and ') + '.'; S.ph = 'over'; S.over = 4; return; }
        S.msg = P[i][0] + ' was ' + (m ? 'MAFIA. One down.' : 'innocent. Awkward.') + ' Night falls again.'; S.ph = 'night'; S.t = 0; S.lines = [];
      },
      update(S, dt) { S.t += dt; if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.ph === 'night' && S.t > 2.2) this.night(S); },
      click(S, x, y) { for (let i = 1; i < 8; i++) { const [px, py] = pos(i); if (Math.hypot(x - px, y - py) < 26) return this.vote(S, i); } },
      auto(S) { if (S.ph !== 'day') return; const al = S.alive.map((a, i) => a ? i : -1).filter(i => i > 0); this.vote(S, S.hunch != null && S.alive[S.hunch] && Math.random() < 0.6 ? S.hunch : pick(al)); },
      actions: [{ label: 'Trust Nani\'s hunch', fn(S) { if (S.hunch != null) TOYS.mafia.vote(S, S.hunch); } }, { label: 'New village', fn(S) { TOYS.mafia.init(S); } }],
      draw(c, S) {
        const night = S.ph === 'night'; bg(c, night ? '#141a33' : '#f3e7c9'); if (night) { circ(c, 196, 200, 40, '#fff2c0'); circ(c, 212, 190, 34, '#141a33'); for (let k = 0; k < 25; k++) circ(c, (k * 97) % 392, (k * 61) % 392, 1.4, '#fff'); } else { circ(c, 196, 120, 22, '#ffd23a'); }
        for (let i = 0; i < 8; i++) { const [x, y] = pos(i), al = S.alive[i], reveal = S.ph === 'over' || (!al && i === S.out); token(c, x, y, 22, al ? P[i][1] : '#888'); if (!al) cross(c, x, y, 12, '#fff'); if (reveal && S.maf.includes(i)) txt(c, '🕶️', x, y - 2, 20); txt(c, P[i][0], x, y + 34, 12, night ? '#fff' : C.ink); if (S.ph === 'day' && al && i === S.hunch) txt(c, '👵❓', x + 26, y - 22, 13); }
        if (S.ph === 'day') { rr(c, 86, 150, 220, 110, 12, 'rgba(255,255,255,0.85)', C.ink, 1.5); let y = 160; S.lines.forEach(l => { y = wrap(c, l, 196, y, 200, 15, 12, C.ink) + 3; }); }
        panel(c, { title: S.ph === 'night' ? 'Night' : S.ph === 'day' ? 'Day ' + S.day : 'Game over', rows: [{ col: C.green, label: 'Villagers left', val: this.villagers(S) }, { col: '#2b2b2b', label: 'Mafia left', val: S.ph === 'over' ? this.mafAlive(S) : '?' }], msg: S.msg });
      }
    };
  }

  // ---------- Raja Mantri Chor Sipahi ----------
  function rajamantri() {
    const RO = [{ hi: 'राजा', en: 'Raja', p: 1000, col: '#e8b030' }, { hi: 'मंत्री', en: 'Mantri', p: 800, col: '#2f6fd1' }, { hi: 'चोर', en: 'Chor', p: 0, col: '#2b2b2b' }, { hi: 'सिपाही', en: 'Sipahi', p: 500, col: '#2f9e5b' }];
    const WHO = ['You', 'Pinky Didi', 'Bunty Bhai', 'Nani'], SEAT = [[196, 320], [70, 196], [196, 74], [322, 196]], ROUNDS = 4;
    function chit(c, x, y, r, open, t) { c.save(); c.translate(x, y); c.rotate(Math.sin(t * 2 + x) * 0.04); if (open) { rr(c, -46, -30, 92, 60, 4, '#fffdf2', C.ink, 2); line(c, -46, 0, 46, 0, 1, 'rgba(0,0,0,0.12)'); txt(c, RO[r].hi, 0, -6, 20, RO[r].col); txt(c, RO[r].en, 0, 16, 12, C.ink); } else { rr(c, -30, -18, 60, 36, 3, '#f4ecd8', C.ink, 2); line(c, -30, 0, 30, 0, 1.5, 'rgba(0,0,0,0.25)'); line(c, 0, -18, 0, 18, 1.5, 'rgba(0,0,0,0.15)'); } c.restore(); }
    return {
      init(S) { S.sc = [0, 0, 0, 0]; S.round = 0; S.over = 0; this.throw(S); },
      throw(S) { S.role = shuffle([0, 1, 2, 3]); S.ph = 'fly'; S.t = 0; S.guess = -1; S.ok = null; S.msg = 'The chits are flying…'; S.round++; },
      who: (S, r) => S.role.indexOf(r),
      settle(S, g) {
        const m = this.who(S, 1), ch = this.who(S, 2); S.guess = g; S.ok = g === ch; S.ph = 'done'; S.t = 0;
        S.role.forEach((r, p) => { let v = RO[r].p; if (!S.ok && r === 1) v = 0; if (!S.ok && r === 2) v = 800; S.sc[p] += v; });
        S.msg = (m === 0 ? 'You' : WHO[m]) + ' pointed at ' + (g === 0 ? 'you' : WHO[g]) + '. ' + (S.ok ? 'Correct! The Chor is caught.' : 'Wrong! ' + (ch === 0 ? 'You were' : WHO[ch] + ' was') + ' the Chor and takes the Mantri\'s 800.');
        if (S.round >= ROUNDS) { const best = S.sc.indexOf(Math.max(...S.sc)); S.msg += ' After ' + ROUNDS + ' rounds, ' + (best === 0 ? 'you win' : WHO[best] + ' wins') + '.'; S.over = 4.5; }
      },
      update(S, dt) {
        S.t += dt; if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; }
        if (S.ph === 'fly' && S.t > 1.1) { S.ph = 'reveal'; S.t = 0; const m = this.who(S, 1), r = this.who(S, 0); S.msg = (r === 0 ? 'You are' : WHO[r] + ' is') + ' the Raja. "Mantri, find the Chor!" ' + (m === 0 ? 'You are the Mantri: tap who you think is the Chor.' : WHO[m] + ' is the Mantri and is thinking.'); }
        if (S.ph === 'reveal' && this.who(S, 1) !== 0 && S.t > 1.8) { const opts = [0, 1, 2, 3].filter(p => S.role[p] >= 2); this.settle(S, pick(opts)); }
        if (S.ph === 'done' && S.t > 3) this.throw(S);
      },
      click(S, x, y) { if (S.ph !== 'reveal' || this.who(S, 1) !== 0) return; for (let p = 1; p < 4; p++) if (S.role[p] >= 2 && Math.hypot(x - SEAT[p][0], y - SEAT[p][1]) < 44) return this.settle(S, p); },
      auto(S) { if (S.ph === 'reveal' && this.who(S, 1) === 0) this.settle(S, pick([1, 2, 3].filter(p => S.role[p] >= 2))); },
      actions: [{ label: 'Next throw', fn(S) { if (S.ph === 'done') TOYS.rajamantri.throw(S); } }, { label: 'New game', fn(S) { TOYS.rajamantri.init(S); } }],
      draw(c, S) {
        bg(c, '#8c5a3a'); for (let k = 0; k < 9; k++) line(c, 0, k * 46 + 10, 392, k * 46 + 18, 2, 'rgba(0,0,0,0.12)'); circ(c, 196, 196, 112, '#d8b98a', '#5a3a22', 4); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; circ(c, 196 + Math.cos(a) * 98, 196 + Math.sin(a) * 98, 4, '#b8402c'); }
        for (let p = 0; p < 4; p++) {
          const [sx, sy] = SEAT[p], u = S.ph === 'fly' ? ease(S.t / 1.1) : 1, x = 196 + (sx - 196) * u * 0.62, y = 196 + (sy - 196) * u * 0.62 - Math.sin(u * Math.PI) * 50, r = S.role[p];
          const open = S.ph !== 'fly' && (p === 0 || r <= 1 || S.ph === 'done'); chit(c, x, y, r, open, S.t);
          if (S.ph === 'reveal' && this.who(S, 1) === 0 && r >= 2 && p !== 0) rr(c, x - 36, y - 24, 72, 48, 6, null, C.gold, 3);
          if (S.guess === p) txt(c, S.ok ? '✋ caught' : '✋ wrong', x, y + 34, 12, S.ok ? '#bfffc9' : '#ffd0d0');
          txt(c, WHO[p], sx, p === 0 ? 372 : p === 2 ? 22 : sy + 52, 13, '#fff');
        }
        panel(c, { title: 'Round ' + Math.min(S.round, ROUNDS) + ' of ' + ROUNDS, rows: WHO.map((n, p) => ({ col: ['#d6402e', '#c2459a', '#2f6fd1', '#2f9e5b'][p], label: n, val: S.sc[p] })), msg: S.msg });
      }
    };
  }

  // ---------- Bluff ----------
  function bluff() {
    const RK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], SU = ['♠', '♥', '♦', '♣'], WHO = ['You', 'Pinky Didi', 'Sharma Uncle', 'Nani'], CALL = [0, 0.22, 0.5, 0.3], LIE = [0, 0.7, 0.2, 0.45];
    const HY = 304, PB = { x: 136, y: 246, w: 120, h: 38 }, RB = [{ id: 'call', x: 60, y: 246, w: 130, h: 38, label: 'Call bluff!' }, { id: 'pass', x: 202, y: 246, w: 130, h: 38, label: 'Let it go' }];
    const hp = (S, i) => { const n = S.h[0].length, sp = Math.min(44, 336 / Math.max(1, n - 1)); return { x: 8 + i * sp, y: HY, w: 40, h: 58 }; };
    return {
      init(S) { const d = []; RK.forEach((r, ri2) => SU.forEach(s => d.push([ri2, s]))); shuffle(d); S.h = [0, 1, 2, 3].map(() => d.splice(0, 6).sort((a, b) => a[0] - b[0])); S.rank = ri(13); S.turn = 0; S.pile = []; S.last = null; S.sel = []; S.ph = 'you'; S.wait = 0; S.over = 0; S.show = 0; S.msg = 'Call: ' + RK[S.rank] + 's. Select up to three cards and play them as ' + RK[S.rank] + 's, truthfully or not.'; },
      play(S, p, cards) { cards.forEach(cd => S.h[p].splice(S.h[p].indexOf(cd), 1)); S.pile.push(...cards); S.last = { p: p, cards: cards, rank: S.rank }; },
      resolve(S, caller) {
        const L = S.last, lie = L.cards.some(cd => cd[0] !== L.rank), loser = lie ? L.p : caller; S.h[loser].push(...S.pile); S.h[loser].sort((a, b) => a[0] - b[0]); S.reveal = L.cards; S.show = 2.2; const n = S.pile.length; S.pile = [];
        S.msg = (caller === 0 ? 'You call' : WHO[caller] + ' calls') + ' bluff on ' + (L.p === 0 ? 'you' : WHO[L.p]) + '. ' + (lie ? 'It WAS a bluff! ' : 'All true! ') + (loser === 0 ? 'You pick' : WHO[loser] + ' picks') + ' up ' + n + ' cards.';
        return loser;
      },
      checkWin(S) { const w = S.h.findIndex(h => !h.length); if (w >= 0) { S.msg += ' ' + (w === 0 ? 'You are out of cards. You win!' : WHO[w] + ' is out of cards and wins.'); S.over = 4; return true; } return false; },
      advance(S) { if (this.checkWin(S)) return; S.rank = (S.rank + 1) % 13; S.turn = (S.turn + 1) % 4; S.last = null; if (S.turn === 0) { S.ph = 'you'; S.msg += ' Your turn: ' + RK[S.rank] + 's.'; } else { S.ph = 'bot'; S.wait = 1.3; } },
      // after any play, others may call; human may be prompted
      afterPlay(S) {
        const L = S.last; for (let k = 1; k <= 3; k++) { const q = (L.p + k) % 4; if (q === 0) { S.ph = 'resp'; S.msg = WHO[L.p] + ' played ' + L.cards.length + ' card' + (L.cards.length > 1 ? 's' : '') + ' as ' + RK[L.rank] + 's. Call the bluff?'; S.respK = k; return; } if (this.botCalls(S, q)) { this.resolve(S, q); return this.advance(S); } }
        this.advance(S);
      },
      botCalls(S, q) { const L = S.last, mine = S.h[q].filter(cd => cd[0] === L.rank).length; if (mine + L.cards.length > 4) return true; return Math.random() < CALL[q] * (L.cards.length > 1 ? 1.3 : 0.8); },
      respond(S, call) { if (S.ph !== 'resp') return; if (call) { this.resolve(S, 0); return this.advance(S); } const L = S.last; for (let k = S.respK + 1; k <= 3; k++) { const q = (L.p + k) % 4; if (this.botCalls(S, q)) { this.resolve(S, q); return this.advance(S); } } S.msg = 'Nobody called. ' + WHO[L.p] + ' looks pleased.'; this.advance(S); },
      bot(S) { const p = S.turn, h = S.h[p], real = h.filter(cd => cd[0] === S.rank); let cards; if (real.length && Math.random() > LIE[p] * 0.4) cards = real.slice(0, 3); else cards = shuffle(h.slice()).slice(0, Math.min(h.length, 1 + ri(2))); this.play(S, p, cards); this.afterPlay(S); },
      mine(S) { if (S.ph !== 'you' || !S.sel.length) { S.msg = 'Select one to three cards first.'; return; } const cards = S.sel.map(i => S.h[0][i]); S.sel = []; this.play(S, 0, cards); S.msg = 'You played ' + cards.length + ' as ' + RK[S.rank] + 's.'; this.afterPlay(S); },
      update(S, dt) { if (S.show > 0) S.show -= dt; if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.ph === 'bot') { S.wait -= dt; if (S.wait <= 0) this.bot(S); } },
      click(S, x, y) {
        if (S.over) return; if (S.ph === 'resp') { const b = hit(RB, x, y); if (b) this.respond(S, b.id === 'call'); return; }
        if (S.ph !== 'you') return; if (hit([PB], x, y)) return this.mine(S);
        for (let i = S.h[0].length - 1; i >= 0; i--) { const b = hp(S, i); if (x >= b.x && x <= b.x + b.w && y >= b.y - 10 && y <= b.y + b.h) { if (S.sel.includes(i)) S.sel = S.sel.filter(k => k !== i); else if (S.sel.length < 3) S.sel.push(i); return; } }
      },
      auto(S) { if (S.ph === 'resp') return this.respond(S, Math.random() < 0.35); if (S.ph !== 'you') return; const h = S.h[0], real = h.map((cd, i) => cd[0] === S.rank ? i : -1).filter(i => i >= 0); S.sel = real.length ? real.slice(0, 3) : [ri(h.length)]; this.mine(S); },
      actions: [{ label: 'Play my turn for me', fn(S) { TOYS.bluff.auto(S); } }, { label: 'New game', fn(S) { TOYS.bluff.init(S); } }],
      draw(c, S) {
        bg(c, '#24443a'); [1, 2, 3].forEach((p, j) => { const x = 66 + j * 130; txt(c, WHO[p], x, 18, 13, '#fff'); for (let k = 0; k < Math.min(12, S.h[p].length); k++) rr(c, x - 30 + k * 5, 30, 26, 36, 3, '#7a2b3a', '#fff', 1); txt(c, S.h[p].length + ' cards', x, 80, 12, '#cfe0d8'); if (S.turn === p && S.ph === 'bot') txt(c, '🤔', x + 44, 46, 16); });
        for (let k = 0; k < Math.min(14, S.pile.length); k++) { c.save(); c.translate(196 + Math.sin(k * 2.3) * 14, 160 + Math.cos(k * 1.7) * 8); c.rotate(Math.sin(k * 5.1) * 0.5); rr(c, -18, -26, 36, 52, 4, '#7a2b3a', '#fff', 1.5); c.restore(); }
        rr(c, 120, 104, 152, 22, 8, '#fff4dc', C.ink, 1.5); txt(c, 'Called: ' + RK[S.rank] + 's · pile ' + S.pile.length, 196, 115, 12, C.ink);
        if (S.show > 0 && S.reveal) S.reveal.forEach((cd, k) => { const x = 196 + (k - (S.reveal.length - 1) / 2) * 44 - 18; rr(c, x, 140, 36, 52, 4, '#fffdf6', C.ink, 2); txt(c, RK[cd[0]], x + 18, 158, 13, cd[1] === '♥' || cd[1] === '♦' ? C.red : C.ink); txt(c, cd[1], x + 18, 178, 13, cd[1] === '♥' || cd[1] === '♦' ? C.red : C.ink); });
        if (S.ph === 'you') button(c, Object.assign({ label: S.sel.length ? 'Play ' + S.sel.length + ' as ' + RK[S.rank] + 's' : 'Select cards', size: 13 }, PB), false, !S.sel.length);
        if (S.ph === 'resp') RB.forEach(b => button(c, b));
        S.h[0].forEach((cd, i) => { const b = hp(S, i), sel = S.sel.includes(i), y = b.y - (sel ? 10 : 0), red = cd[1] === '♥' || cd[1] === '♦'; rr(c, b.x, y, b.w, b.h, 5, '#fffdf6', sel ? C.gold : C.ink, sel ? 3 : 1.5); txt(c, RK[cd[0]], b.x + b.w / 2, y + 18, 14, red ? C.red : C.ink); txt(c, cd[1], b.x + b.w / 2, y + 40, 14, red ? C.red : C.ink); });
        panel(c, { title: 'Bluff', rows: WHO.map((n, p) => ({ col: ['#d6402e', '#c2459a', '#8c6d4f', '#2f9e5b'][p], label: n, val: S.h[p].length, active: S.turn === p })), msg: S.msg });
      }
    };
  }

  // ---------- Wavelength ----------
  function wavelength() {
    const SP = [['Not spicy', 'Very spicy', [['Curd rice', 0.05], ['Maggi masala', 0.4], ['Pani puri water', 0.72], ['Nani\'s "not spicy" pickle', 0.9]]],
      ['Underrated', 'Overrated', [['Poha', 0.15], ['Afternoon naps', 0.08], ['Avocado toast', 0.85], ['Destination weddings', 0.8]]],
      ['Terrible gift', 'Great gift', [['A calendar from the bank', 0.12], ['Another dry-fruit box', 0.45], ['A steel tiffin', 0.62], ['Your Wi-Fi password', 0.93]]],
      ['Bad excuse', 'Great excuse', [['My dog ate the charger', 0.08], ['Network issue', 0.3], ['Traffic', 0.52], ['Mummy called', 0.82]]],
      ['Totally normal', 'Very weird', [['Ketchup on Maggi', 0.25], ['Pineapple on pizza', 0.55], ['Chai without sugar', 0.7], ['Socks with sandals', 0.86]]]];
    const GIVE = [['Iyer Sir', '#2f6fd1'], ['Bunty Bhai', '#f2b630'], ['Nani', '#2f9e5b'], ['Dev', '#7a4cc2']], CX = 196, CY = 286, R = 172;
    const ang = v => Math.PI + v * Math.PI;
    return {
      init(S) { S.sc = 0; S.n = 0; S.t = 0; this.deal(S); },
      deal(S) { const sp = pick(SP), cl = pick(sp[2]); S.sp = sp; S.clue = cl[0]; S.tg = Math.max(0.05, Math.min(0.95, cl[1] + (Math.random() - 0.5) * 0.08)); S.g = null; S.gv = GIVE[S.n % 4]; S.wait = 0; S.cover = 1; S.msg = S.gv[0] + ' gives a clue. Tap the dial where you think it belongs.'; },
      guess(S, v) { if (S.g != null) return; S.g = v; const d = Math.abs(v - S.tg), p = d < 0.04 ? 4 : d < 0.09 ? 3 : d < 0.14 ? 2 : 0; S.sc += p; S.n++; S.msg = p === 4 ? 'Bullseye! 4 points. ' + S.gv[0] + ' is unbearable now.' : p ? p + ' points. Close enough for family.' : 'Nowhere near. ' + S.gv[0] + ' questions your upbringing.'; S.wait = 3.2; },
      update(S, dt) { S.t += dt; if (S.g != null) { S.cover = Math.max(0, S.cover - dt * 2.5); S.wait -= dt; if (S.wait <= 0) this.deal(S); } },
      click(S, x, y) { if (y > CY + 8) return; const a = Math.atan2(y - CY, x - CX); if (Math.hypot(x - CX, y - CY) > R + 10) return; this.guess(S, Math.max(0, Math.min(1, (a + Math.PI) / Math.PI))); },
      auto(S) { if (S.g == null) this.guess(S, Math.max(0, Math.min(1, S.tg + (Math.random() - 0.5) * 0.25))); },
      actions: [{ label: 'New clue', fn(S) { TOYS.wavelength.deal(S); } }],
      draw(c, S) {
        bg(c, '#20344a'); c.beginPath(); c.arc(CX, CY, R + 12, Math.PI, TAU); c.closePath(); c.fillStyle = '#e9dcc0'; c.fill(); c.lineWidth = 3; c.strokeStyle = C.ink; c.stroke();
        [[0.14, '#f2b630'], [0.09, '#e8603a'], [0.04, '#2f6fd1']].forEach(([w, col]) => { c.beginPath(); c.moveTo(CX, CY); c.arc(CX, CY, R, ang(Math.max(0, S.tg - w)), ang(Math.min(1, S.tg + w))); c.closePath(); c.fillStyle = col; c.fill(); });
        txt(c, '4', CX + Math.cos(ang(S.tg)) * R * 0.8, CY + Math.sin(ang(S.tg)) * R * 0.8, 14, '#fff');
        if (S.cover > 0) { c.save(); c.beginPath(); c.moveTo(CX, CY); c.arc(CX, CY, R + 6, Math.PI + (1 - S.cover) * Math.PI, TAU); c.closePath(); c.fillStyle = '#3f6f8f'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 2; c.stroke(); c.restore(); if (S.cover > 0.9) txt(c, 'target hidden', CX + 60, CY - 60, 13, '#cfe4f0'); }
        if (S.g != null) { const a = ang(S.g); line(c, CX, CY, CX + Math.cos(a) * (R + 4), CY + Math.sin(a) * (R + 4), 5, C.red); }
        circ(c, CX, CY, 16, C.red, C.ink, 2.5);
        rr(c, 8, CY + 22, 376, 70, 10, '#fff4dc', C.ink, 2); txt(c, '← ' + S.sp[0], 18, CY + 40, 14, C.ink, 'left'); txt(c, S.sp[1] + ' →', 374, CY + 40, 14, C.ink, 'right');
        rr(c, 60, CY + 54, 272, 30, 8, S.gv[1]); txt(c, S.gv[0] + ': "' + S.clue + '"', 196, CY + 69, S.clue.length > 22 ? 12 : 14, '#fff');
        panel(c, { title: 'Wavelength', rows: [{ col: C.gold, label: 'Your points', val: S.sc }, { col: S.gv[1], label: 'Clue giver', val: S.gv[0].split(' ')[0] }, { col: C.blue, label: 'Rounds', val: S.n }], msg: S.msg });
      }
    };
  }

  // ---------- Cards vs Sanskaar (family-safe homage, our own deck) ----------
  function sanskaar() {
    const BLACK = ['Sharma ji\'s son got into IIT. My parents responded with ____.', 'The real reason the wedding started three hours late: ____.', 'Breaking news: Bengaluru traffic finally cleared by ____.', 'Nani\'s secret ingredient is ____.', 'The family WhatsApp group went silent because of ____.', 'My startup is basically Uber, but for ____.', 'What ruined Diwali this year? ____.', 'Next season, reality-show contestants must survive ____.', 'My resume says "team player". My team says ____.', 'The aunty at the sangeet would not stop asking about ____.', 'Dad\'s solution to every problem: ____.', 'Indian Standard Time, explained: ____.'];
    const WHITE = ['A 45-minute voice note', 'Mummy\'s chappal', 'An uncle explaining the economy', 'Good-morning flowers', 'A surprise visit from the in-laws', 'Unlimited pani puri', 'The neighbours\' Wi-Fi password', 'Board exam results', 'A Tupperware that was never returned', 'Astrology-based career advice', 'LinkedIn influencer energy', 'Monsoon potholes', 'A holiday nobody knew about', 'Ghee. Lots of ghee.', 'Dad\'s "one small story"', 'A last-over cricket finish', 'Sharma ji\'s son', 'Free samples at the mall', 'The TV remote in a plastic cover', 'Fifty missed calls from Mummy', 'Bargaining with an online store', '"Shaadi kab?"', 'Leftover biryani', 'A 6 AM yoga WhatsApp group', 'Turning it off and on again', 'An auto that refuses to go'];
    const WHO = ['You', 'Pinky Didi', 'Bunty Bhai', 'Disrupt Dev'], COL = [C.red, '#c2459a', C.blue, '#7a4cc2'], WIN = 5;
    const HP = i => ({ x: 8 + i * 76.5, y: 284, w: 72, h: 104 }), PP = i => ({ x: 8 + i * 128, y: 172, w: 120, h: 100 });
    function white(c, b, t, sel, dim, lift) { const y = b.y - (lift ? 8 : 0); rr(c, b.x, y + 3, b.w, b.h, 8, 'rgba(0,0,0,0.25)'); rr(c, b.x, y, b.w, b.h, 8, dim ? '#e6dfd2' : '#fffdf8', sel ? C.gold : C.ink, sel ? 4 : 2); wrap(c, t, b.x + b.w / 2, y + 8, b.w - 12, 14, b.w > 100 ? 13 : 11, dim ? '#9a8f80' : C.ink); }
    return {
      init(S) { S.bk = shuffle(BLACK.slice()); S.wd = shuffle(WHITE.slice()); S.hand = [0, 1, 2, 3].map(() => this.drawN(S, 5)); S.sc = [0, 0, 0, 0]; S.judge = 1; S.r = 0; S.over = 0; this.round(S); },
      drawN(S, n) { const out = []; for (let i = 0; i < n; i++) { if (!S.wd.length) S.wd = shuffle(WHITE.slice()); out.push(S.wd.pop()); } return out; },
      round(S) {
        if (!S.bk.length) S.bk = shuffle(BLACK.slice()); S.black = S.bk.pop(); S.played = []; S.win = -1; S.wait = 0; S.ph = 'play'; S.t = 0;
        if (S.judge === 0) { this.botsPlay(S); S.ph = 'judge'; S.msg = 'You are the judge. Tap the funniest answer.'; }
        else S.msg = WHO[S.judge] + ' is judging. Pick your funniest answer from your hand.';
      },
      botsPlay(S) { for (let p = 1; p < 4; p++) if (p !== S.judge) { const i = ri(S.hand[p].length); S.played.push({ p: p, t: S.hand[p].splice(i, 1)[0] }); S.hand[p].push(...this.drawN(S, 1)); } shuffle(S.played); },
      play(S, i) { if (S.ph !== 'play' || S.judge === 0) return; S.played.push({ p: 0, t: S.hand[0].splice(i, 1)[0] }); S.hand[0].push(...this.drawN(S, 1)); this.botsPlay(S); S.ph = 'reveal'; S.wait = 2; S.msg = WHO[S.judge] + ' reads every answer out loud, slowly, for drama.'; },
      pick(S, k) {
        const w = S.played[k]; S.win = k; S.sc[w.p]++; S.ph = 'done'; S.wait = 3;
        S.msg = (S.judge === 0 ? 'You picked' : WHO[S.judge] + ' picked') + ' "' + w.t + '", played by ' + (w.p === 0 ? 'you' : WHO[w.p]) + '.';
        if (S.sc[w.p] >= WIN) { S.msg += ' ' + (w.p === 0 ? 'You win the deck! Nani pretends not to have heard.' : WHO[w.p] + ' wins and will not stop talking about it.'); S.over = 4; }
      },
      update(S, dt) {
        S.t += dt; if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; }
        if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) { if (S.ph === 'reveal') this.pick(S, ri(S.played.length)); else if (S.ph === 'done') { S.judge = (S.judge + 1) % 4; S.r++; this.round(S); } } }
      },
      click(S, x, y) {
        if (S.ph === 'play' && S.judge !== 0) { for (let i = 0; i < 5; i++) if (hit([HP(i)], x, y)) return this.play(S, i); }
        else if (S.ph === 'judge') { for (let k = 0; k < S.played.length; k++) if (hit([PP(k)], x, y)) return this.pick(S, k); }
        else if (S.ph === 'done') S.wait = Math.min(S.wait, 0.01);
      },
      auto(S) { if (S.ph === 'play' && S.judge !== 0) this.play(S, ri(5)); else if (S.ph === 'judge') this.pick(S, ri(S.played.length)); },
      actions: [{ label: 'Play a random card', fn(S) { TOYS.sanskaar.auto(S); } }, { label: 'New game', fn(S) { TOYS.sanskaar.init(S); } }],
      draw(c, S) {
        bg(c, '#2a2320');
        rr(c, 10, 13, 180, 150, 10, '#111', '#f2e2c4', 2); wrap(c, S.black, 100, 24, 156, 19, 15, '#fff'); txt(c, 'Cards vs Sanskaar · homage', 100, 150, 9, '#8a7d6a');
        txt(c, 'Judge', 288, 30, 13, '#cbb89a'); token(c, 288, 64, 22, COL[S.judge]); txt(c, WHO[S.judge], 288, 102, 14, '#fff'); txt(c, '⚖️', 318, 50, 18);
        const n = S.ph === 'play' && S.judge !== 0 ? 0 : S.played.length;
        for (let k = 0; k < n; k++) { const b = PP(k), up = S.ph === 'reveal' ? S.t > 0.5 + k * 0.45 : true; if (!up) { rr(c, b.x, b.y, b.w, b.h, 8, '#fffdf8', C.ink, 2); txt(c, 'Cards vs', b.x + b.w / 2, b.y + 40, 12, '#9a8f80'); txt(c, 'Sanskaar', b.x + b.w / 2, b.y + 56, 12, '#9a8f80'); continue; } white(c, b, S.played[k].t, S.win === k, false, false); if (S.ph === 'done') txt(c, S.played[k].p === 0 ? 'you' : WHO[S.played[k].p], b.x + b.w / 2, b.y + b.h - 10, 11, S.win === k ? C.red : '#8a7d6a'); }
        if (S.ph === 'play' && S.judge !== 0) txt(c, 'Your hand ↓  tap one to play it', 196, 230, 14, '#f2e2c4');
        S.hand[0].forEach((t, i) => white(c, HP(i), t, false, S.judge === 0 || S.ph !== 'play', S.ph === 'play' && S.judge !== 0));
        panel(c, { title: 'Black cards won', rows: WHO.map((w, p) => ({ col: COL[p], label: w, val: S.sc[p], active: p === S.judge })), draw: (c, y) => wrap(c, 'Our own family-safe deck, not the real cards. First to ' + WIN + '.', 496, y + 4, 172, 16, 12, '#6a5a4a'), msg: S.msg });
      }
    };
  }

  Object.assign(TOYS, { azul: azul(), uno: uno(), jenga: jenga(), taboo: taboo(), pictionary: pictionary(), dobble: dobble(), mafia: mafia(), rajamantri: rajamantri(), bluff: bluff(), wavelength: wavelength(), sanskaar: sanskaar() });
})();
