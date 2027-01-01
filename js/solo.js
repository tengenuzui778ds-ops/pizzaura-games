/* Pizzaura Games - giochi da solo */
const put = Art.put, FONT = '"Shrikhand", serif';
const cartello = (c, w, h, t, a = 1, y = .42, gr = 40) => { c.save(); c.globalAlpha = clamp(a, 0, 1); c.font = `400 ${gr}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = gr * .3; c.strokeStyle = '#7c1013'; c.strokeText(t, w / 2, h * y + gr * .06); c.lineWidth = gr * .22; c.strokeStyle = '#d9281c'; c.strokeText(t, w / 2, h * y); c.fillStyle = '#fff8ea'; c.fillText(t, w / 2, h * y); c.restore(); };
function fiamma(c, x, y, s, t, i) {
  const k = 1 + Math.sin(t * 9 + i * 2.1) * .16, d = Math.sin(t * 6 + i) * s * .12;
  [['#ff4a10', 1], ['#ff8c1a', .74], ['#ffc23a', .5], ['#fff0b0', .26]].forEach(([col, q]) => { c.beginPath(); c.moveTo(x - s * .38 * q, y); c.bezierCurveTo(x - s * .56 * q, y - s * .42 * q * k, x - s * .1 * q + d * .5, y - s * .6 * q * k, x + d * q, y - s * 1.2 * q * k); c.bezierCurveTo(x + s * .12 * q + d * .5, y - s * .7 * q * k, x + s * .56 * q, y - s * .42 * q * k, x + s * .38 * q, y); c.closePath(); c.fillStyle = col; c.fill(); });
}
const punti1 = (n, s, p) => T(n === 1 ? s : p, { n });

/* ========== Affetta! ========== */
GIOCHI.affetta = {
  modo: 'solo', arcade: 1, larga: 1, nome: 'Affetta!', breve: 'Un taglio netto, niente peperoncini', bg: '#a4632f', fg: '#fff8ea',
  come: 'Passa il dito sugli ingredienti per tagliarli al volo. Tre o più con un solo taglio valgono di più. I peperoncini infuocati scoppiano.',
  avvia(campo, api) {
    const fx = Effetti(), SUCCO = { pomodoro: '#ff3b25', bocconcino: '#fffdf6', peperonata: '#ffc72f', olivona: '#9cb846', fungo: '#f3dcb8', cipolla: '#c25a98', ananas: '#ffd94a', zucchina: '#b9dc74', melanzana: '#7a3fa0', 'pizza:diavola': '#ffc53d' }, K = Object.keys(SUCCO).slice(0, 9);
    let W, H, V = [], M = [], S = [], scia = [], punti = 0, vite = 3, t = 0, pr = .8, ond = 0, presa = null, nT = 0, tT = 0, lampo = 0, tagli = [];
    const segna = () => api.segna(api.vite(vite) + ` ${punti}`); segna();
    const perdi = () => { vite--; segna(); if (vite <= 0) api.fine({ punti, aura: punti * .3 + 4, etichetta: T('Punti a colpi di rotella.') }); };
    function lancia() { const n = 1 + rnd(Math.min(4, 2 + Math.floor(ond / 4))); for (let i = 0; i < n; i++) { const pz = Math.random() < .06, bo = !pz && ond > 2 && Math.random() < Math.min(.24, .08 + ond * .006), x = W * (.15 + Math.random() * .7); V.push({ k: pz ? 'pizza:diavola' : bo ? 'bomba' : pick(K), bo, pz, x, y: H + 60 + i * 34, vx: (W / 2 - x) * (.25 + Math.random() * .5), vy: -Math.sqrt(2 * 880 * H * (.62 + Math.random() * .24)), r: 0, vr: (Math.random() - .5) * 5, s: pz ? 130 : bo ? 92 : 92 }); } ond++; }
    function taglia(x0, y0, x1, y1) {
      const L = Math.hypot(x1 - x0, y1 - y0); if (L < 3) return; const a = Math.atan2(y1 - y0, x1 - x0);
      for (let i = V.length; i--;) {
        const o = V[i], u = clamp(((o.x - x0) * (x1 - x0) + (o.y - y0) * (y1 - y0)) / (L * L), 0, 1); if (Math.hypot(x0 + (x1 - x0) * u - o.x, y0 + (y1 - y0) * u - o.y) > o.s * .42) continue; V.splice(i, 1);
        if (o.bo) { Suono('bum'); vibra([60, 40, 120]); lampo = 1; G.scossa = 1; fx.schizzo(o.x, o.y, '#ff7a1a', 34, 520); fx.schizzo(o.x, o.y, '#ffd45c', 20, 380); fx.scritta(o.x, o.y, T('Scotta!'), '#d9281c', 36); perdi(); continue; }
        [1, -1].forEach(d => M.push({ k: o.k, x: o.x, y: o.y, vx: o.vx * .5 + Math.sin(a) * d * 110, vy: Math.min(o.vy * .4, 40) - 60 - Math.cos(a) * d * 70, r: o.r, vr: d * 2.6, a: a - o.r, d, s: o.s })); tagli.push({ x: o.x, y: o.y, a, s: o.s, t: 1 });
        S.push({ x: o.x, y: o.y, col: SUCCO[o.k], s: 22 + Math.random() * 30, t: 1, q: rnd(999) }); fx.schizzo(o.x, o.y, SUCCO[o.k], 18, 360); Suono('splat'); vibra(12); const p = o.pz ? 5 : 1; punti += p; if (o.pz) { fx.scritta(o.x, o.y - 30, '+5', '#d9281c', 40); fx.pezzi(o.x, o.y, 'salame', 6, 30); } nT++; tT = .32; segna();
      }
    }
    const G = {
      misura(w, h) { W = w; H = h; }, giu(x, y, id) { presa = id; scia = [[x, y, t]]; }, su(x, y, id) { if (id === presa) presa = null; },
      muovi(x, y, id) { if (id !== presa) return; const l = scia[scia.length - 1]; if (l) { if (Math.hypot(x - l[0], y - l[1]) > 60 && Math.random() < .5) Suono('swish'); taglia(l[0], l[1], x, y); } scia.push([x, y, t]); },
      passo(dt) {
        t += dt; fx.passo(dt); lampo = Math.max(0, lampo - dt * 3); tagli = tagli.filter(q => (q.t -= dt * 5) > 0); if ((pr -= dt) <= 0) { lancia(); pr = Math.max(.75, 1.75 - ond * .025); }
        if (tT > 0 && (tT -= dt) <= 0) { if (nT >= 3) { punti += nT; fx.scritta(W / 2, H * .4, T('{n} insieme! +{n}', { n: nT }), '#2f8f3e', 38); Suono('giusto'); segna(); } nT = 0; }
        for (let i = V.length; i--;) { const o = V[i]; o.vy += 880 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.r += o.vr * dt; if (o.y > H + 80 && o.vy > 0) { V.splice(i, 1); if (!o.bo && !o.pz && vite > 0) { fx.scritta(clamp(o.x, 50, W - 50), H - 40, T('Scappato'), '#7c1013', 22); Suono('no'); perdi(); } } }
        for (let i = M.length; i--;) { const o = M[i]; o.vy += 1000 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.r += o.vr * dt; if (o.y > H + 100) M.splice(i, 1); } for (let i = S.length; i--;) if ((S[i].t -= dt * .3) <= 0) S.splice(i, 1); scia = scia.filter(p => t - p[2] < .14);
      },
      disegna(c, w, h) {
        if (!Art.riempi(c, 'legno', -8, -8, w + 16, h + 16)) { c.fillStyle = '#a4632f'; c.fillRect(0, 0, w, h); } c.fillStyle = Art.rad(c, w / 2, h * .45, h * .8, 'rgba(255,220,160,.12)', [.5, 'rgba(60,20,0,.12)'], [1, 'rgba(50,14,0,.6)']); c.fillRect(-8, -8, w + 16, h + 16);
        S.forEach(s => { c.globalAlpha = Math.min(.62, s.t); c.fillStyle = s.col; const R = rng(s.q); Art.blob(c, s.x, s.y, s.s, .5, 10, R); c.fill(); for (let i = 0; i < 6; i++) { const a = R() * TAU, d = s.s * (1.1 + R() * .9); Art.disc(c, s.x + Math.cos(a) * d, s.y + Math.sin(a) * d, 2 + R() * 6, s.col); } }); c.globalAlpha = 1;
        V.forEach(o => { Art.oval(c, o.x + 10, o.y + 16, o.s * .4, o.s * .36, 0, 'rgba(40,10,0,.22)'); if (o.bo) { c.globalAlpha = .4 + Math.sin(t * 14) * .14; Art.disc(c, o.x, o.y, o.s * .66, Art.rad(c, o.x, o.y, o.s * .66, '#ffb02a', 'rgba(255,90,20,0)')); c.globalAlpha = 1; } put(c, o.k, o.x, o.y, o.s, o.r); });
        M.forEach(o => meta(c, o.k, o.x, o.y, o.s, o.r, o.a, o.d)); tagli.forEach(q => { c.save(); c.translate(q.x, q.y); c.rotate(q.a); c.globalAlpha = q.t; const L = q.s * (1.5 - q.t * .5); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-L, 0); c.quadraticCurveTo(0, -7 * q.t, L, 0); c.quadraticCurveTo(0, 7 * q.t, -L, 0); c.fill(); c.restore(); }); fx.disegna(c);
        if (scia.length > 1) { c.lineCap = c.lineJoin = 'round';[['rgba(255,196,61,.55)', 20], ['#ffe9a0', 12], ['#fff', 6]].forEach(([col, W0]) => { c.strokeStyle = col; for (let i = 1; i < scia.length; i++) { c.lineWidth = W0 * i / scia.length; c.beginPath(); c.moveTo(scia[i - 1][0], scia[i - 1][1]); c.lineTo(scia[i][0], scia[i][1]); c.stroke(); } }); }
        if (lampo) { c.fillStyle = `rgba(255,120,30,${lampo * .55})`; c.fillRect(-20, -20, w + 40, h + 40); }
      }
    }; return arcade(campo, api, G);
  }
};
function meta(c, k, x, y, s, r, a, d) { c.save(); c.translate(x, y); c.rotate(r + a); c.beginPath(); c.rect(-s, d > 0 ? -s : 0, s * 2, s); c.clip(); c.rotate(-a); put(c, k, 0, 0, s); c.rotate(a); c.fillStyle = 'rgba(255,250,235,.8)'; c.beginPath(); c.ellipse(0, 0, s * .4, 4, 0, 0, TAU); c.fill(); c.restore(); }

/* ========== Torre di cartoni ========== */
const TINTE = [['#fff3d6', '#f8e6bf', '#d6b071'], ['#ff8a6b', '#ef4a32', '#a81a12'], ['#ffe07a', '#ffc53d', '#d1880c'], ['#a5d97a', '#5fb044', '#2a6f28'], ['#ffd2a0', '#f0a552', '#ab5e22']];
GIOCHI.torre = {
  modo: 'solo', arcade: 1, nome: 'Torre di cartoni', breve: 'Impila fino allo spazio', bg: '#ff8a3d', fg: '#35100c',
  come: 'Tocca lo schermo per lasciare cadere il cartone. Quello che sporge viene tagliato via. Se sei preciso, il cartone resta intero.',
  avvia(campo, api) {
    const fx = Effetti(), BH = 34; let W, H, P, m, cam = 0, perf = 0, caduti = [], t = 0, fine = false, trema = 0, onde = []; api.segna('0');
    const nuovo = () => { const s = P[P.length - 1]; m = { w: s.w, x: P.length % 2 ? -s.w : W, d: P.length % 2 ? 1 : -1 }; }, vel = () => Math.min(W * 1.35, W * (.52 + P.length * .017));
    const G = {
      misura(w, h) { W = w; H = h; if (!P) { P = [{ x: w * .21, w: w * .58, q: 0 }]; nuovo(); } }, tasto(k) { if (k === ' ') { G.giu(); return true; } },
      giu() {
        if (fine || !m) return; const s = P[P.length - 1], dx = m.x - s.x, ov = m.w - Math.abs(dx), y = H - 70 - P.length * BH + cam;
        if (ov <= 4) { fine = true; caduti.push({ x: m.x, y, w: m.w, vy: 0, vx: m.d * 60, r: 0, vr: m.d * 1.5, q: P.length % 5 }); m = null; Suono('no'); vibra(200); const n = P.length - 1; setTimeout(() => api.fine({ punti: n, aura: n * 1.6 + 3, etichetta: punti1(n, 'Un cartone impilato.', 'Cartoni impilati.') }), 700); return; }
        if (Math.abs(dx) < 6) { perf++; Suono('giusto'); vibra(20); let nw = m.w; if (perf >= 3) nw = Math.min(W * .58, m.w + 14); P.push({ x: s.x - (nw - m.w) / 2, w: nw, q: P.length % 5, l: 1 }); onde.push({ x: s.x + s.w / 2, i: P.length - 1, w: nw, t: 1 }); fx.scritta(s.x + s.w / 2, y - 18, perf > 1 ? T('Perfetto x{n}', { n: perf }) : T('Perfetto'), '#2f8f3e', 30); fx.schizzo(s.x, y + 20, '#fff3c0', 10, 200); fx.schizzo(s.x + s.w, y + 20, '#fff3c0', 10, 200); }
        else { perf = 0; Suono('tonfo'); vibra(12); P.push({ x: Math.max(m.x, s.x), w: ov, q: P.length % 5 }); caduti.push({ x: dx > 0 ? s.x + s.w : m.x, y, w: Math.abs(dx), vy: 0, vx: dx > 0 ? 70 : -70, r: 0, vr: dx > 0 ? 2 : -2, q: (P.length - 1) % 5 }); }
        trema = 1; api.segna(String(P.length - 1)); nuovo();
      },
      passo(dt) { t += dt; fx.passo(dt); trema = Math.max(0, trema - dt * 6); onde = onde.filter(o => (o.t -= dt * 1.8) > 0); if (m) { m.x += m.d * vel() * dt; if (m.x > W - m.w * .35) m.d = -1; if (m.x < -m.w * .65) m.d = 1; } cam = lerp(cam, Math.max(0, P.length * BH - H * .48), 1 - Math.pow(.01, dt)); caduti = caduti.filter(p => { p.vy += 1300 * dt; p.y += p.vy * dt; p.x += p.vx * dt; p.r += p.vr * dt; return p.y < H + 80; }); P.forEach(b => { if (b.l) b.l = Math.max(0, b.l - dt * 2.4); }); },
      disegna(c, w, h) {
        const a = clamp(cam / 1500, 0, 1), mix = (p, q) => { const n = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = n(p), B = n(q); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], a))).join()})`; };
        c.fillStyle = Art.lin(c, 0, 0, 0, h, mix('#ffc55c', '#120a2e'), mix('#ff9444', '#4a1a55'), mix('#ff6b3a', '#c23a3a')); c.fillRect(0, 0, w, h);
        if (a > .25) { const R = rng(5); for (let i = 0; i < 70; i++) { const x = R() * w, y = (R() * h * 1.5 + cam * .12) % h, s = 1 + R() * 2; c.globalAlpha = (a - .25) * 1.3 * (.6 + .4 * Math.sin(t * 2 + i)); Art.disc(c, x, y, s * .7, '#fff8dc'); } c.globalAlpha = 1; }
        const strato = (n, su, al) => { const i = Art.img(n); if (!Art.pronta(i) || al <= 0) return; const H2 = h * 1.32, W2 = Math.max(w * 1.04, H2 * i.naturalWidth / i.naturalHeight), h2 = W2 * i.naturalHeight / i.naturalWidth; c.save(); c.globalAlpha = Math.min(1, al); c.drawImage(i, (w - W2) / 2, h - h2 + su, W2, h2); c.restore(); };
        strato('tema:piazza', Math.min(h * .32, cam * .22), 1); strato('tema:notte', Math.min(h * .32, Math.max(0, cam - 700) * .16), (cam - 500) / 500); strato('tema:spazio', Math.min(h * .32, Math.max(0, cam - 1900) * .12), (cam - 1700) / 600); Art.cascata(c, w, h, t, { n: .8 });
        const Y = i => h - 70 - i * BH + cam + (i === P.length - 1 ? trema * 4 : 0); c.fillStyle = '#7c1013'; c.fillRect(0, h - 36 + cam, w, h); quadri(c, 0, h - 36 + cam, w, 26, 13, '#d9281c', '#fff8ea');
        P.forEach((b, i) => { const y = Y(i); if (y > h + 50) return; Art.box(c, b.x, y, b.w, BH + 5, 1, TINTE[b.q]); if (b.l) { c.fillStyle = `rgba(255,255,255,${b.l * .75})`; c.fillRect(b.x, y, b.w, BH + 5); } });
        onde.forEach(o => { const k = 1 - o.t, y = Y(o.i) + BH / 2; c.globalAlpha = o.t; c.strokeStyle = '#fff3c0'; c.lineWidth = 5 * o.t + 1; Art.rr(c, o.x - o.w / 2 - k * 34, y - BH / 2 - k * 16, o.w + k * 68, BH + k * 32, 10); c.stroke(); c.globalAlpha = 1; });
        if (m) { const y = Y(P.length); c.fillStyle = 'rgba(53,16,12,.14)'; c.fillRect(m.x, y + BH, m.w, 4); Art.box(c, m.x, y - 10 + Math.sin(t * 7) * 2, m.w, BH + 5, 1, TINTE[P.length % 5]); }
        caduti.forEach(p => { c.save(); c.translate(p.x + p.w / 2, p.y + BH / 2); c.rotate(p.r); Art.box(c, -p.w / 2, -BH / 2, p.w, BH + 5, 1, TINTE[p.q]); c.restore(); }); fx.disegna(c);
      }
    }; return arcade(campo, api, G);
  }
};

/* ========== Pizza volante ========== */
/* mattarello tornito: impugnatura laccata, anello d'ottone, corpo di faggio che si allunga quanto serve; un velo di farina sulla punta */
function mattarello(c, x, y, w, h, su, seme = 0) {
  const t = Art.img('mtesta'), b = Art.img('mcorpo'); if (!Art.pronta(t) || !Art.pronta(b)) return; const k = w / t.naturalWidth, th = t.naturalHeight * k, bh = b.naturalHeight * k; c.save(); if (su) c.translate(x, y); else { c.translate(x, y + h); c.scale(1, -1); }
  c.save(); c.beginPath(); c.rect(-4, th * .68, w + 8, Math.max(0, h - th * .68)); c.clip(); for (let i = 0, Y = th * .68; Y < h; i++, Y += bh - 1) { if (i % 2 === (seme & 1)) c.drawImage(b, 0, Y, w, bh); else { c.save(); c.translate(0, Y + bh); c.scale(1, -1); c.drawImage(b, 0, 0, w, bh); c.restore(); } } c.restore(); c.drawImage(t, 0, 0, w, th);
  const f = c.createLinearGradient(0, th * .6, 0, th * 1.9); f.addColorStop(0, 'rgba(255,250,236,.5)'); f.addColorStop(1, 'rgba(255,250,236,0)'); c.fillStyle = f; c.beginPath(); c.moveTo(w * .03, th * .6); c.lineTo(w * .97, th * .6); c.lineTo(w * .97, th * 1.25); for (let i = 6; i >= 0; i--) c.quadraticCurveTo(w * (.03 + .94 * (i + .5) / 7), th * (1.28 + .5 * Math.abs(Math.sin(i * 2.7 + seme))), w * (.03 + .94 * i / 7), th * (1.16 + .2 * Math.abs(Math.sin(i * 1.9 + seme)))); c.fill(); c.restore();
}
GIOCHI.volante = {
  modo: 'solo', arcade: 1, nome: 'Pizza volante', breve: 'Tocca e schiva i mattarelli', bg: '#58b6e8', fg: '#35100c',
  come: 'Ogni tocco è un battito di basilico. Passa tra i mattarelli e raccogli i pomodorini.',
  avvia(campo, api) {
    Art.carica(['mtesta', 'mcorpo', 'nube', 'nube1', 'nube2', 'nube3']); const fx = Effetti(); let W, H, y, v = 0, P = [], punti = 0, sup = 0, t = 0, via = false, morto = false, ala = 0, sc = 0, r = 0, scia = []; const X = () => W * .28; api.segna('0');
    const muori = () => { if (morto) return; morto = true; G.scossa = 1; Suono('splat'); vibra(200); fx.schizzo(X(), y, '#ffc53d', 30, 420); fx.pezzi(X(), y, 'salame', 5, 30); fx.pezzi(X(), y, 'basilico', 4, 30); setTimeout(() => api.fine({ punti, aura: punti * 1.7 + 3, etichetta: T('Punti tra mattarelli e pomodorini.') }), 700); };
    const G = {
      misura(w, h) { W = w; H = h; if (y == null) y = h * .42; }, giu() { if (morto) return; via = true; v = -405; ala = 1; Suono('ala'); }, tasto(k) { if (k === ' ' || k === 'ArrowUp') { G.giu(); return true; } },
      passo(dt) {
        t += dt; fx.passo(dt); ala = Math.max(0, ala - dt * 4); if (!via) { y = H * .42 + Math.sin(t * 3) * 9; sc += 120 * dt; return; } v += 1320 * dt; y += v * dt; r = lerp(r, clamp(v / 700, -.5, 1.1), .16); if (morto) { r += dt * 7; return; }
        const vx = Math.min(235, 150 + sup * 2.2); sc += vx * dt; scia.push([X(), y, 1]); scia.forEach(s => { s[0] -= vx * dt; s[2] -= dt * 2.6; }); scia = scia.filter(s => s[2] > 0); const l = P[P.length - 1];
        if (!l || l.x < W - Math.max(205, W * .54)) { const g = Math.max(138, 196 - sup * 1.5), lo = 60 + g / 2, hi = H - 90 - g / 2, cy = l ? clamp(l.cy + (Math.random() - .5) * 400, lo, hi) : lerp(lo, hi, .3 + Math.random() * .4); P.push({ x: W + 30, cy, g, s: rnd(99), p: Math.random() < .55 ? { y: cy + (Math.random() - .5) * g * .4 } : null }); }
        for (const o of P) { o.x -= vx * dt; const px = X(); if (px + 19 > o.x && px - 19 < o.x + 58 && (y - 21 < o.cy - o.g / 2 || y + 21 > o.cy + o.g / 2)) muori(); if (!o.ok && o.x + 58 < px) { o.ok = 1; punti++; sup++; api.segna(String(punti)); Suono('tap'); } if (o.p && Math.hypot(o.x + 29 - px, o.p.y - y) < 42) { fx.schizzo(o.x + 29, o.p.y, '#ff5a3c', 12, 200); o.p = null; punti += 2; api.segna(String(punti)); Suono('prendi'); fx.scritta(px, y - 40, '+2', '#d9281c', 28); } } P = P.filter(o => o.x > -80); if (y > H - 46 || y < -60) muori();
      },
      disegna(c, w, h) {
        c.fillStyle = Art.lin(c, 0, 0, 0, h, '#2f98d8', '#8ed6f2', '#ffeab0'); c.fillRect(-10, -10, w + 20, h + 20); Art.disc(c, w * .82, h * .15, w * .5, Art.rad(c, w * .82, h * .15, w * .5, 'rgba(255,248,200,.75)', 'rgba(255,248,200,0)')); put(c, 'pizza:margherita', w * .82, h * .15, 96, t * .12);
        { const i = Art.img('tema:golfo'); if (Art.pronta(i)) { const H2 = h * 1.04, W2 = H2 * i.naturalWidth / i.naturalHeight, o = (sc * .16) % (W2 * 2); for (let k = -1; k * W2 - o < w; k++) { const x = k * W2 - o; if (x + W2 < 0) continue; c.save(); c.translate(x + W2 / 2, 0); if (((k % 2) + 2) % 2) c.scale(-1, 1); c.drawImage(i, -W2 / 2 - .5, h - H2, W2 + 1, H2); c.restore(); } } }
        /* nuvole su tre distanze: le lontane piccole, pallide e lente, le vicine grandi e più svelte */
        for (const [i, cw, v, yy, al] of [[0, 92, .05, .2, .6], [1, 78, .06, .07, .55], [2, 104, .07, .33, .6], [3, 176, .13, .03, .85], [4, 158, .15, .24, .82], [5, 268, .27, .1, .96]]) { const tot = w + cw + 90, x = tot - ((sc * v + t * (3 + v * 20) + i * tot * .382) % tot) - cw; Art.nuvola(c, x, h * yy + Math.sin(t * .5 + i) * 3, cw, al, i); }
        for (let i = 0; i < 4; i++) { const tot = w + 320, x = tot - ((sc * .3 + i * tot / 4) % tot) - 160; put(c, 'pizza:' + ['diavola', 'formaggi', 'ortolana', 'margherita'][i], x, h + 60, 330, 0, 1, 1, .72); }
        P.forEach(o => { mattarello(c, o.x, -10, 58, o.cy - o.g / 2 + 10, false, o.s); mattarello(c, o.x, o.cy + o.g / 2, 58, h - o.cy - o.g / 2 + 20, true, o.s + 1); if (o.p) { Art.disc(c, o.x + 29, o.p.y, 28, Art.rad(c, o.x + 29, o.p.y, 28, 'rgba(255,240,170,.8)', 'rgba(255,240,170,0)')); Art.giro(c, 'pomodorino', o.x + 29, o.p.y, 42, t * .5); } }); quadri(c, -10, h - 26, w + 20, 36, 13, '#d9281c', '#fff8ea', sc);
        scia.forEach(s => { c.globalAlpha = s[2] * .35; Art.disc(c, s[0] - 18, s[1], 13 * s[2], '#fff6d0'); }); c.globalAlpha = 1; const x = X(), f = Math.sin(t * 16) * .25 + ala * .9; c.save(); c.translate(x, y); c.rotate(r); put(c, 'basilico', -27, -4 - ala * 8, 46, -1.1 + f); put(c, morto ? 'fetta-ko' : ala > .5 ? 'fetta-wow' : 'fetta-ciao', 0, 0, 78, -.15); put(c, 'basilico', -19, 5 - ala * 10, 42, -.9 + f); c.restore(); fx.disegna(c); if (!via) cartello(c, w, h, T('Tocca per volare'), 1, .24, 32);
      }
    }; return arcade(campo, api, G);
  }
};

/* ========== Snake filante ========== */
GIOCHI.snake = {
  modo: 'solo', arcade: 1, nome: 'Snake filante', breve: 'Una mozzarella che non finisce mai', bg: '#2f8f3e', fg: '#fff8ea',
  come: 'Scorri col dito per cambiare direzione. Ogni ingrediente allunga la mozzarella: non andare contro i bordi o contro te stesso.',
  avvia(campo, api) {
    const fx = Effetti(); let W, H, q, N, M, ox, oy, S, P, d = [1, 0], coda = [], cibo, oro = null, punti = 0, pas = 0, morto = false, x0, y0, t = 0, boc = 0; api.segna('0');
    const vel = () => Math.max(.088, .185 - S.length * .0021), libera = () => { let p; do p = [rnd(N), rnd(M)]; while (S.some(s => s[0] === p[0] && s[1] === p[1]) || (cibo && cibo.x === p[0] && cibo.y === p[1])); return p; };
    const metti = () => { const p = libera(); cibo = { x: p[0], y: p[1], k: pick(Art.GIRI), n: 0 }; }, gira = (x, y) => { const u = coda[coda.length - 1] || d; if (coda.length < 2 && (u[0] !== -x || u[1] !== -y) && (u[0] !== x || u[1] !== y)) coda.push([x, y]); };
    const G = {
      misura(w, h) { W = w; H = h; if (!S) { N = 10; q = Math.min((w - 20) / N, 46); M = Math.max(10, Math.floor((h - 24) / q)); const m = M >> 1; S = [[4, m], [3, m], [2, m]]; P = S.map(s => s.slice()); metti(); } q = Math.min((w - 20) / N, (h - 24) / M); ox = (w - q * N) / 2; oy = (h - q * M) / 2; },
      giu(x, y) { x0 = x; y0 = y; }, su() { x0 = null; }, muovi(x, y) { if (x0 == null) return; const dx = x - x0, dy = y - y0; if (Math.max(Math.abs(dx), Math.abs(dy)) > 20) { Math.abs(dx) > Math.abs(dy) ? gira(Math.sign(dx), 0) : gira(0, Math.sign(dy)); x0 = x; y0 = y; } }, tasto(k) { const m = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[k]; if (m) { gira(...m); return true; } },
      passo(dt) {
        t += dt; fx.passo(dt); cibo.n = Math.min(1, cibo.n + dt * 4); boc = Math.max(0, boc - dt * 1.6); if (morto) return; if (oro && (oro.t -= dt) <= 0) oro = null; pas += dt / vel(); if (pas < 1) return; pas -= 1; P = S.map(s => s.slice()); if (coda.length) d = coda.shift(); const n = [S[0][0] + d[0], S[0][1] + d[1]], mangia = n[0] === cibo.x && n[1] === cibo.y;
        if (n[0] < 0 || n[1] < 0 || n[0] >= N || n[1] >= M || S.slice(0, mangia ? undefined : -1).some(s => s[0] === n[0] && s[1] === n[1])) { morto = true; pas = 0; P = S.map(s => s.slice()); G.scossa = 1; Suono('splat'); vibra(200); fx.schizzo(ox + (S[0][0] + .5) * q, oy + (S[0][1] + .5) * q, '#fff8ea', 30, 380); setTimeout(() => api.fine({ punti, aura: punti * 1.5 + 3, etichetta: T('Mozzarella lunga {n} caselle.', { n: S.length }) }), 700); return; }
        S.unshift(n); if (!mangia) S.pop(); else { P.push(P[P.length - 1].slice()); punti++; boc = 1; Suono('prendi'); vibra(10); fx.scritta(ox + (n[0] + .5) * q, oy + n[1] * q, '+1', '#d9281c'); fx.pezzi(ox + (n[0] + .5) * q, oy + (n[1] + .5) * q, cibo.k, 4, 16, 150); metti(); if (punti % 6 === 0 && !oro) { const p = libera(); oro = { x: p[0], y: p[1], t: 6 }; } api.segna(String(punti)); }
        if (oro && n[0] === oro.x && n[1] === oro.y) { oro = null; punti += 5; Suono('giusto'); fx.scritta(ox + (n[0] + .5) * q, oy + n[1] * q, '+5', '#d9281c', 36); fx.schizzo(ox + (n[0] + .5) * q, oy + (n[1] + .5) * q, '#ffd45c', 22, 280); api.segna(String(punti)); }
      },
      disegna(c, w, h) {
        c.fillStyle = Art.rad(c, w / 2, h / 2, h * .7, '#2f8a3c', '#1c6029'); c.fillRect(-10, -10, w + 20, h + 20); c.fillStyle = 'rgba(0,30,8,.35)'; Art.rr(c, ox - 7, oy - 4, q * N + 14, q * M + 16, 18); c.fill(); Art.rr(c, ox - 7, oy - 7, q * N + 14, q * M + 14, 18); c.fillStyle = Art.lin(c, 0, oy, 0, oy + q * M, '#c98a4b', '#8a4f20'); c.fill(); c.save(); Art.rr(c, ox, oy, q * N, q * M, 11); c.clip(); quadri(c, ox, oy, q * N, q * M, q, '#3fa04b', '#4fb45b'); c.fillStyle = Art.lin(c, ox, oy, ox + q * N, oy + q * M, 'rgba(255,255,200,.2)', 'rgba(255,255,255,0)', 'rgba(0,40,10,.25)'); c.fillRect(ox, oy, q * N, q * M); c.restore();
        const C = (x, y) => [ox + (x + .5) * q, oy + (y + .5) * q], a = C(cibo.x, cibo.y); Art.oval(c, a[0], a[1] + q * .36, q * .32, q * .1, 0, 'rgba(10,50,15,.4)'); Art.giro(c, cibo.k, a[0], a[1] - 3 + Math.sin(t * 4) * 3, q * 1.25 * (cibo.n < 1 ? cibo.n * 1.15 : 1), t * .35);
        if (oro) { const b = C(oro.x, oro.y); if (oro.t > 1.6 || Math.sin(t * 20) > 0) { Art.disc(c, b[0], b[1], q, Art.rad(c, b[0], b[1], q, 'rgba(255,230,120,.8)', 'rgba(255,230,120,0)')); put(c, 'fetta', b[0], b[1], q * 1.35, Math.sin(t * 5) * .2); } }
        const p = S.map((s, i) => { const o = P[i] || s; return C(lerp(o[0], s[0], pas), lerp(o[1], s[1], pas)); }), full = [p[0]]; for (let i = 1; i < S.length; i++) { full.push(C(...(P[i - 1] || S[i]))); full.push(p[i]); } filo(c, full.reverse(), q * .64);
        const k = 1 + Math.sin(boc * Math.PI) * .22; put(c, morto ? 'bocconcino-ko' : boc > .4 ? 'bocconcino-wow' : 'bocconcino-ciao', p[0][0], p[0][1], q * 1.34 * k); fx.disegna(c);
      }
    }; return arcade(campo, api, G);
  }
};
function filo(c, p, g) { c.lineCap = c.lineJoin = 'round';[['rgba(10,40,12,.32)', g * 1.12, 6], ['#d9a04a', g * 1.1, 0], ['#ffe3a6', g * .98, 0], ['#fff6dc', g * .74, -g * .06], ['#ffffff', g * .24, -g * .2]].forEach(([col, l, dy]) => { c.strokeStyle = col; c.lineWidth = l; c.beginPath(); p.forEach((k, i) => i ? c.lineTo(k[0], k[1] + dy) : c.moveTo(k[0], k[1] + dy)); c.stroke(); }); }

/* ========== 2048 Impasta! ========== */
const IMP48 = [['farina', '#fff8ea'], ['impasto', '#ffe9b8'], ['pomodoro', '#ffb59c'], ['bocconcino', '#9fdcf2'], ['basilico', '#c9eda0'], ['fungo', '#d9a878'], ['salame', '#ffcf5c'], ['fetta', '#e8412c'], ['pizza:margherita', '#8fcf7a'], ['pizza:diavola', '#ffc53d'], ['pizza:capricciosa', '#7c1013'], ['corona', '#d9281c']];
function scorri(host, fn) { let x, y; host.addEventListener('pointerdown', e => { x = e.clientX; y = e.clientY; }); host.addEventListener('pointermove', e => { if (x == null) return; const dx = e.clientX - x, dy = e.clientY - y; if (Math.max(Math.abs(dx), Math.abs(dy)) > 26) { x = null; Math.abs(dx) > Math.abs(dy) ? fn(dx > 0 ? 'r' : 'l') : fn(dy > 0 ? 'd' : 'u'); } }); host.addEventListener('pointerup', () => x = null); host.addEventListener('pointercancel', () => x = null); const k = e => { const m = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' }[e.key]; if (m) { e.preventDefault(); fn(m); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }
GIOCHI.impasta = {
  modo: 'solo', nome: 'Impasta 2048', daCapo() { Dati.d.s2048 = null; }, breve: 'Dalla farina alla pizza', bg: '#ffb84a', fg: '#35100c',
  come: 'Scorri per muovere le tessere. Due uguali si uniscono: farina, impasto, pomodoro... fino alla capricciosa da 2048.',
  avvia(campo, api) {
    campo.innerHTML = `<div class="tavola"><div class="g48">${'<b></b>'.repeat(16)}<div class="tt"></div></div></div><div class="sotto"><p class="prox"></p><button class="btn chiaro basso" data-u></button></div>`;
    const tt = $('.tt', campo), u = $('[data-u]', campo), prox = $('.prox', campo); let G, punti, id = 0, prec = null, ann = 3, blocco = false, finito = false; const sv = Dati.d.s2048;
    const cella = (r, k) => G.find(t => t.r === r && t.c === k && !t.via), aggiungi = () => { const L = []; for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) if (!cella(r, k)) L.push([r, k]); if (!L.length) return; const [r, k] = pick(L); G.push({ id: ++id, v: Math.random() < .9 ? 0 : 1, r, c: k, nuovo: 1 }); };
    if (sv && sv.g && sv.g.length) { G = sv.g.map(t => ({ id: ++id, v: t[0], r: t[1], c: t[2] })); punti = sv.p; ann = sv.a ?? 3; } else { G = []; punti = 0; aggiungi(); aggiungi(); }
    const salva = () => { Dati.d.s2048 = finito ? null : { g: G.filter(t => !t.via).map(t => [t.v, t.r, t.c]), p: punti, a: ann }; Dati.salva(); };
    function disegna() {
      G.forEach(t => { let e = tt.querySelector(`[data-id="${t.id}"]`); if (!e) { e = document.createElement('div'); e.dataset.id = t.id; e.innerHTML = `<span style="--t:${IMP48[t.v][1]};color:${[7, 10, 11].includes(t.v) ? '#fff8ea' : '#35100c'}">${Art.tag(IMP48[t.v][0], 56)}<small>${2 ** (t.v + 1)}</small></span>`; e.className = t.nuovo ? 'nasce' : t.fuso ? 'fonde' : ''; tt.append(e); } e.style.transform = `translate(${t.c * 100}%,${t.r * 100}%)`; });
      $$('[data-id]', tt).forEach(e => { const t = G.find(q => q.id == e.dataset.id); if (!t) e.remove(); else if (t.via) { e.style.zIndex = 0; setTimeout(() => e.remove(), 130); } }); G = G.filter(t => !t.via); G.forEach(t => { t.nuovo = t.fuso = 0; }); api.segna(String(punti)); u.textContent = T('Annulla mossa ({n})', { n: ann }); u.disabled = !ann || !prec; const mx = Math.max(...G.map(t => t.v)); prox.textContent = mx < 11 ? T('Prossima tessera: {n}', { n: 2 ** (mx + 2) }) : T('Hai superato la pizza perfetta.');
    }
    function muovi(m) {
      if (blocco || api.pausa || finito) return; const oriz = m === 'l' || m === 'r', inv = m === 'r' || m === 'd'; let mosso = false, fus = 0, piu = 0; const prima = { g: G.map(t => [t.v, t.r, t.c]), p: punti };
      for (let i = 0; i < 4; i++) { const L = G.filter(t => (oriz ? t.r : t.c) === i).sort((a, b) => (oriz ? a.c - b.c : a.r - b.r) * (inv ? -1 : 1)); let pos = 0, ult = null; L.forEach(t => { const p = inv ? 3 - pos : pos; if (ult && ult.v === t.v && !ult.preso) { const q = inv ? 3 - (pos - 1) : pos - 1; if (oriz) t.c = q; else t.r = q; ult.preso = 1; t.via = ult.via = 1; const n = { id: ++id, v: t.v + 1, r: t.r, c: t.c, fuso: 1 }; G.push(n); piu += 2 ** (n.v + 1); fus = Math.max(fus, n.v); mosso = true; ult = { v: -1 }; } else { if ((oriz ? t.c : t.r) !== p) mosso = true; if (oriz) t.c = p; else t.r = p; ult = t; pos++; } }); }
      if (!mosso) return; prec = prima; punti += piu; aggiungi(); disegna(); Suono(fus ? 'pop' : 'tap'); if (fus) vibra(10); if (piu) { const e = document.createElement('em'); e.className = 'piu'; e.textContent = '+' + piu; $('.g48', campo).append(e); setTimeout(() => e.remove(), 800); } if (fus === 10) { festa(); Suono('vinci'); }
      const pieno = G.length === 16 && !G.some(t => [[0, 1], [1, 0]].some(([a, b]) => cella(t.r + a, t.c + b)?.v === t.v)); if (pieno) { finito = true; const mx = Math.max(...G.map(t => t.v)); api.fine({ punti, aura: punti / 60 + 4, etichetta: T('Tessera più alta: {n}.', { n: 2 ** (mx + 1) }) }); } salva(); blocco = true; setTimeout(() => blocco = false, 90);
    }
    u.onclick = () => { if (!prec || !ann || finito) return; ann--; G = prec.g.map(t => ({ id: ++id, v: t[0], r: t[1], c: t[2] })); punti = prec.p; prec = null; tt.innerHTML = ''; Suono('swish'); disegna(); salva(); }; disegna(); return scorri(campo, muovi);
  }
};

/* ========== Memory ========== */
GIOCHI.memory = {
  modo: 'solo', nome: 'Memory a coppie', breve: 'Tre tavoli, sempre più carte', bg: '#e8412c', fg: '#fff8ea', btn: 'giallo',
  come: 'Gira due cartoni alla volta e trova le coppie. Meno errori fai, più punti prendi. I tavoli sono tre.',
  avvia(campo, api) {
    const TAV = [[3, 4], [4, 4], [4, 5]]; let tav = 0, punti = 0, a = null, blocco = false, trov, err, serie, mosse = 0, viva = true;
    function tavolo() {
      const [k, r] = TAV[tav], n = k * r / 2, f = shuffle(['pomodoro', 'fungo', 'basilico', 'salame', 'bocconcino', 'cipolla', 'ananas', 'uovo', 'peperoncino', 'gorgonzola', 'prosciutto', 'olivona', 'zucchina', 'peperonata', 'mais', 'rotella', 'cappello']).slice(0, n); trov = err = serie = 0; a = null; blocco = false;
      campo.innerHTML = `<p class="nota">${T('Tavolo {n} di 3', { n: tav + 1 })}</p><div class="tavola"><div class="mem" style="--k:${k};--r:${r}">${shuffle([...f, ...f]).map((x, i) => `<button data-f="${x}" aria-label="${T('Carta {n}, coperta', { n: i + 1 })}" style="animation-delay:${i * 35}ms"><span><i class="dietro">${Art.tag('fetta', 46)}</i><i class="davanti">${Art.tag(x, 58)}</i></span></button>`).join('')}</div></div>`; api.segna(String(punti)); Suono('carta');
      $('.mem', campo).onclick = e => {
        const b = e.target.closest('button'); if (!b || blocco || api.pausa || b.classList.contains('su')) return; b.classList.add('su'); Suono('carta'); if (!a) { a = b; return; } mosse++;
        if (a.dataset.f === b.dataset.f) { const x = a; a = null; serie++; trov++; punti += 10 + (serie - 1) * 5; api.segna(String(punti)); setTimeout(() => { x.classList.add('ok'); b.classList.add('ok'); Suono('giusto'); vibra(15); }, 300); if (trov === n) setTimeout(avanti, 1200); }
        else { blocco = true; serie = 0; err++; const x = a; a = null; setTimeout(() => [x, b].forEach(q => q.classList.add('ko')), 330); setTimeout(() => { if (!viva) return;[x, b].forEach(q => q.classList.remove('su', 'ko')); blocco = false; }, 900); }
      };
    }
    function avanti() { if (!viva) return; const n = TAV[tav][0] * TAV[tav][1] / 2, b = Math.max(0, n * 8 - err * 4); punti += b; api.segna(String(punti)); if (++tav < 3) { avviso('fetta', T('Tavolo pulito: bonus +{n}', { n: b })); tavolo(); } else api.fine({ punti, aura: punti / 9 + 5, etichetta: T('Tre tavoli in {n} mosse.', { n: mosse }) }); }
    tavolo(); return () => { viva = false; };
  }
};

/* ========== Campo piccante ========== */
GIOCHI.campo = {
  modo: 'solo', nome: 'Campo piccante', breve: 'Dieci peperoncini nascosti', bg: '#57a83f', fg: '#35100c', basso: true, unita: ' s',
  come: 'Scopri tutte le caselle senza toccare i peperoncini. Il numero dice quanti ce ne sono intorno. Tieni premuto per mettere una bandierina.',
  avvia(campo, api) {
    const K = 8, R = 10, B = 10; let M = null, ap = new Set(), fl = new Set(), t0 = 0, sec = 0, mod = false, fin = false, tim = 0, lungo = false;
    campo.innerHTML = `<div class="tavola"><div class="mine">${Array.from({ length: K * R }, (_, i) => `<button data-i="${i}" aria-label="${T('Casella {n}', { n: i + 1 })}"></button>`).join('')}</div></div><div class="sotto"><div class="segm"><button aria-pressed="true" data-m="0">${T('Scopri')}</button><button aria-pressed="false" data-m="1">${T('Bandierina')}</button></div></div>`;
    const el = $$('.mine button', campo), vic = i => { const x = i % K, y = Math.floor(i / K), o = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ((a || b) && x + a >= 0 && x + a < K && y + b >= 0 && y + b < R) o.push(i + a + b * K); return o; };
    const segna = () => api.segna(Art.tag('peperoncino', 30) + ` ${B - fl.size}`); segna(); const orol = setInterval(() => { if (t0 && !fin && !api.pausa) sec++; }, 1000);
    function band(i) { if (ap.has(i) || fin) return; if (fl.has(i)) { fl.delete(i); el[i].innerHTML = ''; } else { fl.add(i); el[i].innerHTML = Art.tag('basilico', 28, 'nato'); } Suono('pop'); vibra(25); segna(); }
    function apri(i) {
      if (fin || fl.has(i) || ap.has(i)) return; if (!M) { const no = new Set([i, ...vic(i)]); M = new Set(shuffle([...Array(K * R).keys()].filter(q => !no.has(q))).slice(0, B)); t0 = 1; }
      if (M.has(i)) { fin = true;[...M].forEach((m, j) => setTimeout(() => { el[m].className = 'boom'; el[m].innerHTML = Art.tag('bomba', 30, 'nato'); }, m === i ? 0 : 120 + j * 60)); Suono('bum'); vibra([80, 40, 160]); $('.mine', campo).classList.add('trema'); setTimeout(() => api.fine({ punti: null, vinto: false, aura: ap.size / 8, titolo: T('Che piccante!'), etichetta: T('Avevi scoperto {n} caselle su {m}.', { n: ap.size, m: K * R - B }) }), 1100); return; }
      const coda = [[i, 0]]; while (coda.length) { const [q, g] = coda.shift(); if (ap.has(q) || fl.has(q)) continue; ap.add(q); const n = vic(q).filter(v => M.has(v)).length; el[q].className = 'ap n' + n; el[q].style.animationDelay = g * 45 + 'ms'; el[q].textContent = n || ''; if (!n) vic(q).forEach(v => coda.push([v, g + 1])); } Suono('tap'); if (ap.size === K * R - B) { fin = true; api.fine({ punti: Math.max(1, sec), aura: 34, titolo: T('Campo ripulito!'), etichetta: T('Tempo per scoprire tutto.') }); }
    }
    const g = $('.mine', campo); g.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b) return; lungo = false; clearTimeout(tim); tim = setTimeout(() => { lungo = true; band(+b.dataset.i); }, 380); });['pointerup', 'pointerleave', 'pointercancel'].forEach(v => g.addEventListener(v, () => clearTimeout(tim))); g.addEventListener('contextmenu', e => e.preventDefault());
    g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || lungo || api.pausa) { lungo = false; return; } mod ? band(+b.dataset.i) : apri(+b.dataset.i); }); $('.segm', campo).onclick = e => { const b = e.target.closest('button'); if (!b) return; mod = b.dataset.m === '1'; $$('.segm button', campo).forEach(x => x.setAttribute('aria-pressed', x === b)); Suono('tap'); };
    return () => { clearInterval(orol); clearTimeout(tim); };
  }
};

/* ========== Cinque lettere ========== */
const TASTI = { it: ['QERTUIOP', 'ASDFGHL', 'ZCVBNM'], en: ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'], es: ['QWERTYUIOP', 'ASDFGHJKLÑ', 'ZXCVBNM'] };
GIOCHI.parola = {
  modo: 'solo', nome: 'Cinque lettere', breve: 'Sei tentativi per ogni parola', bg: '#ffdf9a', fg: '#35100c',
  come: 'Indovina la parola di cinque lettere: valgono solo parole vere. Verde: lettera al posto giusto. Giallo: c\'è, ma altrove. Si va avanti finché indovini.',
  avvia(campo, api) {
    const V5 = [...new Set(banca().p5.split(' '))].filter(p => p.length === 5), VERE = new Set((VOCAB[lingua()] || VOCAB.it).match(/.{5}/g)); V5.forEach(p => VERE.add(p.toLowerCase())); let par, riga, cur, punti = 0, serie = 0, blocco = false, usate = [], viva = true; const R3 = TASTI[lingua()] || TASTI.en;
    campo.innerHTML = `<div class="tavola"><div class="w5">${'<b></b>'.repeat(30)}</div></div><div class="tast">${R3.map((r, j) => `<div>${j === 2 ? `<button class="gr" data-l="ok">${T('Invio')}</button>` : ''}${[...r].map(l => `<button data-l="${l}">${l}</button>`).join('')}${j === 2 ? `<button class="gr" data-l="via">${T('Canc')}</button>` : ''}</div>`).join('')}</div>`; const C = $$('.w5 b', campo);
    function nuova() { const L = V5.filter(p => !usate.includes(p)); par = pick(L.length ? L : V5); usate.push(par); riga = 0; cur = ''; blocco = false; C.forEach(b => { b.className = ''; b.textContent = ''; }); $$('.tast button', campo).forEach(b => b.classList.remove('v', 'g', 'n')); api.segna(String(punti)); }
    function batti(l) { if (blocco || api.pausa) return; if (l === 'via') cur = cur.slice(0, -1); else if (l === 'ok') return invia(); else if (cur.length < 5) cur += l; Suono('tap'); for (let i = 0; i < 5; i++) { const b = C[riga * 5 + i]; b.textContent = cur[i] || ''; b.className = cur[i] ? 'on' : ''; } }
    function invia() {
      const falsa = cur.length === 5 && !VERE.has(cur.toLowerCase()); if (cur.length < 5 || falsa) { Suono('no'); vibra(60); for (let i = 0; i < 5; i++) { const b = C[riga * 5 + i]; b.classList.remove('trema'); void b.offsetWidth; b.classList.add('trema'); } avviso(falsa ? 'impasto-ko' : 'impasto', falsa ? T('"{p}" non è nel dizionario', { p: cur.toLowerCase() }) : T('Servono cinque lettere')); return; } blocco = true; const st = Array(5).fill('n'), res = [...par];[...cur].forEach((l, i) => { if (l === par[i]) { st[i] = 'v'; res[i] = null; } });[...cur].forEach((l, i) => { if (st[i] !== 'v') { const j = res.indexOf(l); if (j >= 0) { st[i] = 'g'; res[j] = null; } } });
      st.forEach((s, i) => setTimeout(() => { if (!viva) return; C[riga * 5 + i].className = 'gira ' + s; Suono(s === 'v' ? 'prendi' : 'carta'); const k = $(`.tast [data-l="${cur[i]}"]`, campo); if (k && !(k.classList.contains('v') || (k.classList.contains('g') && s === 'n'))) { k.classList.remove('g', 'n'); k.classList.add(s); } }, i * 200));
      setTimeout(() => {
        if (!viva) return; if (cur === par) { for (let i = 0; i < 5; i++) { const b = C[riga * 5 + i]; b.style.animationDelay = i * 80 + 'ms'; b.classList.remove('gira'); b.classList.add('salta'); setTimeout(() => b.style.animationDelay = '', 1200); } const p = 6 - riga; punti += p; serie++; api.segna(String(punti)); Suono('vinci'); vibra(40); setTimeout(() => viva && foglio(`<div class="centro">${Art.tag('fetta-wow', 110, 'rimbalza')}<h2>${par[0] + par.slice(1).toLowerCase()}!</h2><p>${T(riga ? 'Trovata in {n} tentativi: +{p} punti.' : 'Trovata al primo tentativo: +{p} punti.', { n: riga + 1, p })}</p></div>`, [{ t: T('Prossima parola'), f: nuova }]), 800); }
        else if (++riga > 5) api.fine({ punti, aura: punti * 2 + 4, etichetta: T('Parole trovate: {n}. Questa era "{p}".', { n: serie, p: par.toLowerCase() }) }); else { cur = ''; blocco = false; }
      }, 1300);
    }
    $('.tast', campo).onclick = e => { const b = e.target.closest('button'); if (b) batti(b.dataset.l); }; const k = e => { if ($('#foglio')) return; if (e.key === 'Enter') { e.preventDefault(); batti('ok'); } else if (e.key === 'Backspace') batti('via'); else if (/^[a-zñ]$/i.test(e.key)) batti(e.key.toUpperCase()); }; addEventListener('keydown', k); nuova(); return () => { viva = false; removeEventListener('keydown', k); };
  }
};
