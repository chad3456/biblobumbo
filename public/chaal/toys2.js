/* Chaal, modern shelf, part one: small playable homages, each drawn in the same 600 x 400 space.
   These are simplified versions with our own art, not the publishers' rules or artwork. */
(function () {
  'use strict';
  const TOYS = window.TOYS, H = TOYS._h;
  const { TAU, C, ri, pick, ease, shuffle, rr, circ, line, txt, wrap, token, star, cross, panel } = H;
  const hit = (bs, x, y) => bs.find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
  function button(c, b, on, dim) { rr(c, b.x, b.y + 3, b.w, b.h, 10, 'rgba(0,0,0,0.25)'); rr(c, b.x, b.y, b.w, b.h, 10, dim ? '#d9cfbd' : on ? C.gold : (b.col || '#fff4dc'), C.ink, 2); txt(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.size || 15, dim ? '#8a7d6a' : C.ink); }
  const bg = (c, col) => { c.fillStyle = col; c.fillRect(0, 0, 392, 400); };
  const SUITS = ['♠', '♥', '♦', '♣'], RED = s => s === '♥' || s === '♦';
  function pcard(c, x, y, w, h, r, s, sel, back) {
    rr(c, x, y + (sel ? -8 : 0), w, h, 5, back ? '#7a2b3a' : '#fffdf6', sel ? C.red : C.ink, sel ? 3 : 1.5); y += sel ? -8 : 0;
    if (back) { rr(c, x + 4, y + 4, w - 8, h - 8, 3, null, 'rgba(255,230,180,0.6)', 1.5); return; }
    const col = RED(s) ? C.red : C.ink; txt(c, r, x + w / 2, y + h * 0.34, Math.min(16, w * 0.42), col); txt(c, s, x + w / 2, y + h * 0.7, Math.min(16, w * 0.42), col);
  }

  // ---------- Never Have I Ever ----------
  function nhie() {
    const P = ['said "five minutes away" while still at home', 'eaten Maggi at 3 AM', 'pretended to know the steps at a sangeet', 'hidden a report card from my parents', 're-gifted a Diwali gift', 'missed a train by under a minute', 'fallen asleep at a wedding', 'cried at a Shah Rukh Khan film', 'pretended to be on a call to avoid a relative', 'forwarded a WhatsApp message without reading it', 'called my teacher "Mummy"', 'lost an umbrella in the monsoon', 'stood in the wrong queue for twenty minutes', 'left the family group and quietly rejoined', 'paid for a year of gym and gone twice', 'bargained over ten rupees and felt victorious', 'said "I\'m on my way" while choosing a shirt', 'eaten the last gulab jamun and blamed someone else'];
    const WHO = ['You', 'Pinky Didi', 'Bunty Bhai', 'Nani'], COL = [C.red, '#c2459a', C.blue, C.green], ODDS = [0, 0.55, 0.72, 0.35];
    const B = [{ id: 'y', x: 24, y: 300, w: 166, h: 48, label: 'Finger down 🙋', col: '#ffd98a' }, { id: 'n', x: 202, y: 300, w: 166, h: 48, label: 'Never! 😇', col: '#bfe6c9' }];
    return {
      init(S) { S.deck = shuffle(P.slice()); S.i = 0; S.f = [10, 10, 10, 10]; S.down = []; S.t = 0; S.wait = 0; S.over = 0; S.msg = 'Read the card. Be honest. Nani is watching.'; },
      answer(S, yes) {
        if (S.wait > 0 || S.over) return; const down = []; if (yes) { S.f[0]--; down.push(0); }
        for (let p = 1; p < 4; p++) if (Math.random() < ODDS[p]) { S.f[p]--; down.push(p); }
        S.down = down; S.wait = 1.6; const out = S.f.findIndex(v => v <= 0);
        if (out >= 0) { S.msg = (out === 0 ? 'You are' : WHO[out] + ' is') + ' out of fingers. No secrets left. New game.'; S.over = 3; }
        else S.msg = down.length === 4 ? 'Everyone put a finger down. Of course.' : down.length ? down.map(p => WHO[p]).join(', ') + ' put a finger down.' : 'Nobody? Liars, all of you.';
      },
      next(S) { S.i = (S.i + 1) % S.deck.length; S.t = 0; S.down = []; S.wait = 0; },
      update(S, dt) { S.t += dt; if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.next(S); } },
      click(S, x, y) { const b = hit(B, x, y); if (b) this.answer(S, b.id === 'y'); },
      auto(S) { this.answer(S, Math.random() < 0.5); },
      actions: [{ label: 'Finger down', fn(S) { TOYS.nhie.answer(S, true); } }, { label: 'Never!', fn(S) { TOYS.nhie.answer(S, false); } }, { label: 'Skip this card', fn(S) { TOYS.nhie.next(S); } }],
      draw(c, S) {
        bg(c, '#3b1f4a'); for (let i = 0; i < 30; i++) circ(c, (i * 131) % 392, (i * 71) % 280, 1.5, 'rgba(255,220,160,0.5)');
        const u = ease(S.t / 0.45), w = 330 * Math.max(0.04, u);
        c.save(); c.translate(196, 150); c.rotate((1 - u) * -0.2); rr(c, -w / 2, -110, w, 220, 16, '#fff4dc', C.ink, 3);
        if (u > 0.6) { rr(c, -w / 2 + 10, -100, w - 20, 34, 10, '#c2459a'); txt(c, 'Never have I ever…', 0, -82, 18, '#fff'); wrap(c, S.deck[S.i] + '.', 0, -50, w - 50, 26, 21, C.ink); }
        c.restore();
        B.forEach(b => button(c, b, false, S.wait > 0));
        panel(c, { title: 'Fingers left', rows: WHO.map((n, p) => ({ col: COL[p], label: n, val: S.f[p], active: S.down.includes(p) })),
          draw: (c, y) => { WHO.forEach((n, p) => { for (let k = 0; k < 10; k++) rr(c, 414 + k * 16.5, y + p * 16, 12, 11, 3, k < S.f[p] ? COL[p] : '#e4d8c2'); }); return y + 70; }, msg: S.msg });
      }
    };
  }

  // ---------- Chai Garam ----------
  function chaigaram() {
    const ING = [{ k: 'Adrak', col: '#d9a75a' }, { k: 'Elaichi', col: '#7cb342' }, { k: 'Kesar', col: '#f57c00' }, { k: 'Tulsi', col: '#2e7d32' }, { k: 'Gud', col: '#8d5524' }];
    const WHO = [['Auto bhaiya', '#f2b630'], ['Office aunty', '#c2459a'], ['Hostel student', '#2f6fd1'], ['Cricket coach', '#2f9e5b'], ['Newspaper uncle', '#8c6d4f'], ['Night-shift nurse', '#1f8a83'], ['College professor', '#7a4cc2']];
    const CX = [66, 196, 326], IB = ING.map((g, i) => ({ x: 8 + i * 76.5, y: 334, w: 72, h: 46, i: i }));
    const newC = () => { const n = 1 + ri(2), o = shuffle([0, 1, 2, 3, 4]).slice(0, n).sort(); const w = pick(WHO); return { name: w[0], col: w[1], order: o, pat: 1, rate: 1 / (22 + ri(14)), bob: Math.random() * 6 }; };
    const same = (a, b) => a.length === b.length && a.slice().sort().join() === b.slice().sort().join();
    return {
      init(S) { S.cust = [newC(), newC(), newC()]; S.kettle = []; S.pts = 0; S.rival = 0; S.t = 0; S.over = 0; S.pop = null; S.msg = 'Add ingredients to the kettle, then tap the customer whose order it matches.'; },
      stars: v => Math.floor(v / 2),
      serve(S, i) {
        if (S.over) return; const cu = S.cust[i]; if (!S.kettle.length) { S.msg = 'Serve what? Hot air? Add something to the kettle first.'; return; }
        if (same(S.kettle, cu.order)) { const fast = cu.pat > 0.55; S.pts += fast ? 2 : 1; S.msg = cu.name + (fast ? ' loved it. Five-star review!' : ' says "theek hai". One good review.'); S.pop = { x: CX[i], t: 0, good: 1 }; }
        else { S.rival += 1; S.msg = cu.name + ' wanted something else and walked to Bunty\'s tapri across the road.'; S.pop = { x: CX[i], t: 0, good: 0 }; }
        S.kettle = []; S.cust[i] = newC(); this.check(S);
      },
      check(S) { if (this.stars(S.pts) >= 4) { S.msg = 'Four stars! Your tapri is now "iconic". Bunty is furious.'; S.over = 3.5; } else if (this.stars(S.rival) >= 4) { S.msg = 'Bunty\'s tapri reached four stars first. He has started a podcast about it.'; S.over = 3.5; } },
      add(S, i) { if (S.over || S.kettle.includes(i) || S.kettle.length >= 3) return; S.kettle.push(i); },
      update(S, dt) {
        S.t += dt; if (S.pop) { S.pop.t += dt; if (S.pop.t > 1) S.pop = null; } if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; }
        S.cust.forEach((cu, i) => { cu.pat -= dt * cu.rate; if (cu.pat <= 0) { S.rival += 1; S.msg = cu.name + ' got tired of waiting and went to Bunty\'s tapri.'; S.cust[i] = newC(); this.check(S); } });
      },
      click(S, x, y) { const b = hit(IB, x, y); if (b) return this.add(S, b.i); if (x > 40 && x < 200 && y > 200 && y < 320) { S.kettle = []; S.msg = 'Kettle emptied. Start again.'; return; } if (y < 190) this.serve(S, x < 131 ? 0 : x < 261 ? 1 : 2); },
      auto(S) {
        if (S.over) return; const m = S.cust.findIndex(cu => same(S.kettle, cu.order)); if (m >= 0) return this.serve(S, m);
        const tgt = S.cust.slice().sort((a, b) => a.pat - b.pat)[0]; if (S.kettle.some(k => !tgt.order.includes(k))) { S.kettle = []; return; }
        const need = tgt.order.find(k => !S.kettle.includes(k)); if (need != null) this.add(S, need);
      },
      actions: [{ label: 'Make the next order for me', fn(S) { TOYS.chaigaram.auto(S); } }, { label: 'Empty the kettle', fn(S) { S.kettle = []; } }, { label: 'New day', fn(S) { TOYS.chaigaram.init(S); } }],
      draw(c, S) {
        bg(c, '#f7e3bd'); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#d6402e' : '#fff4dc'; c.beginPath(); c.moveTo(i * 49, 0); c.lineTo(i * 49 + 49, 0); c.lineTo(i * 49 + 49, 14); c.quadraticCurveTo(i * 49 + 24.5, 26, i * 49, 14); c.fill(); }
        S.cust.forEach((cu, i) => {
          const x = CX[i], y = 100 + Math.sin(S.t * 2 + cu.bob) * 2;
          rr(c, x - 52, 26, 104, 40, 12, '#fff', C.ink, 2); c.beginPath(); c.moveTo(x - 6, 66); c.lineTo(x, 76); c.lineTo(x + 6, 66); c.fillStyle = '#fff'; c.fill();
          cu.order.forEach((k, j) => { const ox = x - (cu.order.length - 1) * 22 + j * 44; circ(c, ox, 46, 13, ING[k].col, C.ink, 1.5); txt(c, ING[k].k.slice(0, 2), ox, 47, 11, '#fff'); });
          rr(c, x - 22, y + 18, 44, 44, 12, cu.col, C.ink, 2); circ(c, x, y, 20, '#e0b08a', C.ink, 2); circ(c, x - 7, y - 2, 2.5, C.ink); circ(c, x + 7, y - 2, 2.5, C.ink);
          c.beginPath(); c.arc(x, y + 6, 6, cu.pat > 0.4 ? 0.2 : Math.PI + 0.2, cu.pat > 0.4 ? Math.PI - 0.2 : TAU - 0.2); c.strokeStyle = C.ink; c.lineWidth = 2; c.stroke();
          txt(c, cu.name, x, 174, 12, C.ink); rr(c, x - 44, 184, 88, 7, 3, '#e4d0aa'); rr(c, x - 44, 184, 88 * Math.max(0, cu.pat), 7, 3, cu.pat > 0.4 ? C.green : C.red);
        });
        rr(c, 40, 286, 160, 30, 6, '#5a4a3a', C.ink, 2); for (let i = 0; i < 5; i++) circ(c, 62 + i * 29, 290, 7, i % 2 ? '#ff7a2a' : '#ffb02a');
        c.beginPath(); c.ellipse(120, 248, 52, 40, 0, 0, TAU); c.fillStyle = '#c0c4ca'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = C.ink; c.stroke();
        c.beginPath(); c.moveTo(168, 240); c.quadraticCurveTo(196, 220, 200, 206); c.lineWidth = 7; c.stroke(); rr(c, 96, 200, 48, 12, 5, '#9aa0a8', C.ink, 2);
        S.kettle.forEach((k, j) => { circ(c, 96 + j * 24, 252, 10, ING[k].col, C.ink, 1.5); });
        for (let j = 0; j < 3; j++) { c.beginPath(); const sx = 200 + j * 8; for (let q = 0; q < 12; q++) c.lineTo(sx + Math.sin(S.t * 3 + q * 0.6 + j) * 4, 200 - q * 6); c.strokeStyle = 'rgba(120,120,120,0.45)'; c.lineWidth = 3; c.stroke(); }
        txt(c, 'tap kettle to empty', 120, 326, 11, '#6a5a4a', 'center', 600);
        for (let j = 0; j < 4; j++) { const gx = 250 + j * 34; rr(c, gx, 236, 24, 34, 3, 'rgba(255,255,255,0.6)', C.ink, 1.5); rr(c, gx + 2, 248, 20, 20, 2, j < this.stars(S.pts) ? '#c98a3a' : '#f3e7d0'); }
        txt(c, 'cutting glasses = stars', 316, 284, 11, '#6a5a4a', 'center', 600);
        IB.forEach(b => { button(c, Object.assign({ label: ING[b.i].k, size: 14, col: S.kettle.includes(b.i) ? '#ffe9a8' : '#fff4dc' }, b)); circ(c, b.x + 10, b.y + 10, 6, ING[b.i].col, C.ink, 1); });
        if (S.pop) txt(c, S.pop.good ? '⭐ +review' : '😤 left', S.pop.x, 90 - S.pop.t * 40, 18, S.pop.good ? C.green : C.red);
        panel(c, { title: 'Chai Garam', rows: [{ col: C.red, label: 'Your tapri', val: '★'.repeat(this.stars(S.pts)) || '–' }, { col: C.blue, label: 'Bunty\'s tapri', val: '★'.repeat(this.stars(S.rival)) || '–' }, { col: C.gold, label: 'Reviews (yours)', val: S.pts }], msg: S.msg });
      }
    };
  }

  // ---------- SHASN ----------
  function shasn() {
    const ID = [{ n: 'Capitalist', col: '#e0a820' }, { n: 'Supremo', col: '#d6402e' }, { n: 'Showstopper', col: '#8e44ad' }, { n: 'Idealist', col: '#1f8a83' }];
    const Q = [['A flyover in your district develops a crack.', ['Blame the last government', 1], ['Order an inquiry, live on TV', 2]], ['A billionaire offers to fund your campaign.', ['Accept. Growth is growth.', 0], ['Refuse, and post about refusing', 3]], ['Your rally clashes with the cricket final.', ['Giant screens at the rally', 2], ['Move the rally. Voters first.', 3]], ['The opposition calls you weak.', ['Name a stadium after yourself', 1], ['Publish a 40-page policy', 3]], ['Onion prices double overnight.', ['Let the market sort it out', 0], ['Blame hoarders on prime time', 2]], ['A meme page mocks you.', ['Make a better meme', 2], ['Have the page "reviewed"', 1]], ['A start-up wants a ten-year tax holiday.', ['Approve it. Jobs!', 0], ['Only if they hire locally', 3]], ['Your rival quits their party.', ['Invite them to join yours', 0], ['Hold a victory march', 1]]];
    const DN = ['Mill Road', 'Tech Park', 'Old City', 'Riverside', 'Cantonment', 'Market Yard', 'Lake View', 'Station Area', 'New Colony'];
    const AB = [{ id: 0, x: 12, y: 300, w: 368, h: 38 }, { id: 1, x: 12, y: 346, w: 368, h: 38 }], YOU = '#2f6fd1', OP = '#c2459a';
    const dr = i => ({ x: 8 + (i % 3) * 128, y: 8 + Math.floor(i / 3) * 74, w: 122, h: 68 });
    return {
      init(S) { S.d = DN.map((n, i) => ({ n: n, cap: 3 + (i % 3 === 1 ? 2 : i % 2), me: 0, op: 0 })); S.q = shuffle(Q.slice()); S.r = 0; S.ph = 'ask'; S.left = 0; S.id = [0, 0, 0, 0]; S.opI = [0, 0, 0, 0]; S.over = 0; S.wait = 0; S.msg = 'Answer the question to win ideology and voters.'; },
      answer(S, k) {
        if (S.ph !== 'ask' || S.over) return; const a = S.q[S.r % S.q.length][1 + k], i = a[1]; S.id[i]++; S.left = 2;
        let m = 'You answered like a ' + ID[i].n + '. Place 2 voters.'; if (S.id[i] % 3 === 0) { S.left++; m = ID[i].n + ' power unlocked: one bonus voter. Place 3.'; } S.msg = m; S.ph = 'place';
      },
      place(S, i, who) { const d = S.d[i]; if (d.me + d.op >= d.cap) return false; d[who]++; return true; },
      opTurn(S) {
        const i = ri(4); S.opI[i]++; let n = 2 + (S.opI[i] % 3 === 0 ? 1 : 0);
        while (n-- > 0) { const open = S.d.map((d, j) => j).filter(j => S.d[j].me + S.d[j].op < S.d[j].cap); if (!open.length) break; open.sort((a, b) => (S.d[b].me - S.d[b].op + (S.d[b].me >= S.d[b].op ? 1 : -2)) - (S.d[a].me - S.d[a].op + (S.d[a].me >= S.d[a].op ? 1 : -2))); this.place(S, open[0], 'op'); }
        S.msg = 'Pinky Didi answered like a ' + ID[i].n + ' and grabbed voters.'; S.r++;
        if (S.r >= 8 || S.d.every(d => d.me + d.op >= d.cap)) { const w = S.d.filter(d => d.me > d.op).length, l = S.d.filter(d => d.op > d.me).length; S.msg = 'Results: you won ' + w + ' districts, Pinky won ' + l + '. ' + (w > l ? 'You form the government. Pinky demands a recount.' : w < l ? 'Pinky forms the government. You join the opposition, loudly.' : 'Hung assembly. Resort politics begins.'); S.over = 4; return; }
        S.ph = 'ask';
      },
      update(S, dt) { if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.opTurn(S); } },
      click(S, x, y) {
        if (S.ph === 'ask') { const b = hit(AB, x, y); if (b) this.answer(S, b.id); return; }
        if (S.ph === 'place') for (let i = 0; i < 9; i++) { const r = dr(i); if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) { if (!this.place(S, i, 'me')) { S.msg = DN[i] + ' is full.'; return; } if (--S.left <= 0 || S.d.every(d => d.me + d.op >= d.cap)) { S.ph = 'wait'; S.wait = 0.8; S.msg = 'Voters placed. Pinky Didi is thinking.'; } else S.msg = S.left + ' more voter' + (S.left > 1 ? 's' : '') + ' to place.'; return; } }
      },
      auto(S) {
        if (S.ph === 'ask') return this.answer(S, ri(2));
        if (S.ph === 'place') { const open = S.d.map((d, j) => j).filter(j => S.d[j].me + S.d[j].op < S.d[j].cap); if (!open.length) return; const j = open.sort((a, b) => (S.d[a].op - S.d[a].me) - (S.d[b].op - S.d[b].me))[0]; const r = dr(j); this.click(S, r.x + 5, r.y + 5); }
      },
      actions: [{ label: 'Let my advisor play', fn(S) { TOYS.shasn.auto(S); } }, { label: 'Call a fresh election', fn(S) { TOYS.shasn.init(S); } }],
      draw(c, S) {
        bg(c, '#f1e6d2');
        S.d.forEach((d, i) => {
          const r = dr(i), full = d.me + d.op >= d.cap, own = full ? (d.me > d.op ? YOU : d.op > d.me ? OP : '#999') : null, can = S.ph === 'place' && !full;
          rr(c, r.x, r.y, r.w, r.h, 10, can ? '#fff8e0' : '#fbf3e2', own || C.ink, own ? 4 : 2); txt(c, d.n, r.x + r.w / 2, r.y + 15, 13, C.ink);
          for (let k = 0; k < d.cap; k++) { const cx = r.x + r.w / 2 + (k - (d.cap - 1) / 2) * 22, col = k < d.me ? YOU : k < d.me + d.op ? OP : null; circ(c, cx, r.y + 44, 9, col || '#e9dcc4', C.ink, 1.5); }
        });
        const q = S.q[S.r % S.q.length];
        rr(c, 6, 232, 380, 160, 14, '#2b1d14'); wrap(c, S.ph === 'ask' ? q[0] : S.ph === 'place' ? 'Tap a district to place a voter.' : '…', 196, 244, 360, 20, 17, '#fff4dc');
        if (S.ph === 'ask') AB.forEach((b, k) => { const a = q[1 + k]; button(c, Object.assign({ label: a[0], size: 14, col: '#fff4dc' }, b)); circ(c, b.x + 16, b.y + b.h / 2, 7, ID[a[1]].col, C.ink, 1.5); });
        else { for (let k = 0; k < S.left; k++) token(c, 160 + k * 34, 330, 12, YOU); }
        panel(c, { title: 'Round ' + Math.min(8, S.r + 1) + ' of 8', rows: ID.map((d, k) => ({ col: d.col, label: d.n, val: S.id[k] })).concat([{ col: YOU, label: 'You: districts', val: S.d.filter(d => d.me + d.op >= d.cap && d.me > d.op).length }, { col: OP, label: 'Pinky: districts', val: S.d.filter(d => d.me + d.op >= d.cap && d.op > d.me).length }]), msg: S.msg });
      }
    };
  }

  // ---------- Sequence ----------
  function sequence() {
    const RK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Q', 'K'], CS = 38, O = 6, HY = 196, CORN = [0, 9, 90, 99];
    const deck2 = () => { const d = []; for (let k = 0; k < 2; k++) for (const s of SUITS) for (const r of RK.concat('J')) d.push(r + s); return shuffle(d); };
    const two = c => c === 'J♦' || c === 'J♣', one = c => c === 'J♥' || c === 'J♠';
    const DIRS = [[1, 0], [0, 1], [1, 1], [1, -1]];
    return {
      init(S) {
        const cs = []; for (let k = 0; k < 2; k++) for (const s of SUITS) for (const r of RK) cs.push(r + s); shuffle(cs);
        S.board = []; let j = 0; for (let i = 0; i < 100; i++) S.board.push(CORN.includes(i) ? '★' : cs[j++]);
        S.chip = Array(100).fill(0); S.deck = deck2(); S.hand = [[], []]; for (let k = 0; k < 5; k++) { S.hand[0].push(S.deck.pop()); S.hand[1].push(S.deck.pop()); }
        S.sel = -1; S.turn = 0; S.wait = 0; S.over = 0; S.last = -1; S.win = null; S.msg = 'Pick a card from your hand, then a matching space.';
      },
      own: (S, i, p) => CORN.includes(i) || S.chip[i] === p,
      run(S, i, p) { const x = i % 10, y = Math.floor(i / 10); let best = 0, cells = null; for (const [dx, dy] of DIRS) { const cs = [i]; for (const s of [1, -1]) { let k = 1; while (true) { const nx = x + dx * k * s, ny = y + dy * k * s; if (nx < 0 || ny < 0 || nx > 9 || ny > 9 || !this.own(S, ny * 10 + nx, p)) break; cs.push(ny * 10 + nx); k++; } } if (cs.length > best) { best = cs.length; cells = cs; } } return [best, cells]; },
      legal(S, card, p) { const out = []; for (let i = 0; i < 100; i++) { if (CORN.includes(i)) continue; if (one(card)) { if (S.chip[i] === 2 - p) out.push(i); } else if (S.chip[i] === 0 && (two(card) || S.board[i] === card)) out.push(i); } return out; },
      play(S, p, hi, cell) {
        const card = S.hand[p][hi]; if (one(card)) S.chip[cell] = 0; else S.chip[cell] = p + 1; S.last = cell; S.hand[p].splice(hi, 1); if (!S.deck.length) S.deck = deck2(); S.hand[p].push(S.deck.pop());
        if (!one(card)) { const [n, cells] = this.run(S, cell, p + 1); if (n >= 5) { S.win = cells; S.over = 4; S.msg = p === 0 ? 'SEQUENCE! Five in a row. Sharma Uncle checks the jacks twice, then concedes.' : 'Pinky Didi made a sequence. She would like a trophy.'; return; } }
        S.msg = (p === 0 ? 'You' : 'Pinky Didi') + (one(card) ? ' used a one-eyed jack to remove a chip.' : two(card) ? ' played a wild two-eyed jack.' : ' played ' + card + '.');
      },
      bot(S) {
        let best = null; S.hand[1].forEach((card, hi) => { for (const i of this.legal(S, card, 1)) { let sc; if (one(card)) sc = this.run(S, i, 1)[0] * 3 - 2; else { sc = this.run(S, i, 2)[0] * 3; S.chip[i] = 1; sc += this.run(S, i, 1)[0] * 2.2; S.chip[i] = 0; if (two(card)) sc -= 3; } sc += Math.random(); if (!best || sc > best.sc) best = { sc: sc, hi: hi, i: i }; } });
        if (best) this.play(S, 1, best.hi, best.i); else { S.hand[1].shift(); S.hand[1].push(S.deck.pop() || 'A♠'); S.msg = 'Pinky Didi swapped a dead card.'; }
        if (!S.over) S.turn = 0;
      },
      update(S, dt) { if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.bot(S); } },
      click(S, x, y) {
        if (S.turn !== 0 || S.over) return;
        if (x >= 404 && y >= HY - 8 && y <= HY + 50) { const i = Math.floor((x - 410) / 35); if (i < 0 || i > 4) return; if (S.sel === i && !one(S.hand[0][i]) && !this.legal(S, S.hand[0][i], 0).length) { S.hand[0].splice(i, 1); S.hand[0].push(S.deck.pop() || 'A♠'); S.sel = -1; S.msg = 'Dead card swapped for a new one.'; return; } S.sel = i; const c0 = S.hand[0][i]; S.msg = one(c0) ? 'One-eyed jack: click one of Pinky\'s chips to remove it.' : two(c0) ? 'Two-eyed jack: wild. Click any open space.' : this.legal(S, c0, 0).length ? 'Click a glowing ' + c0 + ' on the board.' : 'Both ' + c0 + ' spaces are taken. Dead card: click it again to swap.'; return; }
        const q = Math.floor((x - O) / CS), r = Math.floor((y - O) / CS); if (q < 0 || q > 9 || r < 0 || r > 9) return; if (S.sel < 0) { S.msg = 'Pick a card from your hand first.'; return; }
        const cell = r * 10 + q; if (!this.legal(S, S.hand[0][S.sel], 0).includes(cell)) { S.msg = 'That card cannot go there.'; return; }
        this.play(S, 0, S.sel, cell); S.sel = -1; if (!S.over) { S.turn = 1; S.wait = 0.8; }
      },
      auto(S) { if (S.turn !== 0 || S.over) return; const opts = []; S.hand[0].forEach((card, hi) => this.legal(S, card, 0).forEach(i => opts.push([hi, i, one(card) ? 0 : this.run(S, i, 1)[0] + Math.random()]))); if (!opts.length) return; opts.sort((a, b) => b[2] - a[2]); this.play(S, 0, opts[0][0], opts[0][1]); S.sel = -1; if (!S.over) { S.turn = 1; S.wait = 0.6; } },
      actions: [{ label: 'Play for me', fn(S) { TOYS.sequence.auto(S); } }, { label: 'New game', fn(S) { TOYS.sequence.init(S); } }],
      draw(c, S) {
        bg(c, '#1f6b4a'); const sel = S.sel >= 0 ? S.hand[0][S.sel] : null, lg = sel ? this.legal(S, sel, 0) : [];
        for (let i = 0; i < 100; i++) {
          const x = O + (i % 10) * CS, y = O + Math.floor(i / 10) * CS, b = S.board[i], glow = lg.includes(i);
          rr(c, x + 1, y + 1, CS - 2, CS - 2, 4, glow ? '#ffe27a' : '#fbf3e2', S.win && S.win.includes(i) ? C.red : 'rgba(0,0,0,0.3)', S.win && S.win.includes(i) ? 3 : 1);
          if (b === '★') star(c, x + CS / 2, y + CS / 2, 11, C.gold); else { const s = b.slice(-1), rk = b.slice(0, -1); txt(c, rk, x + CS / 2, y + 13, 12, RED(s) ? C.red : C.ink); txt(c, s, x + CS / 2, y + 27, 12, RED(s) ? C.red : C.ink); }
          if (S.chip[i]) token(c, x + CS / 2, y + CS / 2, 12, S.chip[i] === 1 ? C.green : C.blue);
          if (i === S.last) circ(c, x + CS / 2, y + CS / 2, 16, null, C.gold, 2.5);
        }
        panel(c, { title: 'Sequence', rows: [{ col: C.green, label: 'You', val: S.chip.filter(v => v === 1).length, active: S.turn === 0 }, { col: C.blue, label: 'Pinky Didi', val: S.chip.filter(v => v === 2).length, active: S.turn === 1 }],
          draw: (c, y) => { txt(c, 'Your hand', 496, HY - 18, 13, '#6a5a4a'); S.hand[0].forEach((card, i) => pcard(c, 410 + i * 35, HY, 32, 46, card.slice(0, -1), card.slice(-1), i === S.sel)); return HY + 56; }, msg: S.msg });
      }
    };
  }

  // ---------- Dixit ----------
  function dixit() {
    const M = { fish: ['Not all who wander are wet', 'The sky is just a bigger sea'], key: ['The answer was in my pocket all along', 'Locked out of my own life'], door: ['Monday morning', 'Every exit is an entrance somewhere'], teacup: ['A storm in a small place', 'The family WhatsApp group'], ladder: ['Ambition', 'Reaching for what is not there'], elephant: ['Never forgets', 'The thing nobody mentions at dinner'], kite: ['Freedom, with strings attached', 'Sankranti feelings'], boat: ['Paper promises', 'Childhood in the monsoon'], clock: ['Indian Standard Time', 'Five more minutes'], diya: ['Hope, small and stubborn', 'The last one awake'] };
    const KEYS = Object.keys(M), TELL = [['Iyer Sir', '#2f6fd1'], ['Bunty Bhai', '#f2b630'], ['Nani', '#2f9e5b'], ['Pinky Didi', '#c2459a']];
    const pos = i => ({ x: 10 + (i % 2) * 188, y: 40 + Math.floor(i / 2) * 178, w: 180, h: 170 });
    function motif(c, m, x, y, s, t) {
      c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 2.5; c.strokeStyle = C.ink; const f = (col) => { c.fillStyle = col; c.fill(); c.stroke(); };
      if (m === 'fish') { c.rotate(Math.sin(t) * 0.15); c.beginPath(); c.ellipse(0, 0, 26, 14, 0, 0, TAU); f('#ff8a3d'); c.beginPath(); c.moveTo(24, 0); c.lineTo(40, -12); c.lineTo(40, 12); c.closePath(); f('#ff8a3d'); circ(c, -14, -3, 3, C.ink); }
      else if (m === 'key') { circ(c, -18, 0, 12, '#e8b030', C.ink, 2.5); circ(c, -18, 0, 5, '#5a4a7a'); rr(c, -6, -4, 40, 8, 2, '#e8b030', C.ink, 2); rr(c, 22, 4, 6, 10, 1, '#e8b030', C.ink, 2); rr(c, 12, 4, 6, 7, 1, '#e8b030', C.ink, 2); }
      else if (m === 'door') { c.beginPath(); c.moveTo(-16, 30); c.lineTo(-16, -14); c.arc(0, -14, 16, Math.PI, 0); c.lineTo(16, 30); c.closePath(); f('#ffe9a8'); c.beginPath(); c.moveTo(-34, 30); c.lineTo(34, 30); c.stroke(); circ(c, 9, 8, 2, C.ink); }
      else if (m === 'teacup') { c.beginPath(); c.moveTo(-20, 0); c.quadraticCurveTo(-18, 24, 0, 24); c.quadraticCurveTo(18, 24, 20, 0); c.closePath(); f('#fff4dc'); c.beginPath(); c.arc(22, 10, 7, -1.4, 1.4); c.stroke(); c.beginPath(); c.ellipse(0, -22, 18, 9, 0, 0, TAU); f('#6b7080'); line(c, -4, -14, -8, -4, 2, '#7ab8ff'); line(c, 6, -14, 2, -4, 2, '#7ab8ff'); line(c, 0, -14, 4, -8, 2.5, '#ffd23a'); }
      else if (m === 'ladder') { line(c, -10, 36, -6, -40, 3, '#8a5a3a'); line(c, 10, 36, 6, -40, 3, '#8a5a3a'); for (let k = 0; k < 6; k++) line(c, -9 + k * 0.6, 28 - k * 13, 9 - k * 0.6, 28 - k * 13, 2.5, '#8a5a3a'); }
      else if (m === 'elephant') { c.beginPath(); c.ellipse(4, 4, 26, 16, 0, 0, TAU); f('#9aa3b5'); circ(c, -20, -6, 12, '#9aa3b5', C.ink, 2.5); c.beginPath(); c.moveTo(-30, -2); c.quadraticCurveTo(-36, 16, -28 + Math.sin(t) * 4, 22); c.lineWidth = 5; c.stroke(); c.lineWidth = 2.5; for (const lx of [-12, -2, 12, 22]) rr(c, lx, 14, 7, 12, 2, '#9aa3b5', C.ink, 2); circ(c, -23, -9, 2, C.ink); }
      else if (m === 'kite') { c.rotate(Math.sin(t) * 0.2); c.beginPath(); c.moveTo(0, -26); c.lineTo(20, 0); c.lineTo(0, 30); c.lineTo(-20, 0); c.closePath(); f('#d6402e'); line(c, 0, -26, 0, 30, 1.5, C.ink); line(c, -20, 0, 20, 0, 1.5, C.ink); c.beginPath(); c.moveTo(0, 30); for (let k = 0; k < 8; k++) c.lineTo(Math.sin(t * 2 + k) * 6, 30 + k * 6); c.stroke(); }
      else if (m === 'boat') { c.beginPath(); c.moveTo(-28, 0); c.lineTo(28, 0); c.lineTo(18, 14); c.lineTo(-18, 14); c.closePath(); f('#fff'); c.beginPath(); c.moveTo(-10, 0); c.lineTo(0, -22); c.lineTo(10, 0); c.closePath(); f('#fff'); }
      else if (m === 'clock') { c.beginPath(); c.ellipse(0, 0, 24, 22 + Math.sin(t) * 2, 0, 0, TAU); f('#fff4dc'); line(c, 0, 0, 0, -14, 2.5, C.ink); line(c, 0, 0, 10 * Math.cos(t), 10 * Math.sin(t), 2, C.red); c.beginPath(); c.moveTo(-10, 20); c.quadraticCurveTo(-8, 34, -4, 30); c.stroke(); }
      else if (m === 'diya') { c.beginPath(); c.moveTo(-24, 4); c.quadraticCurveTo(0, 30, 24, 4); c.lineTo(30, 0); c.closePath(); f('#c86a2a'); c.beginPath(); c.moveTo(22, 2); c.quadraticCurveTo(14 + Math.sin(t * 4) * 2, -18, 20, -26); c.quadraticCurveTo(28, -12, 22, 2); c.fillStyle = '#ffd23a'; c.fill(); }
      c.restore();
    }
    function card(c, x, y, w, h, cd, t) {
      c.save(); rr(c, x, y, w, h, 12, null); c.clip();
      const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, 'hsl(' + cd.h + ',55%,32%)'); g.addColorStop(1, 'hsl(' + cd.h2 + ',65%,72%)'); c.fillStyle = g; c.fillRect(x, y, w, h);
      for (let k = 0; k < 14; k++) circ(c, x + ((k * 53 + cd.h) % w), y + ((k * 37 + cd.h2) % (h * 0.6)), 1.3, 'rgba(255,255,230,0.7)');
      if (cd.moon) circ(c, x + w * 0.78, y + h * 0.2, 16, '#fff2c0');
      c.beginPath(); c.moveTo(x, y + h); for (let k = 0; k <= 8; k++) c.lineTo(x + k * w / 8, y + h * 0.78 + Math.sin(k * 1.3 + cd.h) * 10); c.lineTo(x + w, y + h); c.fillStyle = 'hsla(' + cd.h + ',40%,18%,0.75)'; c.fill();
      c.beginPath(); for (let k = 0; k < 60; k++) { const a = k * 0.3, r = 2 + k * 0.6; c.lineTo(x + w * 0.22 + Math.cos(a + t * 0.3) * r, y + h * 0.3 + Math.sin(a + t * 0.3) * r * 0.6); } c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 1.5; c.stroke();
      motif(c, cd.m, x + w / 2, y + h * 0.52 + Math.sin(t + cd.h) * 4, 1.4, t);
      c.restore(); rr(c, x, y, w, h, 12, null, '#f7e6c0', 4);
    }
    return {
      init(S) { S.round = 0; S.score = [0, 0, 0, 0]; this.deal(S); },
      deal(S) { const ms = shuffle(KEYS.slice()).slice(0, 4); S.cards = ms.map(m => ({ m: m, h: ri(360), h2: ri(360), moon: Math.random() < 0.6 })); S.tg = ri(4); S.teller = S.round % 4; S.clue = pick(M[S.cards[S.tg].m]); S.pick = -1; S.res = null; S.t = 0; S.wait = 0; S.msg = TELL[S.teller][0] + ' is the storyteller. Which card do they mean?'; },
      guess(S, i) {
        if (S.res) return; S.pick = i; const right = [i === S.tg, Math.random() < 0.55, Math.random() < 0.55], n = right.filter(Boolean).length;
        if (n === 0 || n === 3) { S.score[0] += 2; S.msg = (n === 0 ? 'Nobody found it. Too obscure.' : 'Everyone found it. Too obvious.') + ' The storyteller gets nothing; everyone else scores 2.'; }
        else { if (right[0]) S.score[0] += 3; S.msg = right[0] ? 'Correct! You and ' + TELL[S.teller][0] + ' score 3.' : 'Not that one. ' + TELL[S.teller][0] + ' meant the ' + S.cards[S.tg].m + '.'; }
        S.res = right; S.wait = 3.2; S.round++;
      },
      update(S, dt) { S.t += dt; if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.deal(S); } },
      click(S, x, y) { if (S.res) { S.wait = Math.min(S.wait, 0.01); return; } for (let i = 0; i < 4; i++) { const p = pos(i); if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) return this.guess(S, i); } },
      auto(S) { if (!S.res) this.guess(S, Math.random() < 0.6 ? S.tg : ri(4)); },
      actions: [{ label: 'New clue', fn(S) { TOYS.dixit.deal(S); } }],
      draw(c, S) {
        bg(c, '#2a2142'); rr(c, 8, 6, 376, 28, 10, TELL[S.teller][1]); txt(c, TELL[S.teller][0] + ': "' + S.clue + '"', 196, 21, S.clue.length > 30 ? 13 : 15, '#fff');
        S.cards.forEach((cd, i) => { const p = pos(i), up = S.pick === i ? -4 : 0; card(c, p.x, p.y + up, p.w, p.h, cd, S.t); if (S.res) { if (i === S.tg) { rr(c, p.x, p.y, p.w, p.h, 12, null, C.gold, 6); txt(c, '✓ the storyteller\'s card', p.x + p.w / 2, p.y + p.h - 14, 13, '#fff'); } else if (i === S.pick) { rr(c, p.x, p.y, p.w, p.h, 12, 'rgba(0,0,0,0.35)', C.red, 4); txt(c, 'your guess', p.x + p.w / 2, p.y + p.h - 14, 13, '#fff'); } } });
        panel(c, { title: 'Dixit', rows: [{ col: C.red, label: 'Your score', val: S.score[0] }, { col: TELL[S.teller][1], label: 'Storyteller', val: TELL[S.teller][0].split(' ')[0] }], draw: (c, y) => wrap(c, 'Cards are generated here, not the published art.', 496, y + 4, 170, 16, 12, '#6a5a4a'), msg: S.msg });
      }
    };
  }

  // ---------- Secret Hitler (simplified, chancellor's chair) ----------
  function secrethitler() {
    const BOTS = ['Pinky Didi', 'Bunty Bhai', 'Sharma Uncle', 'Nani'], BCOL = ['#c2459a', '#f2b630', '#8c6d4f', '#2f9e5b'];
    const TB = [{ i: 0, x: 66, y: 154, w: 116, h: 112 }, { i: 1, x: 210, y: 154, w: 116, h: 112 }], PB = BOTS.map((n, i) => ({ i: i, x: 8 + i * 96, y: 316, w: 88, h: 70 }));
    function tile(c, x, y, w, h, L) { rr(c, x, y, w, h, 10, L ? '#3a78b8' : '#b8442c', C.ink, 3); rr(c, x + 6, y + 6, w - 12, h - 12, 7, null, 'rgba(255,255,255,0.5)', 2); if (L) { c.beginPath(); c.moveTo(x + w / 2 - 18, y + h / 2); c.quadraticCurveTo(x + w / 2, y + h / 2 - 24, x + w / 2 + 18, y + h / 2); c.quadraticCurveTo(x + w / 2, y + h / 2 - 8, x + w / 2 - 18, y + h / 2); c.fillStyle = '#fff'; c.fill(); } else { circ(c, x + w / 2, y + h / 2 - 6, 13, null, '#fff', 3); line(c, x + w / 2 - 9, y + h / 2 + 6, x + w / 2 + 9, y + h / 2 - 18, 3, '#fff'); } txt(c, L ? 'LIBERAL' : 'FASCIST', x + w / 2, y + h - 18, 12, '#fff'); }
    return {
      init(S) { const r = shuffle([0, 1, 2, 3]); S.role = []; S.role[r[0]] = 'F'; S.role[r[1]] = 'H'; S.role[r[2]] = 'L'; S.role[r[3]] = 'L'; S.alive = [1, 1, 1, 1]; S.deck = shuffle('LLLLLLFFFFFFFFFFF'.split('')); S.disc = []; S.L = 0; S.F = 0; S.pres = 0; S.over = 0; S.lastP = null; S.t = 0; this.round(S); },
      draw3(S) { if (S.deck.length < 3) { S.deck = shuffle(S.deck.concat(S.disc)); S.disc = []; } return [S.deck.pop(), S.deck.pop(), S.deck.pop()]; },
      round(S) {
        let tries = 0; while (!S.alive[S.pres] && tries++ < 5) S.pres = (S.pres + 1) % 4; const p = S.pres, three = this.draw3(S), bad = S.role[p] !== 'L';
        const di = bad ? (three.indexOf('L') >= 0 ? three.indexOf('L') : 0) : (three.indexOf('F') >= 0 ? three.indexOf('F') : 0); S.disc.push(three[di]); S.two = three.filter((x, k) => k !== di);
        const nL = three.filter(x => x === 'L').length, claimL = bad && three[di] === 'L' ? Math.max(0, nL - 1) : nL;
        S.claim = BOTS[p] + ' (President): "I drew ' + (claimL === 0 ? 'three Fascist policies. Unlucky." ' : claimL + ' Liberal. I passed you the best I could."');
        S.ph = 'choose'; S.msg = 'Choose which policy to enact.';
      },
      enact(S, k) {
        if (S.ph !== 'choose') return; const p = S.two[k]; S.disc.push(S.two[1 - k]); if (p === 'L') S.L++; else S.F++; S.lastP = p; S.t = 0;
        if (S.L >= 5) return this.end(S, 'Five Liberal policies. The Liberals win.');
        if (S.F >= 6) return this.end(S, 'Six Fascist policies. The Fascists win.');
        if (p === 'F' && (S.F === 4 || S.F === 5)) { S.ph = 'exec'; S.msg = 'Fascist policy ' + S.F + ' unlocks an execution. Tap a player you think is the secret leader.'; return; }
        S.msg = p === 'L' ? 'Liberal policy enacted. The room relaxes, slightly.' : 'You enacted a Fascist policy. Everyone is now staring at you.'; S.pres = (S.pres + 1) % 4; S.ph = 'next'; S.wait = 1.4;
      },
      execute(S, i) { if (S.ph !== 'exec' || !S.alive[i]) return; S.alive[i] = 0; if (S.role[i] === 'H') return this.end(S, BOTS[i] + ' was the secret leader. The Liberals win.'); S.msg = BOTS[i] + ' was ' + (S.role[i] === 'F' ? 'a Fascist. Good, but not the leader.' : 'a Liberal. Oops. They will haunt the group chat.'); S.pres = (S.pres + 1) % 4; S.ph = 'next'; S.wait = 1.8; },
      end(S, m) { S.msg = m + ' Roles: ' + BOTS.map((n, i) => n.split(' ')[0] + ' ' + ({ L: 'Liberal', F: 'Fascist', H: 'leader' })[S.role[i]]).join(', ') + '.'; S.ph = 'over'; S.over = 5; },
      update(S, dt) { S.t += dt; if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.ph === 'next') { S.wait -= dt; if (S.wait <= 0) this.round(S); } },
      click(S, x, y) { if (S.ph === 'choose') { const b = hit(TB, x, y); if (b) this.enact(S, b.i); } else if (S.ph === 'exec') { const b = hit(PB, x, y); if (b) this.execute(S, b.i); } },
      auto(S) { if (S.ph === 'choose') this.enact(S, S.two[0] === 'L' ? 0 : S.two[1] === 'L' ? 1 : 0); else if (S.ph === 'exec') this.execute(S, pick([0, 1, 2, 3].filter(i => S.alive[i]))); },
      actions: [{ label: 'Choose for me', fn(S) { TOYS.secrethitler.auto(S); } }, { label: 'New game', fn(S) { TOYS.secrethitler.init(S); } }],
      draw(c, S) {
        bg(c, '#3a2e26');
        rr(c, 8, 8, 376, 64, 10, '#2e5f8f', C.ink, 2); for (let k = 0; k < 5; k++) { const x = 18 + k * 72; rr(c, x, 18, 64, 44, 6, k < S.L ? '#3a78b8' : 'rgba(255,255,255,0.15)', 'rgba(255,255,255,0.5)', 1.5); if (k < S.L) txt(c, 'L', x + 32, 41, 18, '#fff'); }
        rr(c, 8, 80, 376, 64, 10, '#8f3a28', C.ink, 2); for (let k = 0; k < 6; k++) { const x = 16 + k * 61; rr(c, x, 90, 54, 44, 6, k < S.F ? '#b8442c' : 'rgba(255,255,255,0.15)', 'rgba(255,255,255,0.5)', 1.5); if (k < S.F) txt(c, 'F', x + 27, 113, 18, '#fff'); else if (k === 3 || k === 4) txt(c, '☠', x + 27, 113, 16, 'rgba(255,255,255,0.5)'); }
        if (S.ph === 'choose') TB.forEach(b => tile(c, b.x, b.y + Math.sin(S.t * 3 + b.i) * 2, b.w, b.h, S.two[b.i] === 'L'));
        else if (S.lastP) { tile(c, 138, 154 - Math.max(0, 1 - S.t * 3) * 30, 116, 112, S.lastP === 'L'); }
        wrap(c, S.ph === 'choose' ? S.claim : '', 196, 274, 370, 15, 12, '#f2e2c4');
        PB.forEach(b => { const on = S.ph === 'exec' && S.alive[b.i]; rr(c, b.x, b.y, b.w, b.h, 10, S.alive[b.i] ? '#fff4dc' : '#6a5a4a', on ? C.red : C.ink, on ? 3 : 2); circ(c, b.x + b.w / 2, b.y + 24, 13, BCOL[b.i], C.ink, 2); if (b.i === S.pres && S.ph !== 'over') txt(c, '🎩', b.x + b.w - 14, b.y + 14, 14, C.ink); txt(c, BOTS[b.i].split(' ')[0], b.x + b.w / 2, b.y + 52, 13, S.alive[b.i] ? C.ink : '#ccc'); if (!S.alive[b.i]) cross(c, b.x + b.w / 2, b.y + 24, 12, C.red); if (S.ph === 'over') txt(c, ({ L: 'Liberal', F: 'Fascist', H: 'LEADER' })[S.role[b.i]], b.x + b.w / 2, b.y + 64, 10, S.role[b.i] === 'L' ? C.blue : C.red); });
        panel(c, { title: 'Chancellor: you', rows: [{ col: '#3a78b8', label: 'Liberal track', val: S.L + '/5' }, { col: '#b8442c', label: 'Fascist track', val: S.F + '/6' }, { col: C.gold, label: 'Deck left', val: S.deck.length }], msg: S.msg });
      }
    };
  }

  // ---------- Exploding Kittens (homage) ----------
  function kittens() {
    const WHO = ['You', 'Pinky Didi', 'Bunty Bhai'], COL = [C.red, '#c2459a', C.blue];
    const LAB = { skip: 'Skip', future: 'See future', shuffle: 'Shuffle', defuse: 'Defuse', chai: 'Chai Cat', boom: 'KITTEN!' }, CC = { skip: '#7cc4f0', future: '#c79af0', shuffle: '#f0c36a', defuse: '#8fd08f', chai: '#f2e2c4', boom: '#2b1d14' };
    function cat(c, x, y, s, col, bomb, t) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-16, -6); c.lineTo(-14, -24); c.lineTo(-4, -14); c.lineTo(4, -14); c.lineTo(14, -24); c.lineTo(16, -6); c.closePath(); c.fillStyle = col; c.fill(); circ(c, 0, 0, 17, col, C.ink, 2); circ(c, -6, -2, 3, C.ink); circ(c, 6, -2, 3, C.ink); line(c, -3, 6, 3, 6, 1.5, C.ink); for (const s2 of [-1, 1]) { line(c, s2 * 8, 4, s2 * 22, 1, 1, C.ink); line(c, s2 * 8, 7, s2 * 22, 9, 1, C.ink); } if (bomb) { circ(c, 18, 18, 10, '#222', C.ink, 1.5); line(c, 22, 9, 26, 2, 2, '#c8a46a'); star(c, 27, 0, 5 + Math.sin(t * 20) * 2, '#ffd23a'); } c.restore(); }
    function cardF(c, x, y, w, h, k, t, sel) { rr(c, x, y - (sel ? 8 : 0), w, h, 7, CC[k], C.ink, 2); y -= sel ? 8 : 0; if (k === 'boom' || k === 'chai') cat(c, x + w / 2, y + h * 0.45, w / 70, k === 'boom' ? '#f2b630' : '#e8a070', k === 'boom', t); else txt(c, ({ skip: '⏭', future: '🔮', shuffle: '🔀', defuse: '🧯' })[k], x + w / 2, y + h * 0.42, w * 0.38); txt(c, LAB[k], x + w / 2, y + h - 11, 10, k === 'boom' ? '#fff' : C.ink); }
    const HY = 300, DK = { x: 80, y: 120, w: 76, h: 104 };
    const handPos = (S, i) => { const n = S.hand[0].length, sp = Math.min(62, 320 / Math.max(1, n - 1)); return { x: 14 + i * sp, y: HY, w: 56, h: 80 }; };
    return {
      init(S) {
        const base = []; for (let k = 0; k < 4; k++) base.push('skip', 'future', 'shuffle'); for (let k = 0; k < 6; k++) base.push('chai'); base.push('defuse'); shuffle(base);
        S.hand = [0, 1, 2].map(() => ['defuse'].concat(base.splice(0, 3))); S.deck = shuffle(base.concat(['boom', 'boom'])); S.alive = [1, 1, 1]; S.turn = 0; S.top = null; S.peek = 0; S.know = [0, 0, 0]; S.wait = 0; S.over = 0; S.t = 0; S.boom = 0; S.msg = 'Your turn. Play a card if you like, then tap the deck to draw.';
      },
      nextTurn(S) { do { S.turn = (S.turn + 1) % 3; } while (!S.alive[S.turn]); const al = S.alive.filter(Boolean).length; if (al === 1) { const w = S.alive.indexOf(1); S.msg = (w === 0 ? 'You are' : WHO[w] + ' is') + ' the last one standing. No cats were harmed. Several players were.'; S.over = 3.5; return; } if (S.turn !== 0) S.wait = 0.9; },
      drawCard(S, p) {
        const k = S.deck.pop(); S.know = [0, 0, 0];
        if (k === 'boom') { S.boom = 1; const d = S.hand[p].indexOf('defuse'); if (d >= 0) { S.hand[p].splice(d, 1); S.deck.splice(ri(S.deck.length + 1), 0, 'boom'); S.top = 'defuse'; S.msg = WHO[p] + ' drew a kitten and defused it, then hid it back in the deck. Somewhere.'; } else { S.alive[p] = 0; S.top = 'boom'; S.msg = (p === 0 ? 'You' : WHO[p]) + ' exploded. ' + (p === 0 ? 'Bunty is filming.' : 'Respectfully.'); if (p === 0) { S.over = 3.5; return; } } }
        else { S.hand[p].push(k); if (p === 0) S.msg = 'You drew ' + LAB[k] + '.'; }
        this.nextTurn(S);
      },
      playCard(S, p, i) {
        const k = S.hand[p][i]; if (k === 'defuse' || k === 'chai') { if (p === 0) S.msg = k === 'defuse' ? 'Keep the Defuse. You will need it.' : 'Chai Cat does nothing. It is just here for the chai.'; return false; }
        S.hand[p].splice(i, 1); S.top = k;
        if (k === 'skip') { S.msg = WHO[p] + ' played Skip and did not draw.'; this.nextTurn(S); }
        else if (k === 'shuffle') { shuffle(S.deck); S.know = [0, 0, 0]; S.msg = WHO[p] + ' shuffled the deck. Paranoia intensifies.'; }
        else if (k === 'future') { S.know[p] = 1; if (p === 0) { S.peek = 2.6; S.msg = 'The top three cards, just for you.'; } else S.msg = WHO[p] + ' peeked at the future and is smiling. Worrying.'; }
        return true;
      },
      bot(S) {
        const p = S.turn, h = S.hand[p], topBoom = S.deck[S.deck.length - 1] === 'boom';
        if (S.know[p] && topBoom) { const i = h.indexOf('skip') >= 0 ? h.indexOf('skip') : h.indexOf('shuffle'); if (i >= 0) { this.playCard(S, p, i); if (S.turn !== p) return; } }
        else if (!S.know[p] && h.includes('future') && Math.random() < 0.5) { this.playCard(S, p, h.indexOf('future')); S.wait = 0.8; return; }
        else if (Math.random() < 0.15 && h.includes('shuffle')) { this.playCard(S, p, h.indexOf('shuffle')); S.wait = 0.8; return; }
        this.drawCard(S, p);
      },
      update(S, dt) { S.t += dt; if (S.peek > 0) S.peek -= dt; if (S.boom > 0) S.boom -= dt * 1.5; if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.turn !== 0 && S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.bot(S); } },
      click(S, x, y) {
        if (S.turn !== 0 || S.over) return; if (hit([DK], x, y)) return this.drawCard(S, 0);
        for (let i = S.hand[0].length - 1; i >= 0; i--) { const b = handPos(S, i); if (x >= b.x && x <= b.x + b.w && y >= b.y - 8 && y <= b.y + b.h) { this.playCard(S, 0, i); return; } }
      },
      auto(S) { if (S.turn !== 0 || S.over) return; const h = S.hand[0]; if (S.know[0] && S.deck[S.deck.length - 1] === 'boom' && h.includes('skip')) return this.playCard(S, 0, h.indexOf('skip')); if (!S.know[0] && h.includes('future') && Math.random() < 0.4) return this.playCard(S, 0, h.indexOf('future')); this.drawCard(S, 0); },
      actions: [{ label: 'Draw a card', fn(S) { if (S.turn === 0 && !S.over) TOYS.kittens.drawCard(S, 0); } }, { label: 'Play it safe for me', fn(S) { TOYS.kittens.auto(S); } }, { label: 'New game', fn(S) { TOYS.kittens.init(S); } }],
      draw(c, S) {
        bg(c, S.boom > 0 ? 'rgb(' + (60 + S.boom * 180 | 0) + ',40,40)' : '#3a3550');
        for (let k = 0; k < 3; k++) rr(c, DK.x + k * 2, DK.y - k * 2, DK.w, DK.h, 8, '#d6402e', C.ink, 2); txt(c, '😼', DK.x + DK.w / 2 + 4, DK.y + 40, 30); txt(c, S.deck.length + ' left', DK.x + DK.w / 2 + 4, DK.y + 84, 13, '#fff');
        if (S.turn === 0 && !S.over) txt(c, 'tap to draw', DK.x + DK.w / 2, DK.y + DK.h + 16, 12, '#ffd98a');
        if (S.top) cardF(c, 220, 120, 76, 104, S.top, S.t); else rr(c, 220, 120, 76, 104, 8, null, 'rgba(255,255,255,0.3)', 2);
        [1, 2].forEach((p, j) => { const x = 40 + j * 200; txt(c, WHO[p] + (S.alive[p] ? '' : ' 💥'), x + 60, 22, 14, '#fff'); for (let k = 0; k < S.hand[p].length; k++) rr(c, x + k * 12, 38, 30, 42, 4, S.alive[p] ? '#d6402e' : '#555', C.ink, 1.5); });
        if (S.peek > 0) { rr(c, 60, 110, 280, 130, 14, 'rgba(20,10,30,0.92)', '#c79af0', 3); txt(c, 'Top of the deck →', 200, 128, 13, '#fff'); for (let k = 0; k < 3; k++) { const card = S.deck[S.deck.length - 1 - k]; if (card) cardF(c, 82 + k * 88, 140, 66, 92, card, S.t); } }
        S.hand[0].forEach((k, i) => { const b = handPos(S, i); cardF(c, b.x, b.y, b.w, b.h, k, S.t); });
        panel(c, { title: 'Exploding Kittens', rows: WHO.map((n, p) => ({ col: COL[p], label: n + (S.alive[p] ? '' : ' (boom)'), val: S.hand[p].length, active: S.turn === p })), draw: (c, y) => wrap(c, 'A homage with our own cats. Defuse cards save you once.', 496, y + 4, 172, 16, 12, '#6a5a4a'), msg: S.msg });
      }
    };
  }

  // ---------- Coup (two-player homage) ----------
  function coup() {
    const R = { Duke: ['👑', '#8e44ad'], Assassin: ['🗡️', '#2b2b2b'], Captain: ['⚓', '#2f6fd1'], Ambassador: ['📜', '#2f9e5b'], Contessa: ['🌹', '#d6402e'] }, RN = Object.keys(R);
    const ACT = [{ id: 'income', label: 'Income +1' }, { id: 'tax', label: 'Tax +3', role: 'Duke' }, { id: 'steal', label: 'Steal 2', role: 'Captain' }, { id: 'assassinate', label: 'Assassin (3)', role: 'Assassin', cost: 3 }, { id: 'coup', label: 'Coup (7)', cost: 7 }];
    const AB = ACT.map((a, i) => Object.assign({ x: 6 + i * 77, y: 252, w: 72, h: 40, size: 12 }, a)), RB = [{ id: 'challenge', x: 30, y: 252, w: 104, h: 40, label: 'Challenge!' }, { id: 'allow', x: 144, y: 252, w: 104, h: 40, label: 'Allow' }, { id: 'block', x: 258, y: 252, w: 104, h: 40, label: 'Contessa block', size: 12 }];
    function rcard(c, x, y, r, dead, hidden) { rr(c, x, y, 70, 96, 8, hidden ? '#5a3a6a' : dead ? '#8a8072' : '#fff4dc', C.ink, 2); if (hidden && !dead) { txt(c, '?', x + 35, y + 48, 30, '#e8d0f0'); return; } txt(c, R[r][0], x + 35, y + 40, 28); txt(c, r, x + 35, y + 78, 11, dead ? '#ddd' : R[r][1]); if (dead) cross(c, x + 35, y + 48, 26, C.red); }
    return {
      init(S) { S.deck = shuffle([].concat(...RN.map(r => [r, r, r]))); S.p = [{ c: [S.deck.pop(), S.deck.pop()], d: [0, 0], coins: 2 }, { c: [S.deck.pop(), S.deck.pop()], d: [0, 0], coins: 2 }]; S.ph = 'you'; S.pend = null; S.wait = 0; S.over = 0; S.msg = 'Your move. Claim any role you like. Truthfully, ideally.'; },
      has: (S, w, r) => S.p[w].c.some((x, i) => x === r && !S.p[w].d[i]),
      alive: (S, w) => S.p[w].d.filter(v => !v).length,
      lose(S, w) { const P = S.p[w], al = P.d.map((v, i) => v ? -1 : i).filter(i => i >= 0); if (!al.length) return; P.d[pick(al)] = 1; if (!this.alive(S, w)) { S.msg += w === 0 ? ' You are out. Pinky Didi rules the court.' : ' Pinky Didi is out. You rule the court, briefly.'; S.over = 4; S.ph = 'over'; } },
      reveal(S, w, r) { const P = S.p[w], i = P.c.findIndex((x, k) => x === r && !P.d[k]); S.deck.push(P.c[i]); shuffle(S.deck); P.c[i] = S.deck.pop(); },
      resolve(S, w, a) { const me = S.p[w], op = S.p[1 - w]; if (a.id === 'income') me.coins++; else if (a.id === 'tax') me.coins += 3; else if (a.id === 'steal') { const n = Math.min(2, op.coins); op.coins -= n; me.coins += n; } else if (a.id === 'assassinate' || a.id === 'coup') this.lose(S, 1 - w); },
      // challenge a claim of role r by actor w; returns true if the claim stood
      challenge(S, w, r, by) { if (this.has(S, w, r)) { S.msg = (by === 0 ? 'You challenged' : 'Pinky challenged') + ' and lost: ' + (w === 0 ? 'you' : 'she') + ' really had the ' + r + '.'; this.reveal(S, w, r); this.lose(S, by); return true; } S.msg = (by === 0 ? 'Caught! Pinky Didi had no ' : 'Caught! You had no ') + r + '.'; this.lose(S, w); return false; },
      mine(S, a) {
        if (S.ph !== 'you') return; const me = S.p[0]; if (me.coins >= 10 && a.id !== 'coup') { S.msg = 'Ten coins: you must Coup.'; return; } if (a.cost && me.coins < a.cost) { S.msg = 'Not enough coins for that.'; return; }
        if (a.cost) me.coins -= a.cost; let pre = '';
        if (a.role) { const chance = this.has(S, 1, a.role) ? 0.45 : 0.2; if (Math.random() < chance) { const ok = this.challenge(S, 0, a.role, 1); if (S.over) return; if (!ok) return this.endMine(S); pre = S.msg + ' '; } }
        if (a.id === 'assassinate' && Math.random() < (this.has(S, 1, 'Contessa') ? 0.85 : 0.25)) { S.ph = 'resp'; S.pend = { w: 1, a: { id: 'block', role: 'Contessa' } }; S.msg = pre + 'Pinky Didi claims the Contessa and blocks your assassin. Challenge her?'; return; }
        S.msg = pre + 'You took ' + a.label + '.'; this.resolve(S, 0, a); this.endMine(S);
      },
      endMine(S) { if (S.over) return; S.ph = 'op'; S.wait = 1.1; },
      opTurn(S) {
        const op = S.p[1]; let a;
        if (op.coins >= 7) a = ACT[4]; else if (op.coins >= 3 && (this.has(S, 1, 'Assassin') || Math.random() < 0.3) && Math.random() < 0.7) a = ACT[3]; else if (this.has(S, 1, 'Duke') || Math.random() < 0.45) a = ACT[1]; else if (S.p[0].coins >= 2 && (this.has(S, 1, 'Captain') || Math.random() < 0.3)) a = ACT[2]; else a = ACT[0];
        if (a.cost) op.coins -= a.cost;
        if (!a.role) { S.msg = 'Pinky Didi took ' + a.label + '.'; this.resolve(S, 1, a); if (!S.over) { S.msg += ' Your move.'; S.ph = 'you'; } return; }
        S.pend = { w: 1, a: a }; S.ph = 'resp'; S.msg = 'Pinky Didi claims the ' + a.role + ' to ' + a.label + '. Challenge?';
      },
      respond(S, id) {
        if (S.ph !== 'resp') return; const pd = S.pend, a = pd.a; S.pend = null;
        if (a.id === 'block') { if (id === 'challenge') { const ok = this.challenge(S, 1, 'Contessa', 0); if (S.over) return; if (!ok) { this.lose(S, 1); if (S.over) return; S.msg += ' And your assassin strikes.'; } } else S.msg = 'Blocked. Your 3 coins are gone, like your dignity.'; return this.endMine(S); }
        if (id === 'challenge') { const ok = this.challenge(S, 1, a.role, 0); if (S.over) return; if (ok) this.resolve(S, 1, a); }
        else if (id === 'block' && a.id === 'assassinate') { if (Math.random() < 0.3) { const ok = this.challenge(S, 0, 'Contessa', 1); if (S.over) return; if (!ok) { this.lose(S, 0); } } else S.msg = 'You claim the Contessa. Pinky Didi lets it go, suspiciously.'; }
        else { this.resolve(S, 1, a); if (!S.over) S.msg = 'You allowed it. Pinky Didi took ' + a.label + '.'; }
        if (!S.over) { S.ph = 'you'; S.msg += ' Your move.'; }
      },
      update(S, dt) { if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.ph === 'op') { S.wait -= dt; if (S.wait <= 0) this.opTurn(S); } },
      buttons(S) { if (S.ph === 'you') return AB; if (S.ph === 'resp') return S.pend.a.id === 'assassinate' ? RB : RB.slice(0, 2); return []; },
      click(S, x, y) { const b = hit(this.buttons(S), x, y); if (!b) return; if (S.ph === 'you') this.mine(S, b); else this.respond(S, b.id); },
      auto(S) { if (S.ph === 'you') { const me = S.p[0]; const a = me.coins >= 7 ? AB[4] : this.has(S, 0, 'Duke') || Math.random() < 0.3 ? AB[1] : me.coins >= 3 && this.has(S, 0, 'Assassin') ? AB[3] : AB[0]; this.mine(S, a); } else if (S.ph === 'resp') this.respond(S, Math.random() < 0.3 ? 'challenge' : 'allow'); },
      actions: [{ label: 'Play my turn for me', fn(S) { TOYS.coup.auto(S); } }, { label: 'New game', fn(S) { TOYS.coup.init(S); } }],
      draw(c, S) {
        bg(c, '#2c2238'); txt(c, 'Pinky Didi', 120, 22, 15, '#fff'); S.p[1].c.forEach((r, i) => rcard(c, 30 + i * 80, 38, r, S.p[1].d[i], !S.p[1].d[i] && S.ph !== 'over')); for (let k = 0; k < S.p[1].coins; k++) circ(c, 220 + (k % 6) * 22, 64 + Math.floor(k / 6) * 22, 9, C.gold, C.ink, 1.5); txt(c, S.p[1].coins + ' coins', 280, 116, 13, '#f2e2c4');
        txt(c, 'You', 120, 160, 15, '#fff'); for (let k = 0; k < S.p[0].coins; k++) circ(c, 220 + (k % 6) * 22, 180 + Math.floor(k / 6) * 22, 9, C.gold, C.ink, 1.5); txt(c, S.p[0].coins + ' coins', 280, 232, 13, '#f2e2c4');
        S.p[0].c.forEach((r, i) => rcard(c, 30 + i * 80, 300, r, S.p[0].d[i], false));
        this.buttons(S).forEach(b => button(c, b, false, S.ph === 'you' && b.cost && S.p[0].coins < b.cost));
        txt(c, 'your cards (only you see these)', 300, 350, 11, '#bba8c8', 'center', 600);
        panel(c, { title: 'Coup', rows: [{ col: C.red, label: 'You: influence', val: this.alive(S, 0), active: S.ph === 'you' }, { col: '#c2459a', label: 'Pinky: influence', val: this.alive(S, 1), active: S.ph === 'op' }], draw: (c, y) => wrap(c, 'Blocks other than the Contessa are left out of this homage.', 496, y + 4, 172, 16, 12, '#6a5a4a'), msg: S.msg });
      }
    };
  }

  // ---------- Splendor (homage) ----------
  function splendor() {
    const G = ['w', 'u', 'g', 'r', 'k'], GC = { w: '#f4f1ea', u: '#2f6fd1', g: '#2f9e5b', r: '#d6402e', k: '#3a3a40' }, GN = { w: 'diamond', u: 'sapphire', g: 'emerald', r: 'ruby', k: 'onyx' };
    const gen = tier => { const b = pick(G), others = shuffle(G.filter(x => x !== b)), cost = {}, n = tier === 1 ? 1 + ri(3) : 2 + ri(2), tot = tier === 1 ? 3 + ri(2) : 5 + ri(3); for (let i = 0; i < tot; i++) { const k = others[i % n]; cost[k] = (cost[k] || 0) + 1; } return { b: b, p: tier === 1 ? (tot === 4 && n === 1 ? 1 : ri(3) === 0 ? 1 : 0) : 1 + ri(3), cost: cost, tier: tier }; };
    const CP = i => ({ x: 8 + (i % 4) * 96, y: 8 + Math.floor(i / 4) * 106, w: 88, h: 98 }), GP = i => ({ x: 40 + i * 74, y: 248, r: 24 });
    function gem(c, x, y, r, k) { c.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU - Math.PI / 2; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fillStyle = GC[k]; c.fill(); c.lineWidth = 2; c.strokeStyle = C.ink; c.stroke(); c.beginPath(); c.moveTo(x - r * 0.4, y - r * 0.4); c.lineTo(x, y - r * 0.75); c.lineTo(x + r * 0.4, y - r * 0.4); c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1.5; c.stroke(); }
    const pl = () => ({ gems: { w: 0, u: 0, g: 0, r: 0, k: 0 }, bon: { w: 0, u: 0, g: 0, r: 0, k: 0 }, pts: 0 });
    return {
      init(S) { S.bank = { w: 4, u: 4, g: 4, r: 4, k: 4 }; S.mk = [gen(2), gen(2), gen(2), gen(2), gen(1), gen(1), gen(1), gen(1)]; S.p = [pl(), pl()]; S.sel = []; S.turn = 0; S.wait = 0; S.over = 0; S.msg = 'Take 3 different gems (or 2 of one colour), or buy a card you can afford.'; },
      need(P, cd) { let n = 0; for (const k in cd.cost) n += Math.max(0, cd.cost[k] - P.bon[k] - P.gems[k]); return n; },
      buy(S, w, i) { const P = S.p[w], cd = S.mk[i]; if (this.need(P, cd) > 0) return false; for (const k in cd.cost) { const pay = Math.max(0, cd.cost[k] - P.bon[k]); P.gems[k] -= pay; S.bank[k] += pay; } P.bon[cd.b]++; P.pts += cd.p; S.mk[i] = gen(cd.tier); return true; },
      take(S, w, ks) { const P = S.p[w]; ks.forEach(k => { S.bank[k]--; P.gems[k]++; }); let tot = G.reduce((a, k) => a + P.gems[k], 0); while (tot > 10) { const k = G.slice().sort((a, b) => P.gems[b] - P.gems[a])[0]; P.gems[k]--; S.bank[k]++; tot--; } },
      endTurn(S, w) { const P = S.p[w]; if (P.pts >= 8) { S.msg = w === 0 ? 'Eight points! You are the richest merchant in the bazaar.' : 'Dev reached eight points and is drafting a LinkedIn post about it.'; S.over = 4; return; } S.turn = 1 - w; if (S.turn === 1) S.wait = 0.9; },
      bot(S) {
        const P = S.p[1]; let best = -1, bs = -1; S.mk.forEach((cd, i) => { if (this.need(P, cd) === 0) { const sc = cd.p * 10 - Object.values(cd.cost).reduce((a, b) => a + b, 0); if (sc > bs) { bs = sc; best = i; } } });
        if (best >= 0) { const cd = S.mk[best]; this.buy(S, 1, best); S.msg = 'Dev bought a ' + GN[cd.b] + ' card' + (cd.p ? ' worth ' + cd.p : '') + '. "Compounding," he whispers.'; return this.endTurn(S, 1); }
        const tgt = S.mk.slice().sort((a, b) => this.need(P, a) - b.p * 2 - (this.need(P, b) - a.p * 2))[0], want = G.filter(k => S.bank[k] > 0).sort((a, b) => ((tgt.cost[b] || 0) - P.gems[b] - P.bon[b]) - ((tgt.cost[a] || 0) - P.gems[a] - P.bon[a])).slice(0, 3);
        this.take(S, 1, want); S.msg = 'Dev took ' + want.map(k => GN[k]).join(', ') + '.'; this.endTurn(S, 1);
      },
      update(S, dt) { if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.bot(S); } },
      click(S, x, y) {
        if (S.turn !== 0 || S.over) return;
        for (let i = 0; i < 8; i++) { const b = CP(i); if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { if (this.buy(S, 0, i)) { S.sel = []; S.msg = 'Bought! That bonus is a permanent discount.'; this.endTurn(S, 0); } else S.msg = 'You cannot afford that one yet.'; return; } }
        for (let i = 0; i < 5; i++) { const g = GP(i), k = G[i]; if (Math.hypot(x - g.x, y - g.y) < g.r + 6) {
          if (S.sel.includes(k)) { if (S.sel.length === 1 && S.bank[k] >= 4) { this.take(S, 0, [k, k]); S.sel = []; S.msg = 'Took two ' + GN[k] + 's.'; return this.endTurn(S, 0); } S.sel = S.sel.filter(q => q !== k); return; }
          if (S.bank[k] <= 0) { S.msg = 'No ' + GN[k] + 's left.'; return; } S.sel.push(k); if (S.sel.length === 3) { this.take(S, 0, S.sel); S.msg = 'Took ' + S.sel.map(q => GN[q]).join(', ') + '.'; S.sel = []; return this.endTurn(S, 0); }
          S.msg = S.sel.length === 1 ? 'Tap two more colours, or the same one again for two of it.' : 'One more colour.'; return; } }
      },
      auto(S) { if (S.turn !== 0 || S.over) return; const i = S.mk.findIndex(cd => this.need(S.p[0], cd) === 0); if (i >= 0) { this.buy(S, 0, i); S.msg = 'Bought a card.'; return this.endTurn(S, 0); } const ks = shuffle(G.filter(k => S.bank[k] > 0)).slice(0, 3); this.take(S, 0, ks); S.sel = []; S.msg = 'Took some gems.'; this.endTurn(S, 0); },
      actions: [{ label: 'Take what is selected', fn(S) { if (S.turn === 0 && S.sel.length) { TOYS.splendor.take(S, 0, S.sel); S.sel = []; TOYS.splendor.endTurn(S, 0); } } }, { label: 'Play for me', fn(S) { TOYS.splendor.auto(S); } }, { label: 'New game', fn(S) { TOYS.splendor.init(S); } }],
      draw(c, S) {
        bg(c, '#3d2f4f'); const me = S.p[0];
        S.mk.forEach((cd, i) => { const b = CP(i), ok = this.need(me, cd) === 0; rr(c, b.x, b.y, b.w, b.h, 8, cd.tier === 2 ? '#f6e3b0' : '#fff4dc', ok ? C.gold : C.ink, ok ? 4 : 2); gem(c, b.x + b.w - 18, b.y + 18, 11, cd.b); if (cd.p) txt(c, String(cd.p), b.x + 16, b.y + 18, 22, C.ink); let j = 0; for (const k of G) if (cd.cost[k]) { circ(c, b.x + 16 + (j % 3) * 26, b.y + 62 + Math.floor(j / 3) * 26, 10, GC[k], C.ink, 1.5); txt(c, String(cd.cost[k]), b.x + 16 + (j % 3) * 26, b.y + 63 + Math.floor(j / 3) * 26, 12, k === 'w' ? C.ink : '#fff'); j++; } });
        G.forEach((k, i) => { const g = GP(i), on = S.sel.includes(k); if (on) circ(c, g.x, g.y, g.r + 6, null, C.gold, 3); if (!S.bank[k]) { c.save(); c.globalAlpha = 0.25; gem(c, g.x, g.y, g.r, k); c.restore(); } for (let s = 0; s < Math.min(4, S.bank[k]); s++) gem(c, g.x, g.y - s * 3, g.r, k); txt(c, String(S.bank[k]), g.x, g.y + g.r + 12, 13, '#fff'); });
        rr(c, 8, 304, 376, 84, 10, '#2b2140'); txt(c, 'You', 30, 322, 13, '#fff'); G.forEach((k, i) => { const x = 70 + i * 62; gem(c, x, 330, 10, k); txt(c, '×' + me.gems[k], x + 24, 331, 13, '#fff'); rr(c, x - 10, 352, 20, 26, 3, GC[k], C.ink, 1.5); txt(c, '+' + me.bon[k], x + 24, 366, 12, '#f2e2c4'); });
        panel(c, { title: 'Splendor', rows: [{ col: C.red, label: 'You', val: me.pts + ' pts', active: S.turn === 0 }, { col: '#7a4cc2', label: 'Dev', val: S.p[1].pts + ' pts', active: S.turn === 1 }], draw: (c, y) => wrap(c, 'First to 8 points wins this short version.', 496, y + 4, 172, 16, 12, '#6a5a4a'), msg: S.msg });
      }
    };
  }

  // ---------- Ticket to Ride (simplified rail map, our own) ----------
  function ttr() {
    const CT = { Delhi: [160, 54], Jaipur: [92, 100], Lucknow: [236, 92], Kolkata: [356, 176], Ahmedabad: [48, 170], Bhopal: [160, 156], Nagpur: [206, 206], Mumbai: [52, 250], Pune: [96, 292], Hyderabad: [196, 280], Bhubaneswar: [312, 236], Bengaluru: [150, 356], Chennai: [232, 344] };
    const KC = { r: C.red, b: C.blue, g: C.green, y: C.yellow, k: '#3a3a40' }, KS = Object.keys(KC), PTS = [0, 1, 2, 4, 7, 10];
    const RT = [['Delhi', 'Jaipur', 2, 'r'], ['Delhi', 'Lucknow', 2, 'b'], ['Delhi', 'Bhopal', 3, 'k'], ['Jaipur', 'Ahmedabad', 3, 'y'], ['Jaipur', 'Bhopal', 2, 'g'], ['Lucknow', 'Kolkata', 4, 'g'], ['Lucknow', 'Nagpur', 4, 'r'], ['Ahmedabad', 'Mumbai', 2, 'b'], ['Ahmedabad', 'Bhopal', 3, 'r'], ['Bhopal', 'Nagpur', 1, 'y'], ['Mumbai', 'Pune', 1, 'g'], ['Mumbai', 'Nagpur', 4, 'k'], ['Pune', 'Hyderabad', 2, 'k'], ['Nagpur', 'Hyderabad', 2, 'b'], ['Nagpur', 'Bhubaneswar', 3, 'y'], ['Bhubaneswar', 'Kolkata', 2, 'r'], ['Hyderabad', 'Chennai', 3, 'y'], ['Hyderabad', 'Bengaluru', 3, 'r'], ['Bengaluru', 'Chennai', 1, 'b'], ['Pune', 'Bengaluru', 4, 'g'], ['Chennai', 'Bhubaneswar', 4, 'g']];
    const PCOL = ['#7a2bbf', '#e86fb0'], TICK = [['Delhi', 'Chennai', 10], ['Mumbai', 'Kolkata', 11]], MY = 168;
    const dseg = (px, py, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy); };
    const rand = () => pick(KS);
    return {
      init(S) { S.own = RT.map(() => -1); S.hand = [{}, {}]; KS.forEach(k => { S.hand[0][k] = 0; S.hand[1][k] = 0; }); for (let i = 0; i < 4; i++) { S.hand[0][rand()]++; S.hand[1][rand()]++; } S.mk = [rand(), rand(), rand(), rand(), rand()]; S.took = 0; S.turn = 0; S.trains = [16, 16]; S.pts = [0, 0]; S.wait = 0; S.over = 0; S.msg = 'Take two train cards from the market, or claim a route with matching cards.'; },
      linked(S, p, a, b) { const seen = new Set([a]), q = [a]; while (q.length) { const x = q.shift(); if (x === b) return true; RT.forEach((r, i) => { if (S.own[i] !== p) return; const y = r[0] === x ? r[1] : r[1] === x ? r[0] : null; if (y && !seen.has(y)) { seen.add(y); q.push(y); } }); } return false; },
      path(S, p, a, b) { const prev = { [a]: null }, q = [a]; while (q.length) { const x = q.shift(); if (x === b) break; RT.forEach((r, i) => { if (S.own[i] >= 0 && S.own[i] !== p) return; const y = r[0] === x ? r[1] : r[1] === x ? r[0] : null; if (y && !(y in prev)) { prev[y] = [x, i]; q.push(y); } }); } if (!(b in prev)) return []; const out = []; let x = b; while (prev[x]) { out.push(prev[x][1]); x = prev[x][0]; } return out; },
      claim(S, p, i) { const r = RT[i]; if (S.own[i] >= 0 || S.hand[p][r[3]] < r[2] || S.trains[p] < r[2]) return false; S.hand[p][r[3]] -= r[2]; S.trains[p] -= r[2]; S.own[i] = p; S.pts[p] += PTS[r[2]]; return true; },
      endTurn(S, p) {
        S.took = 0; if (S.trains.some(t => t < 3) || S.own.every(o => o >= 0)) { const b = TICK.map((t, q) => this.linked(S, q, t[0], t[1]) ? t[2] : -t[2]); S.pts[0] += b[0]; S.pts[1] += b[1]; S.msg = 'Last train! Tickets: you ' + (b[0] > 0 ? '+' : '') + b[0] + ', Pinky ' + (b[1] > 0 ? '+' : '') + b[1] + '. ' + (S.pts[0] > S.pts[1] ? 'You win the railway.' : S.pts[0] < S.pts[1] ? 'Pinky Didi wins and blocks the exit.' : 'A tie. Both of you blame the timetable.'); S.over = 5; return; }
        S.turn = 1 - p; if (S.turn === 1) S.wait = 1;
      },
      bot(S) {
        const want = this.path(S, 1, TICK[1][0], TICK[1][1]).filter(i => S.own[i] < 0); let i = want.find(j => S.hand[1][RT[j][3]] >= RT[j][2]);
        if (i == null && Math.random() < 0.5) i = RT.map((r, j) => j).find(j => S.own[j] < 0 && RT[j][2] >= 2 && S.hand[1][RT[j][3]] >= RT[j][2]);
        if (i != null && this.claim(S, 1, i)) { S.msg = 'Pinky Didi claimed ' + RT[i][0] + '–' + RT[i][1] + '.'; return this.endTurn(S, 1); }
        const cols = want.map(j => RT[j][3]); for (let k = 0; k < 2; k++) { let m = S.mk.findIndex(x => cols.includes(x)); if (m < 0) m = ri(5); S.hand[1][S.mk[m]]++; S.mk[m] = rand(); }
        S.msg = 'Pinky Didi took two cards and is plotting something.'; this.endTurn(S, 1);
      },
      update(S, dt) { S.t = (S.t || 0) + dt; if (S.over) { S.over -= dt; if (S.over <= 0) this.init(S); return; } if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.bot(S); } },
      takeCard(S, m) { S.hand[0][S.mk[m]]++; S.mk[m] = rand(); S.took++; if (S.took >= 2) { S.msg = 'Two cards taken.'; this.endTurn(S, 0); } else S.msg = 'One more card.'; },
      click(S, x, y) {
        if (S.turn !== 0 || S.over) return;
        if (x >= 404 && y >= MY && y <= MY + 46) { const m = Math.floor((x - 410) / 35); if (m >= 0 && m < 5) this.takeCard(S, m); return; }
        let best = -1, bd = 12; RT.forEach((r, i) => { const d = dseg(x, y, CT[r[0]], CT[r[1]]); if (d < bd) { bd = d; best = i; } }); if (best < 0) return;
        if (S.took) { S.msg = 'You already took a card. Take one more first.'; return; } const r = RT[best];
        if (S.own[best] >= 0) { S.msg = 'That route is taken.'; return; } if (!this.claim(S, 0, best)) { S.msg = r[0] + '–' + r[1] + ' needs ' + r[2] + ' ' + ({ r: 'red', b: 'blue', g: 'green', y: 'yellow', k: 'black' })[r[3]] + ' cards.'; return; }
        S.msg = 'You claimed ' + r[0] + '–' + r[1] + ' for ' + PTS[r[2]] + ' points.' + (this.linked(S, 0, 'Delhi', 'Chennai') ? ' Delhi and Chennai are connected!' : ''); this.endTurn(S, 0);
      },
      auto(S) { if (S.turn !== 0 || S.over) return; const want = this.path(S, 0, 'Delhi', 'Chennai').filter(i => S.own[i] < 0), i = want.find(j => S.hand[0][RT[j][3]] >= RT[j][2]); if (i != null && !S.took) { this.claim(S, 0, i); S.msg = 'Claimed ' + RT[i][0] + '–' + RT[i][1] + '.'; return this.endTurn(S, 0); } const cols = want.map(j => RT[j][3]); let m = S.mk.findIndex(x => cols.includes(x)); this.takeCard(S, m < 0 ? ri(5) : m); },
      actions: [{ label: 'Blind draw from the deck', fn(S) { if (S.turn === 0 && !S.over) { S.hand[0][rand()]++; S.took++; if (S.took >= 2) TOYS.ttr.endTurn(S, 0); else S.msg = 'One more card.'; } } }, { label: 'Play for me', fn(S) { TOYS.ttr.auto(S); } }, { label: 'New game', fn(S) { TOYS.ttr.init(S); } }],
      draw(c, S) {
        bg(c, '#efe2c2'); c.save(); c.globalAlpha = 0.25; for (let i = 0; i < 9; i++) line(c, 0, i * 48, 392, i * 48 + 20, 1, '#b89a6a'); c.restore();
        RT.forEach((r, i) => { const a = CT[r[0]], b = CT[r[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ang = Math.atan2(dy, dx), own = S.own[i];
          if (own >= 0) line(c, a[0], a[1], b[0], b[1], 13, PCOL[own]);
          for (let k = 0; k < r[2]; k++) { const t = (k + 0.5) / r[2], cx = a[0] + dx * t, cy = a[1] + dy * t, w = Math.min(26, (L - 30) / r[2] - 3); c.save(); c.translate(cx, cy); c.rotate(ang); rr(c, -w / 2, -5, w, 10, 2, KC[r[3]], C.ink, 1.2); c.restore(); } });
        for (const n in CT) { const p = CT[n], hot = (n === 'Delhi' || n === 'Chennai'); circ(c, p[0], p[1], 8, hot ? C.gold : '#fff', C.ink, 2); txt(c, n, p[0], p[1] - 14, 11, C.ink); }
        panel(c, { title: 'Ticket to Ride', rows: [{ col: PCOL[0], label: 'You · ' + S.trains[0] + ' trains', val: S.pts[0], active: S.turn === 0 }, { col: PCOL[1], label: 'Pinky · ' + S.trains[1], val: S.pts[1], active: S.turn === 1 }],
          draw: (c, y) => { txt(c, 'Market: tap to take', 496, MY - 14, 12, '#6a5a4a'); S.mk.forEach((k, m) => rr(c, 410 + m * 35, MY, 30, 42, 4, KC[k], C.ink, 1.5)); txt(c, 'Your hand', 496, MY + 60, 12, '#6a5a4a'); KS.forEach((k, j) => { rr(c, 410 + j * 35, MY + 72, 30, 30, 4, KC[k], C.ink, 1.5); txt(c, String(S.hand[0][k]), 425 + j * 35, MY + 88, 14, k === 'y' ? C.ink : '#fff'); }); return MY + 106; }, msg: S.msg });
        rr(c, 8, 8, 128, 22, 6, '#fff4dc', C.ink, 1.5); txt(c, '🎫 Delhi → Chennai', 72, 19, 12, C.ink);
      }
    };
  }

  Object.assign(TOYS, { nhie: nhie(), chaigaram: chaigaram(), shasn: shasn(), sequence: sequence(), dixit: dixit(), secrethitler: secrethitler(), kittens: kittens(), coup: coup(), splendor: splendor(), ttr: ttr() });
})();
