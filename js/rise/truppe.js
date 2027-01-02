/* Rise of Pizza - truppe animate: un atlante ciascuna (8 passi e 6 tempi d'attacco, di fronte e di spalle), specchiato per andare dall'altra parte */
(() => {
  const G = RP, PX = 160, COL = 7, PASSI = 8, ATT = 6;
  /* g: quanto mondo sta in un riquadro; k: grandezza in campo; om: ombra; su: quanto vola */
  const AT = { colosso: { g: 3.9, k: 1.32, om: 1.5 }, ariete: { g: 2.9, k: 1.12, om: 1.25 }, farfalla: { g: 3, k: 1.15, om: .9, vola: 1 }, catapulta: { g: 3.1, k: 1.3, om: 1.5 }, scudiero: { k: 1.08, om: 1.15 }, gemello: { k: .86, om: .8 }, arciere: { k: .98 }, bomba: { k: .95 }, mago: { k: 1.04 }, curatore: { k: 1.02 }, cavaliere: { g: 3.1, k: 1.12, om: 1.2 }, drago: { g: 3.5, k: 1.35, om: 1.5, vola: 1 }, sacerdote: { g: 2.95, k: 1.05, om: 1.1 }, samurai: { g: 2.9, k: 1.04 }, golem: { g: 3.7, k: 1.36, om: 1.6 }, titano: { g: 4.3, k: 1.5, om: 1.8 } };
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
    catapulta: { n: 'Catapulta Polpette', p: 6, t: 88, c: { p: 520, f: 260 }, hp: 230, dps: 250, cad: 2.4, r: 6.9, v: .95, liv: 10, pref: 'dif', tiro: 'polpetta', area: 1.7, d: 'Lenta e fragile, ma colpisce da più lontano delle torri.' },
    cavaliere: { n: 'Cavaliere Peperone', p: 6, t: 110, c: { p: 900, f: 500 }, hp: 1250, dps: 150, r: 1, v: 2, liv: 10, carica: 1, d: 'Il primo colpo su ogni edificio vale il triplo.' },
    drago: { n: 'Viverna Panzerotto', p: 10, t: 190, c: { p: 1500, f: 1500, m: 700 }, hp: 1500, dps: 300, r: 1.9, v: 1.9, liv: 11, area: 1.4, vola: 1, d: 'Vola sopra le mine e lascia tutto in fiamme.' },
    sacerdote: { n: 'Gran Sacerdote Basilico', p: 8, t: 170, c: { p: 1100, m: 1100 }, hp: 900, dps: 150, r: 4, v: 1.6, liv: 12, cura: 1, cr: 2.8, d: 'Cura gruppi interi, molto più in fretta del Fungo.' },
    samurai: { n: 'Samurai Melanzana', p: 6, t: 150, c: { p: 1900, f: 900 }, hp: 1350, dps: 250, r: 1, v: 3, liv: 13, terzo: 1, d: 'Velocissimo: ogni terzo colpo fa il triplo dei danni.' },
    golem: { n: 'Golem di Tartufo', p: 14, t: 320, c: { f: 4200, m: 2200 }, hp: 9500, dps: 260, r: 1.2, v: 1.15, liv: 14, provoca: 1, rig: .012, d: 'Una montagna: attira i colpi e si ripara da solo.' },
    titano: { n: 'Titano Margherita', p: 24, t: 600, c: { f: 9000, p: 9000, m: 6000 }, hp: 11500, dps: 1150, r: 1.5, v: 1.25, liv: 15, area: 1.9, d: 'La truppa più forte di tutte: ogni martellata sbriciola un quartiere.' }
  });
  /* chi si sblocca più tardi rende di più, a parità di posti: +7% per ogni livello di caserma */
  ['arciere', 'furia', 'ariete', 'curatore', 'bomba', 'mago', 'colosso', 'lanciere', 'scudiero', 'ladro', 'gemello', 'farfalla', 'catapulta'].forEach(k => { const q = G.TR[k], f = 1 + .07 * (q.liv - 1); q.hp = Math.round(q.hp * f); q.dps = Math.round(q.dps * f); }); { const L = Object.entries(G.TR).sort((a, b) => a[1].liv - b[1].liv); L.forEach(([k]) => { const v = G.TR[k]; delete G.TR[k]; G.TR[k] = v; }); }
  G.TR.arciere.tiro = 'freccia';
})();
