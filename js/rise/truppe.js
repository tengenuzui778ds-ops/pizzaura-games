/* Rise of Pizza - truppe animate: un atlante ciascuna (8 passi e 6 tempi d'attacco, di fronte e di spalle), specchiato per andare dall'altra parte */
(() => {
  const G = RP, PX = 160, COL = 7, PASSI = 8, ATT = 6;
  /* g: quanto mondo sta in un riquadro; k: grandezza in campo; om: ombra; su: quanto vola */
  const AT = { colosso: { g: 3.9, k: 1.32, om: 1.5 }, ariete: { g: 2.9, k: 1.12, om: 1.25 }, farfalla: { g: 3, k: 1.15, om: .9, vola: 1 }, catapulta: { g: 3.1, k: 1.3, om: 1.5 }, scudiero: { k: 1.08, om: 1.15 }, gemello: { k: .86, om: .8 }, arciere: { k: .98 }, bomba: { k: .95 }, mago: { k: 1.04 }, curatore: { k: 1.02 } };
  const di = k => AT[k] || {}; G.truppaPronta = k => Art.pronta(Art.img('r:x_' + k));
  /* disegna k con i piedi in X,Y. o.dx, o.dy: dove guarda sullo schermo; o.passo: giri di passo (null = fermo); o.att: 0-1 dentro l'attacco; o.u: punti per un'unità */
  G.soldato = (c, k, X, Y, o = {}) => {
    const im = Art.img('r:x_' + k); if (!Art.pronta(im)) return false; const q = di(k), px = im.naturalWidth / COL, S = (o.u || 15) * (q.k || 1) * (q.g || 2.75); const st = o.st; let su = st ? st.su : 0, gi = st ? st.gi : 1; if (o.dx != null) { if (Math.abs(o.dx) > .15) gi = o.dx < 0 ? -1 : 1; if (o.dy < -.22) su = 1; else if (o.dy > .02) su = 0; if (st) { st.su = su; st.gi = gi; } }
    const f = (su ? PASSI + ATT : 0) + (o.att != null ? PASSI + Math.min(ATT - 1, Math.floor(o.att * ATT)) : o.passo != null ? Math.floor(((o.passo % 1) + 1) % 1 * PASSI) : q.vola ? Math.floor((o.t || 0) * 12) % PASSI : PASSI);
    c.save(); c.translate(X, Y); if (o.rot) c.rotate(o.rot); c.scale(gi * (o.sx || 1), o.sy || 1); if (o.al != null) c.globalAlpha *= o.al; c.drawImage(im, f % COL * px, Math.floor(f / COL) * px, px, px, -S / 2, -S * .871, S, S); c.restore(); return S;
  };
  G.ombraTruppa = (c, k, X, Y, u = 15) => { const r = u * (di(k).k || 1) * (di(k).om || 1) * .62; G.ombra(c, X, Y, r, r * .5, di(k).vola ? .2 : .32); };
  /* le nuove e dove si sbloccano */
  Object.assign(G.TR, {
    lanciere: { n: 'Lanciere Zucchina', p: 2, t: 20, c: { p: 90, f: 45 }, hp: 120, dps: 30, r: 1.7, v: 1.7, liv: 3, d: 'Colpisce due caselle più in là e non si ferma mai.' },
    scudiero: { n: 'Scudiero Pagnotta', p: 3, t: 31, c: { p: 90, f: 180 }, hp: 640, dps: 15, r: .9, v: 1.5, liv: 5, provoca: 1, d: 'Le difese sparano a lui: protegge chi gli sta vicino.' },
    ladro: { n: 'Ninja Aglio', p: 2, t: 26, c: { f: 130, m: 60 }, hp: 85, dps: 40, r: .9, v: 3, liv: 6, pref: 'ris', d: 'Corre dritto ai depositi e li svuota in fretta.' },
    gemello: { n: 'Gemelli Bocconcini', p: 2, t: 24, c: { m: 130 }, hp: 80, dps: 22, r: .9, v: 2, liv: 7, doppio: 1, d: 'Ne addestri uno e ne arrivano due.' },
    farfalla: { n: 'Farfalla da guerra', p: 4, t: 57, c: { f: 310, m: 155 }, hp: 170, dps: 74, r: 1.1, v: 2.1, liv: 9, area: 1.1, vola: 1, d: 'Pasta volante: solo le torri riescono a colpirla.' },
    catapulta: { n: 'Catapulta Polpette', p: 6, t: 88, c: { p: 520, f: 260 }, hp: 230, dps: 250, cad: 2.4, r: 6.9, v: .95, liv: 10, pref: 'dif', tiro: 'polpetta', area: 1.7, d: 'Lenta e fragile, ma colpisce da più lontano delle torri.' }
  }); { const L = Object.entries(G.TR).sort((a, b) => a[1].liv - b[1].liv); L.forEach(([k]) => { const v = G.TR[k]; delete G.TR[k]; G.TR[k] = v; }); }
  G.TR.arciere.tiro = 'freccia';
})();
