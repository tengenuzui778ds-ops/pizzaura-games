/* Rise of Pizza - oggetti che galleggiano nel mare di sugo: si scelgono da Costruisci, si sbloccano con il Gran Forno alto o con i giorni di fila */
(() => {
  const G = RP, MAXG = 5, TW = 32, TH = 16;
  /* i: larghezza, altezza e punto d'appoggio in punti del mondo. th: livello del Gran Forno, gg: giorni di fila, v: quanto si muove, r: quanti in media */
  G.GALLA = {
    pomodorini: { n: 'Pomodorini', gg: 3, i: [85.9, 52.4, 40.2, 32], v: 1, r: 1 }, foglie: { n: 'Foglie di basilico', th: 4, i: [92.9, 56.9, 50.2, 36.4], v: 1.2, r: 1 }, fetta: { n: 'Fetta di pizza', th: 5, i: [111.8, 51.9, 50.6, 40.4], v: 1, r: 1 }, salvagente: { n: 'Salvagente', th: 6, i: [114.2, 76.3, 57.1, 47.3], v: .9, r: 1 },
    cappello: { n: 'Cappello da chef', gg: 7, i: [82.7, 82.2, 29.6, 66.6], v: 1.1, r: 1 }, papera: { n: 'Papera pizzaiola', th: 7, i: [105.7, 89.2, 54.1, 74.1], v: 1.5, r: .9, va: 1 }, bottiglia: { n: 'Messaggio in bottiglia', gg: 14, i: [118.2, 48.4, 57.6, 36], v: 1.3, r: .8 }, zattera: { n: 'Zattera di grissini', th: 8, i: [146.8, 122.8, 74.9, 85.3], v: .7, r: .7 },
    barchetta: { n: 'Barchetta di crosta', gg: 21, i: [122.7, 114.2, 60.4, 97.1], v: 1, r: .8, va: 1.6 }, fornetto: { n: 'Forno galleggiante', th: 9, i: [161.4, 138, 80.7, 98.3], v: .5, r: .6, fumo: [5, -132] }, balena: { n: 'Balena melanzana', gg: 30, i: [138.6, 96.2, 83.8, 75.3], v: 1, r: .6, va: 1.2 }, galeone: { n: 'Galeone pizzaiolo', th: 10, i: [160, 158, 69.8, 137.4], v: .8, r: .5, va: 2 }, fettaoro: { n: "Fetta d'oro", gg: 60, i: [81.3, 93.3, 46.9, 81.5], v: .8, r: .5, luce: 1 }
  };
  G.gallaOk = k => { const q = G.GALLA[k]; return G.tutto() || (q.th ? G.th() >= q.th : Forno.aperta(q.gg)); };
  G.gallaScegli = k => { const S = G.S, L = S.galla = S.galla || []; const i = L.indexOf(k); if (i >= 0) { L.splice(i, 1); G.salva(); return 'via'; } if (L.length >= MAXG) return 'troppi'; L.push(k); G.salva(); return ''; };
  /* ogni casella di mare ha il suo posto fisso: l'oggetto ci gira intorno piano, lontano dalle isole */
  const CX = 212, CY = 150, caso = (a, b, s) => { let h = Math.imul(a * 374761393 + b * 668265263 + s * 1274126177, 1103515245); h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
  G.galla = (c, C, t, L, pieno, z = C.z, sch = 1) => {
    L = (L || []).filter(k => G.GALLA[k]); if (!L.length) return; const qx = CX * sch, qy = CY * sch, [x0, y0] = C.mondo(-110, -90), [x1, y1] = C.mondo(C.w + 110, C.h + 150), fermo = CALMO(), V = [];
    for (let b = Math.floor(y0 / qy); b <= Math.ceil(y1 / qy); b++) for (let a = Math.floor(x0 / qx); a <= Math.ceil(x1 / qx); a++) {
      const k = L[Math.floor(caso(a, b, 1) * L.length)], q = G.GALLA[k]; if (caso(a, b, 2) > .74 * q.r) continue; const px = (a + .2 + caso(a, b, 3) * .6) * qx, py = (b + .2 + caso(a, b, 4) * .6) * qy; if (pieno(px, py)) continue;
      const o = caso(a, b, 5) * TAU, u = fermo ? 0 : t * .22 * q.v + o, gx = Math.cos(u) * 20 * (q.va || .6), gy = Math.sin(u * 1.3 + o) * 8; V.push([py + gy, px + gx, k, q, o, -Math.sin(u) * (q.va || 0) < 0 ? -1 : 1]);
    }
    V.sort((a, b) => a[0] - b[0]); for (const [y, x, k, q, o, verso] of V) {
      const im = Art.img('r:g_' + k); if (!Art.pronta(im)) continue; const s = sch * .92, [w, h, ax, ay] = q.i, su = fermo ? 0 : Math.sin(t * 1.5 + o) * 2.6, piega = fermo ? 0 : Math.sin(t * 1.15 + o * 2) * .05, r = w * .46 * s;
      c.save(); c.translate(x, y); for (let i = 0; i < 2; i++) { const f = (t * .28 + i * .5 + o) % 1; c.globalAlpha = (1 - f) * .42; c.strokeStyle = '#ffb199'; c.lineWidth = 2.6 * (1 - f) + .5; c.beginPath(); c.ellipse(0, 0, r * (.9 + f * .75), r * (.42 + f * .38), 0, 0, TAU); c.stroke(); } c.globalAlpha = .4; c.fillStyle = '#5a0a04'; c.beginPath(); c.ellipse(3, 4, r * .98, r * .44, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
      if (q.luce) { const g = c.createRadialGradient(0, -h * .45 * s, 4, 0, -h * .45 * s, h * .9 * s); g.addColorStop(0, 'rgba(255,214,90,.55)'); g.addColorStop(1, 'rgba(255,190,60,0)'); c.fillStyle = g; c.fillRect(-h, -h * 1.5, h * 2, h * 2); }
      c.translate(0, su); c.rotate(piega); if (q.va && verso < 0) c.scale(-1, 1); c.drawImage(im, -ax * s, -ay * s, w * s, h * s); /* il sugo lambisce il bordo */ c.globalAlpha = .55; c.strokeStyle = '#ff8a66'; c.lineWidth = 2.2; c.beginPath(); c.ellipse(0, 1 - su * .4, r * .86, r * .36, 0, .25, Math.PI - .25); c.stroke();
      if (q.fumo && z > .4) for (let i = 0; i < 3; i++) { const f = (t * .3 + i / 3 + o) % 1; c.globalAlpha = (1 - f) * .35; c.fillStyle = '#f6e7da'; c.beginPath(); c.arc((q.fumo[0] + Math.sin(f * 5 + o) * 6) * s, (q.fumo[1] + 26 - f * 46) * s, (4 + f * 11) * s, 0, TAU); c.fill(); }
      c.restore();
    }
  };
  /* le isole del regno: dentro questi rombi, più un po' di riva, niente oggetti */
  G.terraferma = (S, ospite) => { const R = [[0, 0, 24], ...Object.keys(G.TERRE).filter(k => S.terre[k]).map(k => [G.TERRE[k].x, G.TERRE[k].y, G.TERRE[k].l])].map(([x, y, l]) => { const [X, Y] = G.iso(x + l / 2, y + l / 2); return [X, Y, l * TW + 245, l * TH + 145]; }), P = Object.keys(S.terre).map(k => { const [a, b, d, e] = G.pontiDi(k); return G.iso((a + d) / 2, (b + e) / 2); }), W = ospite ? [] : Object.keys(G.TERRE).filter(k => !S.terre[k]).map(k => { const [a, b, d, e] = G.pontiDi(k); return G.iso(a + (d - a) * .9, b + (e - b) * .9 + .4); }); return (x, y) => R.some(r => Math.abs(x - r[0]) / r[2] + Math.abs(y - r[1]) / r[3] < 1) || P.some(p => Math.hypot(x - p[0], (y - p[1]) * 1.6) < 150) || W.some(p => Math.abs(x - p[0]) < 170 && y > p[1] - 130 && y < p[1] + 110); };
  /* scheda nel pannello Costruisci */
  G.schedaMare = () => { const S = G.S, L = S.galla || []; return `<p class="rnota">${T('Scegline fino a {n}: galleggiano intorno al tuo regno e li vede chi viene a trovarti.', { n: MAXG })}</p><div class="redif rgal">${Object.entries(G.GALLA).sort((a, b) => G.gallaOk(b[0]) - G.gallaOk(a[0]) || (a[1].th || a[1].gg / 6) - (b[1].th || b[1].gg / 6)).map(([k, q]) => { const ok = G.gallaOk(k), su = L.includes(k); return `<button data-r="galla:${k}" class="${ok ? '' : 'bloc'}" aria-pressed="${su}"><span class="rgimg"><img src="${Art.src('r:g_' + k)}" alt=""></span><strong>${T(q.n)}</strong>${ok ? `<em class="${su ? 'su' : ''}">${su ? T('Nel mare') : T('Metti in mare')}</em>` : `<em>${q.th ? T('Gran Forno livello {n}', { n: q.th }) : T('{n} giorni di fila', { n: q.gg })}</em>`}</button>`; }).join('')}</div>`; };
})();
