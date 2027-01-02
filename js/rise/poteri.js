/* Rise of Pizza - i poteri dei comandanti arrivati dopo: Regina Margherita, Professor Tuorlo, Jarl Salsiccia, Strega Porcina. K sono gli attrezzi dell'arena (danni, pozze, colpi, effetti) */
(() => {
  const G = RP;
  G.POTERI = K => {
    const { pozza, torre, lancia, dopo, ferisci, curaH, vicino, dist, ang, EROI, vivi, PA, PN, P, mg, Q, LX, LY, solido, fx } = K, TT = () => K.tt(), entro = (x, a, b) => Math.max(a, Math.min(b, x));
    const giro = (w, o) => PA.push({ w, x: w.x, y: w.y - .1, sup: 1, vita: .8, r: .3, ...o });
    const AZ = {
      /* ---------- Regina Margherita ---------- */
      pomodori(w, m, a, l, b) { for (let i = -1; i <= 1; i++) { const q = ang(w, b) + i * .42, d = entro(dist(w, b), 1.4, 6.5); dopo((i + 1) * .08, () => lancia({ amico: 1, w, x0: w.x, y0: w.y, x: w.x + Math.cos(q) * d, y: w.y + Math.sin(q) * d, T: .5, r: 1.2, d: 1.05 * m, s: 'pomodoro', w2: .95, sup: 1, col: '#ff4a2a', poi: (x, y) => pozza(w, x, y, 1.15, 3.2, .32 * m, { lenta: .35, col: '#e3311a' }) })); } },
      scudom(w, m, a, l) { EROI.forEach(q => { if (q.hp > 0 && (q === w || dist(q, w) < 4.2)) { q.scudo = q.maxS = Math.max(q.scudo, q.max * (.15 + .02 * (l - 1)) * (q === w ? 1 : .7)); q.ts = 8; } }); },
      guardia(w, m, a) { for (const i of [-1, 0, 1]) torre(w, 'guardia', w.x + Math.cos(a + i * 1.1) * 1.3, w.y + Math.sin(a + i * 1.1) * 1.3, 9, .28 * m); },
      bandiera(w, m, a) { pozza(w, w.x + Math.cos(a) * .6, w.y + Math.sin(a) * .6, 2.7, 8, .55 * m, { lenta: .4, cura: .016, col: '#4fae5a', verde: 1 }); w.reg = 5; },
      /* ---------- Professor Tuorlo: ogni pozione è una sorpresa ---------- */
      pozione(w, m, a, l, b) { const k = Math.floor(Math.random() * 3), o = [{ col: '#ff7a1c', d: 2.3, p: { lava: 1, col: '#ff7a1c' } }, { col: '#8fd8ff', d: 1.7, lenta: 3, p: { lenta: .8, col: '#9fdcff' } }, { col: '#b6e83a', d: 1.5, p: { col: '#a6e03a', verde: 1, lenta: .3 }, q: 1.7 }][k]; lancia({ amico: 1, w, x0: w.x, y0: w.y, x: b.x, y: b.y, T: .48, r: 1.7, d: o.d * m, s: 'uovo', w2: .8, sup: 1, col: o.col, lenta: o.lenta, poi: (x, y) => pozza(w, x, y, 1.7, 4.5, .36 * (o.q || 1) * m, o.p) }); },
      uova(w, m, a, l, b) { for (let i = 0; i < 5; i++) { const q = i / 5 * 6.283 + a, x = entro(b.x + Math.cos(q) * 1.25, .7, LX - .7), y = entro(b.y + Math.sin(q) * 1.25, .9, LY - .7); dopo(i * .06, () => { lancia({ amico: 1, w, x0: w.x, y0: w.y, x, y, T: .4, r: .5, d: .15 * m, s: 'uovo', w2: .7, sup: 1 }); dopo(1.15 + i * .07, () => lancia({ amico: 1, w, x0: x, y0: y - .01, x, y, T: .12, r: 1.45, d: .98 * m, s: 'uovo', w2: .9, alt: .5, sup: 1, col: '#ffd23a' })); }); } },
      pepe(w, m, a, l, b) { pozza(w, b.x, b.y, 2.2, 5, .5 * m, { lenta: .9, col: '#6a5a4a' }); b.lenta = Math.max(b.lenta || 0, 4); b.marchio = Math.max(b.marchio || 0, 4); },
      elisir(w, m, a, l) { w.oro = 7 + .25 * (l - 1); w.furia = Math.max(w.furia, 4); w.vf = 1.5; },
      /* ---------- Jarl Salsiccia ---------- */
      asce(w, m, a) { for (const i of [-.34, .34]) giro(w, { a: a + i, v: 9.5, r: .5, d: 1 * m, s: 'r:q_mezzaluna', w2: 1.3, vita: .72, torna: 1, trapassa: 1, colpiti: new Set(), giro: 13 }); },
      urlo(w, m, a, l) { dopo(.1, () => { vivi().forEach(e => { if (dist(w, e) < 3.3 + e.r) ferisci(e, 1 * m, { spinta: 2.2, lenta: 1.5, sup: 1, w }); }); K.scuoti(.7); }); w.furia = 4 + .15 * (l - 1); w.vf = 1.45; },
      friarielli(w, m, a, l) { curaH(w, .1 + .012 * (l - 1)); w.reg = 5; EROI.forEach(q => { if (q !== w && dist(q, w) < 3.5) curaH(q, .1); }); },
      valanga(w, m, a) { for (let r = 0; r < 3; r++) dopo(r * .28, () => { for (const i of [-1, 0, 1]) { const z = i * 1.05 + (r % 2 ? .5 : 0); giro(w, { x: w.x - Math.sin(a) * z - Math.cos(a) * .6, y: w.y + Math.cos(a) * z - Math.sin(a) * .6, a, v: 8.5, r: .55, d: .5 * m, s: 'salsiccia', w2: 1.5, vita: 1, trapassa: 1, colpiti: new Set(), giro: 12, lenta: .8 }); } K.scuoti(.3); }); },
      /* ---------- Strega Porcina ---------- */
      spore(w, m, a, l, b) { lancia({ amico: 1, w, x0: w.x, y0: w.y, x: b.x, y: b.y, T: .42, r: 1, d: .5 * m, s: 'fungo', w2: .8, sup: 1, col: '#8f7aff', poi: (x, y) => pozza(w, x, y, 2.2, 6, .58 * m, { lenta: .5, col: '#8a6ae0', verde: 1 }) }); },
      cerchio(w, m, a, l, b) { const x0 = b.x, y0 = b.y; for (let i = 0; i < 9; i++) { const q = i / 9 * 6.283, x = entro(x0 + Math.cos(q) * 1.9, .7, LX - .7), y = entro(y0 + Math.sin(q) * 1.9, .9, LY - .7); dopo(.35 + i * .1, () => lancia({ amico: 1, w, x0: x, y0: y - .01, x, y, T: .22, r: 1.3, d: .62 * m, s: 'fungo', w2: 1, alt: 1, sup: 1, col: '#7a8aff' })); } },
      tana(w, m, a, l, b) { const q = ang(b, w); let ok = 0; const da = [w.x, w.y]; for (const g of [0, .6, -.6, 1.2, -1.2, 2]) for (const r of [4.6, 3.6]) { if (ok) break; const x = entro(w.x + Math.cos(q + g) * r, .7, LX - .7), y = entro(w.y + Math.sin(q + g) * r, .9, LY - .7); if (!solido(x, y)) { w.x = x; w.y = y; ok = 1; } } w.inv = Math.max(w.inv, .9); w.ang = ang(w, b); for (let i = 0; i < 3; i++) dopo(.5 + i * .16, () => lancia({ amico: 1, w, x0: da[0], y0: da[1] - .01, x: da[0] + (i - 1) * .7, y: da[1] + (i % 2) * .5, T: .25, r: 1.5, d: 1.05 * m, s: 'fungo', w2: 1.1, alt: 1, sup: 1, col: '#7a8aff' })); curaH(w, .05 + .008 * l); },
      luna(w, m, a, l, b) { for (let i = 0; i < 16; i++) dopo(.35 + i * .17, () => { const e = b.hp > 0 ? b : vicino(w.x, w.y); if (!e || w.hp <= 0) return; ferisci(e, .4 * m, { sup: 1, w, lenta: .5 }); vivi().forEach(n => n !== e && Math.hypot(n.x - e.x, n.y - e.y) < 1.5 && ferisci(n, .3 * m, { sup: 1, w })); }); }
    };
    const V = (w, a, d = 0) => P(w.x + Math.cos(a) * d, w.y + Math.sin(a) * d);
    const VF = {
      pomodori(w, a, b, X, Y) { mg.lampo(X, Y - TT() * .6, TT(), '#ffb09a'); mg.schizzi(X, Y - 8, 12, '#e3311a', 220); },
      scudom(w, a, b, X, Y) { mg.sigillo(X, Y, TT() * 2.4, '#fff6e0', 1.3); EROI.forEach(q => { if (q.hp > 0 && (q === w || dist(q, w) < 4.2)) { const [x, y] = P(q.x, q.y); mg.colonna(x, y, TT() * .8, TT() * 2.7, '#fff3d8', .9); mg.schizzi(x, y - TT() * .5, 12, '#fff6e2', 190); } }); },
      guardia(w, a) { for (const i of [-1, 0, 1]) { const [x, y] = V(w, a + i * 1.1, 1.3); mg.colonna(x, y, TT() * .45, TT() * 2, '#ffcf4a', .6); mg.polvere(x, y, TT() * .7, '#f0e0c0', 8); } },
      bandiera(w, a) { const [x, y] = V(w, a, .6); ['#3fae4a', '#fff6e6', '#e3311a'].forEach((c, i) => dopo(i * .1, () => mg.sigillo(x, y, TT() * (2.7 - i * .7), c, 7.5, { v: .6 * (i % 2 ? -1 : 1) }))); mg.colonna(x, y, TT() * .5, TT() * 3.6, '#fff6e6', 1); mg.vortice(x, y, TT() * 2, 20, 'basilico', { va: 5, s: TT() * .36, t: 1.3 }); },
      pozione(w, a, b, X, Y) { mg.fumo(X, Y - TT() * .6, TT() * .5, '#c9f0a0', 4); }, uova(w, a, b) { const [x, y] = P(b.x, b.y); mg.sigillo(x, y, TT() * 1.9, '#ffd23a', 1.5, { v: 2 }); },
      pepe(w, a, b) { const [x, y] = P(b.x, b.y); for (let i = 0; i < 8; i++) dopo(i * .5, () => mg.fumo(x + (Math.random() - .5) * TT() * 2.6, y - TT() * .3, TT() * 1.1, '#4a4038', 4)); mg.scintille(x, y - TT() * .6, 26, '#e8d8c0', 260); fx.scritta(x, y - TT() * 2, T('Etciù!'), '#fff8ea', 20); },
      elisir(w, a, b, X, Y) { mg.colonna(X, Y, TT() * .9, TT() * 3.4, '#ffd23a', 1); mg.sigillo(X, Y, TT() * 1.4, '#ffe07a', 7, { v: 2, segui: () => w.hp > 0 && w.oro > 0 && P(w.x, w.y) }); mg.scintille(X, Y - TT() * .5, 30, '#ffe48a', 300); },
      asce(w, a, b, X, Y) { mg.anello(X, Y, TT() * 1.5, '#cfe0ee', .35); }, urlo(w, a, b, X, Y) { for (let i = 0; i < 4; i++) dopo(i * .08, () => mg.anello(X, Y, TT() * (1.6 + i * .7), i % 2 ? '#ffd0a0' : '#ff9a5a', .45)); mg.crepe(X, Y, TT() * 2.2, '#ffb05a', 1.6); mg.polvere(X, Y, TT() * 2, '#e9d7b4', 18); fx.scritta(X, Y - TT() * 2.5, 'AAARGH!', '#ffd23a', 24); },
      friarielli(w, a, b, X, Y) { mg.colonna(X, Y, TT() * .8, TT() * 3, '#7ad04a', 1); mg.vortice(X, Y, TT() * 1.1, 18, 'rucola', { va: 6, vz: 70, s: TT() * .4, t: 1.1 }); },
      valanga(w, a, b, X, Y) { for (let i = 1; i < 8; i++) dopo(i * .1, () => { const [x, y] = V(w, a, i * .85); mg.polvere(x, y, TT() * 1.5, '#d9c09a', 6); }); mg.crepe(X, Y, TT() * 1.6, '#c98a4a', 1.4); },
      spore(w, a, b, X, Y) { mg.fumo(X, Y - TT() * .6, TT() * .6, '#b8a8ff', 5); }, cerchio(w, a, b) { const [x, y] = P(b.x, b.y); mg.sigillo(x, y, TT() * 2.2, '#8f9aff', 1.6, { v: 1.4 }); mg.scintille(x, y, 18, '#a8b4ff', 230); },
      tana(w, a, b, X0, Y0, X, Y) { mg.fumo(X0, Y0 - TT() * .5, TT() * 1.3, '#4a4a8a', 12); mg.pezzi(X0, Y0, 12, '#6a4a2a', 210); mg.fumo(X, Y - TT() * .5, TT(), '#6a6ab0', 10); mg.colonna(X, Y, TT() * .5, TT() * 2.2, '#9aa4ff', .6); },
      luna(w, a, b) { const qui = () => { const e = b.hp > 0 ? b : vicino(w.x, w.y) || w; return P(e.x, e.y); }, [x, y] = qui(); mg.sigillo(x, y, TT() * 2, '#a8c0ff', 3.1, { v: .8, segui: qui }); for (let i = 0; i < 8; i++) dopo(.3 + i * .34, () => { const [X, Y] = qui(); mg.colonna(X, Y, TT() * .95, TT() * 7, '#bcd0ff', .5); mg.lampo(X, Y - TT() * .5, TT() * 1.2, '#dfe8ff'); mg.scintille(X, Y - TT() * .5, 9, '#cfdcff', 220); }); }
    };
    const VSUP = {
      incoronazione(w, a, X, Y) { ['#e3311a', '#fff6e6', '#3fae4a'].forEach((c, i) => dopo(i * .5, () => { const [x, y] = P(w.x, w.y); mg.muro(x, y, TT() * (1.6 + i * .9), 12 + i * 4, 1.1); mg.anello(x, y, TT() * (3.2 + i * .8), c, .7); mg.colonna(x, y, TT() * 1.1, TT() * 4, c, .7); mg.scintille(x, y - 10, 24, c, 330); })); },
      frittata(w, a, X, Y) { const b = vicino(w.x, w.y) || w, [x, y] = P(b.x, b.y); mg.sigillo(x, y, TT() * 3.2, '#ffd23a', 1.2); dopo(.85, () => { mg.crepe(x, y, TT() * 3.6, '#ffc23a', 2.6); mg.schizzi(x, y - 10, 46, '#ffd23a', 420); mg.onda(x, y, TT() * 3.6, '#ffe48a', .7); mg.polvere(x, y, TT() * 2.8, '#fff6e0', 24); }); },
      valhalla(w, a, X, Y) { mg.sigillo(X, Y, TT() * 2.2, '#8fd0ff', 7, { v: 1.4, segui: () => w.hp > 0 && w.valh > 0 && P(w.x, w.y) }); for (let i = 0; i < 9; i++) dopo(i * .7, () => { const b = vicino(w.x, w.y) || w, [x, y] = P(b.x, b.y); mg.fulmine(x + (Math.random() - .5) * 90, y - TT() * 7, x, y - TT() * .5, '#a8dcff'); mg.lampo(x, y - TT() * .5, TT() * 1.3, '#dff2ff'); }); },
      sabba(w, a, X, Y) { mg.sigillo(X, Y, TT() * 3.4, '#8f7aff', 3, { v: 1 }); mg.vortice(X, Y, TT() * 2.6, 26, 'fungo', { va: 6, s: TT() * .5, t: 1.6 }); mg.fumo(X, Y - TT() * .5, TT() * 2, '#6a5ab8', 10); }
    };
    /* le super: w chi la usa, a verso dove, m quanto è forte, b il nemico più vicino, sp un colpo che parte da lui */
    const SUP = {
      incoronazione(w, a, m) { [[0, { d: 1.7, spinta: 1.4 }], [.5, { d: 1.3, lenta: 3 }], [1, { d: 1.3 }]].forEach(([s, o], i) => dopo(s, () => { if (w.hp <= 0) return; vivi().forEach(e => { if (dist(w, e) < 3.6 + i * .6 + e.r) ferisci(e, o.d * m, { sup: 1, w, spinta: o.spinta, lenta: o.lenta }); }); K.scuoti(.6); if (i === 2) EROI.forEach(q => curaH(q, q === w ? .2 : .15)); })); },
      frittata(w, a, m, b) { const e = b || w; lancia({ amico: 1, w, x0: e.x, y0: e.y - .01, x: e.x, y: e.y, T: .95, r: 3.1, d: 5.4 * m, s: 'uovo', w2: 3.6, alt: 14, sup: 1, lenta: 2.5, col: '#ffd23a', poi: (x, y) => pozza(w, x, y, 3, 6, .7 * m, { lenta: .5, col: '#ffd23a' }) }); },
      valhalla(w, a, m) { w.valh = 7; w.furia = 7; w.vf = 1.4; for (let i = 0; i < 9; i++) dopo(i * .7, () => { const e = vicino(w.x, w.y); if (e && w.hp > 0) ferisci(e, .5 * m, { sup: 1, w }); K.scuoti(.35); }); },
      sabba(w, a, m) { curaH(w, .16); for (let i = 0; i < 12; i++) dopo(.15 + i * .17, () => { const e = vicino(w.x, w.y) || w, q = Math.random() * 6.283, z = Math.random() * 1.3, x = entro(e.x + Math.cos(q) * z, .6, LX - .6), y = entro(e.y + Math.sin(q) * z, .8, LY - .6); lancia({ amico: 1, w, x0: x, y0: y - .01, x, y, T: .24, r: 1.5, d: .92 * m, s: 'fungo', w2: 1.7, alt: 1.2, sup: 1, lenta: 1.2, col: '#8f7aff' }); }); }
    };
    return { AZ, VF, VSUP, SUP };
  };
})();
