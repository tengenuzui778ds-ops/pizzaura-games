/* Rise of Pizza - armi, armature e completi: che cosa esiste, quanto vale, che bonus danno più pezzi dello stesso completo */
(() => {
  const G = RP; G.POSTI = { arma: 'Arma', elmo: 'Elmo', corazza: 'Armatura', guanti: 'Guanti', stivali: 'Stivali', amuleto: 'Amuleto' };
  /* tipo d'arma: ogni comandante ne ha uno in cui è il migliore e uno in cui se la cava bene */
  G.TIPIARMA = { mischia: ['Ravvicinate', 'mattarello'], media: ['Media distanza', 'forchettone'], distanza: ['A distanza', 'arco'], magia: ['Magiche', 'scettro'] }; const PRIMO = .2, SECONDO = .1;
  const A = (t, n, d, atk) => ({ p: 'arma', tipo: t, n, d, atk });
  const ARMI = {
    mattarello: A('mischia', 'Mazza mattarello', 'Colpo largo da vicino, molto forte.', 30), mezzaluna: A('mischia', 'Mezzaluna da guerra', 'Tre fendenti veloci: il terzo gira tutto intorno.', 26), pecorino: A('mischia', 'Martello di pecorino', 'Lento, ma la botta fa tremare la terra e stordisce.', 34), grissini: A('mischia', 'Grissini gemelli', 'Raffica di stoccate, una per mano.', 22),
    forchettone: A('media', 'Forchettone', 'Affondo lunghissimo che trapassa tutti.', 27), sugo: A('media', 'Spruzzasugo', 'Cinque schizzi a ventaglio, da vicino fanno male.', 26), frusta: A('media', 'Frusta filante', 'Schiocca lontano, tira i nemici verso di te e li rallenta.', 25),
    rotella: A('distanza', 'Ascia rotella', 'Vola, trapassa e torna indietro.', 23), fionda: A('distanza', 'Fionda a olive', 'Precisa e rimbalza sul nemico vicino.', 22), calzone: A('distanza', 'Calzone bomba', 'Supera i muri ed esplode.', 29), macinapepe: A('distanza', 'Macinapepe rotante', 'Raffica velocissima.', 24), arco: A('distanza', 'Arco di tagliatelle', 'Frecce che trapassano tutti. Ogni terza parte tripla.', 28), balestra: A('distanza', 'Balestra a stecchini', 'Tre stecchini di fila, sempre più precisi.', 23),
    pala: A('magia', 'Pala di fuoco', 'Palle di fuoco che inseguono il nemico.', 21), scettro: A('magia', 'Scettro di mozzarella', 'Globi lenti che scoppiano e invischiano chi è vicino.', 25), bastone: A('magia', 'Bastone di basilico', 'Foglie che saltano da un nemico all\'altro e ti curano.', 22)
  };
  /* s: che cosa aggiunge ogni pezzo; b: bonus del completo intero (con meno pezzi se ne prende una parte) */
  G.COMPLETI = {
    cartone: { n: 'Cartone', d: 'Leggero, come la scatola della pizza.', s: { k: .85, vel: .008 }, b: { hpx: .12, vel: .04 } }, fornaio: { n: 'Mastro fornaio', d: 'Resiste al calore e rimette in piedi.', s: { k: 1.02, cura: .0015 }, b: { hpx: .1, cura: .008 } },
    rame: { n: 'Pentole di rame', d: 'I colpi ci rimbalzano sopra.', s: { k: 1, dif: .014 }, b: { dif: .1, hpx: .08 } }, grattugia: { n: 'Grattugia', d: 'Chi ti tocca si fa male.', s: { k: .98, spine: .05, dif: .007 }, b: { spine: .35, dif: .04 } },
    crosta: { n: 'Crosta croccante', d: 'Spessa, dorata, durissima da mordere.', s: { k: 1.35 }, b: { hpx: .26 } }, mozzarella: { n: 'Cavaliere di mozzarella', d: 'La super arriva molto prima.', s: { k: 1, sup: .03 }, b: { sup: .35, hpx: .06 } },
    basilico: { n: 'Custode del basilico', d: 'Abilità sempre pronte.', s: { k: .96, ric: .018 }, b: { ric: .13, cura: .004 } }, acciuga: { n: 'Squame di acciuga', d: 'Veloce e tagliente.', s: { k: .95, vel: .014, crit: .01 }, b: { vel: .1, crit: .07 } },
    vesuvio: { n: 'Vesuvio', d: 'Brucia chi ti sta davanti.', s: { k: .92, atk: 3 }, b: { atkx: .18, crit: .03 } }, imperiale: { n: 'Imperiale', d: 'Bravo in tutto, come un vero imperatore.', s: { k: 1.1, atk: 1.6 }, b: { atkx: .1, hpx: .12 } }
  };
  const NOMI = {
    e: { cartone: 'Elmo scatola', fornaio: 'Toque corazzata', rame: 'Pentola con le corna', grattugia: 'Scolapasta chiodato', crosta: 'Elmo pagnotta', mozzarella: 'Elmo fiordilatte', basilico: 'Corona di foglie', acciuga: 'Elmo pinna', vesuvio: 'Elmo cratere', imperiale: 'Elmo imperiale' },
    c: { cartone: 'Corazza di cartone', fornaio: 'Grembiule da battaglia', rame: 'Corazza di rame', grattugia: 'Corazza grattugia', crosta: 'Corazza di crosta', mozzarella: 'Corazza fiordilatte', basilico: 'Corazza di foglie', acciuga: 'Corazza di squame', vesuvio: 'Corazza di lava', imperiale: 'Corazza imperiale' },
    g: { cartone: 'Guanti di cartone', fornaio: 'Guanti da forno', rame: 'Guanti di rame', grattugia: 'Guanti chiodati', crosta: 'Guanti di crosta', mozzarella: 'Guanti fiordilatte', basilico: 'Guanti di foglie', acciuga: 'Guanti di squame', vesuvio: 'Guanti di lava', imperiale: 'Guanti imperiali' },
    s: { cartone: 'Stivali di cartone', fornaio: 'Stivali infarinati', rame: 'Stivali di rame', grattugia: 'Stivali chiodati', crosta: 'Stivali di crosta', mozzarella: 'Stivali fiordilatte', basilico: 'Stivali di foglie', acciuga: 'Stivali pinna', vesuvio: 'Stivali di lava', imperiale: 'Stivali imperiali' }
  }, BASE = { e: ['elmo', { hp: 86 }], c: ['corazza', { hp: 128, dif: .03 }], g: ['guanti', { hp: 30, atk: 4 }], s: ['stivali', { hp: 50, vel: .018 }] };
  const OG = { ...ARMI }; for (const l in NOMI) for (const k in G.COMPLETI) { const q = G.COMPLETI[k], o = { p: BASE[l][0], n: NOMI[l][k], set: k, ...BASE[l][1] }; for (const x in q.s) if (x === 'k') o.hp = Math.round(o.hp * q.s.k); else o[x] = (o[x] || 0) + q.s[x]; OG[l + '_' + k] = o; }
  Object.assign(OG, {
    a_aglio: { p: 'amuleto', n: "Collana d'aglio", cura: .006, hp: 40 }, a_basilico: { p: 'amuleto', n: 'Ciondolo basilico', ric: .06, hp: 30 }, a_mozzarella: { p: 'amuleto', n: 'Anello di mozzarella', vel: .06, hp: 50 }, a_peperoncino: { p: 'amuleto', n: 'Ciondolo ardente', crit: .07, atk: 4 },
    a_oliva: { p: 'amuleto', n: "Anello d'oliva", spine: .18, hp: 60 }, a_tartufo: { p: 'amuleto', n: 'Ciondolo al tartufo', atk: 9 }, a_pomodoro: { p: 'amuleto', n: 'Cuore di pomodoro', hp: 115 }, a_grana: { p: 'amuleto', n: 'Medaglia di grana', sup: .16, hp: 35 }
  }); G.OG = OG; G.ARMIK = Object.keys(ARMI);
  const SPEC = { diavola: ['magia', 'mischia'], formaggi: ['mischia', 'media'], capricciosa: ['distanza', 'magia'], napoli: ['media', 'distanza'], ortolana: ['magia', 'distanza'], hawaiana: ['distanza', 'mischia'], americana: ['distanza', 'media'] }, PARTE = { formaggi: 'pecorino', ortolana: 'bastone', capricciosa: 'arco' };
  for (const k in SPEC) { G.IMPERI[k].spec = SPEC[k]; if (PARTE[k]) G.IMPERI[k].arma = PARTE[k]; }
  G.bonusArma = (imp, arma) => { const t = ARMI[arma]?.tipo, s = SPEC[imp]; return t === s[0] ? PRIMO : t === s[1] ? SECONDO : 0; };

  /* ---------- completi ---------- */
  G.STAT.atkx = 'Attacco'; G.STAT.hpx = 'Vita'; const QUOTA = [0, 0, .4, .65, 1];
  G.pezziSet = (eq = G.S.eq) => { const n = {}; Object.values(eq).forEach(id => { const o = G.ogg(id), k = o && OG[o.t]?.set; if (k) n[k] = (n[k] || 0) + 1; }); return n; };
  G.bonusSet = (k, n) => { const q = QUOTA[Math.min(4, n)], b = {}; if (q) for (const x in G.COMPLETI[k].b) b[x] = G.COMPLETI[k].b[x] * q; return b; };
  G.diceSet = (k, n) => Object.entries(G.bonusSet(k, n)).map(([x, v]) => `${T(G.STAT[x])} +${v * 100 < 2 ? (v * 100).toFixed(1).replace('.0', '').replace('.', ',') : Math.round(v * 100)}%`).join(', ');
  /* i pezzi di armatura che si vedono addosso al comandante in 3D (si possono nascondere) */
  G.vestito = () => { const S = G.S, q = {}; if (S.nudo) return q; for (const p of ['elmo', 'corazza', 'guanti', 'stivali']) { const o = G.ogg(S.eq[p]); if (o) q[p] = o.t; } return q; };
  const sommaSet = s => { const n = G.pezziSet(); let ax = 0, hx = 0; for (const k in n) { const b = G.bonusSet(k, n[k]); for (const x in b) if (x === 'atkx') ax += b[x]; else if (x === 'hpx') hx += b[x]; else s[x] = (s[x] || 0) + b[x]; } return [ax, hx]; };
  G.eroe = () => {
    const S = G.S, I = G.IMPERI[S.imp], s = { atk: 34, hp: 620, dif: 0, vel: 0, ric: 0, crit: .05, cura: 0, sup: 0, spine: 0 }, k = Math.pow(1.058, S.liv - 1); G.indossati().forEach(o => { const q = G.statOgg(o); for (const x in q) s[x] += q[x]; }); const [ax, hx] = sommaSet(s), a = G.ogg(S.eq.arma), [qh, qa, qv] = I.st; s.arma = a ? a.t : I.arma; const pr = G.bonusArma(S.imp, s.arma); s.pref = pr >= PRIMO;
    s.atk *= k * (1 + G.bonus('eroe_a')) * (1 + pr) * (1 + ax) * qa; s.hp *= k * (1 + G.bonus('eroe_v')) * (1 + hx) * qh; s.vel += qv - 1; s.dif = Math.min(.6, s.dif); s.ric = Math.min(.6, s.ric + G.bonus('ricarica')); s.atk = Math.round(s.atk); s.hp = Math.round(s.hp); return s;
  };
  /* il meglio: parte da quello che si indossa e da ogni completo, migliora un posto alla volta e tiene la combinazione più forte */
  G.meglio = () => {
    const S = G.S, prima = JSON.stringify(S.eq), vale = () => { const e = G.eroe(); return G.potDa(e) * (1 + e.ric * .5 + e.vel * .4 + e.cura * 6 + e.sup * .4 + e.spine * .2); }, M = {}; for (const o of S.inv) { const k = o.t, v = o.r * 100 + o.l, s = G.RARE[o.r][2] * (1 + .11 * (o.l - 1)); if (!M[k] || s > M[k][0] || s === M[k][0] && v > M[k][2]) M[k] = [s, o, v]; }
    const L = Object.values(M).map(x => x[1]), P = Object.keys(G.POSTI), di = p => L.filter(o => OG[o.t].p === p), semi = [{ ...S.eq }, ...Object.keys(G.COMPLETI).map(k => { const e = { ...S.eq }; L.forEach(o => { if (OG[o.t].set === k) e[OG[o.t].p] = o.id; }); return e; })]; let mx = -1, top = S.eq;
    for (const seme of semi) { S.eq = { ...seme }; let v = vale(), su = true, giri = 0; while (su && giri++ < 4) { su = false; for (const p of P) for (const o of di(p)) { if (S.eq[p] === o.id) continue; const old = S.eq[p]; S.eq[p] = o.id; const w = vale(); if (w > v + 1e-6) { v = w; su = true; } else if (old == null) delete S.eq[p]; else S.eq[p] = old; } } if (v > mx + 1e-6) { mx = v; top = S.eq; } }
    S.eq = top; G.salva(); return JSON.stringify(S.eq) !== prima;
  };
  /* un pezzo d'armatura si può rifare con il disegno di un altro completo */
  G.costoRifai = o => G.tutto() ? 0 : Math.round([60, 170, 420, 950][o.r] * (1 + .12 * (o.l - 1))); G.rifai = (o, k) => { const S = G.S, c = G.costoRifai(o), l = o.t[0]; if (!OG[o.t]?.set || OG[o.t].set === k || !G.COMPLETI[k]) return 'no'; if (S.ris.s < c) return 'ris'; S.ris.s -= c; o.t = l + '_' + k; G.salva(); return ''; };
  /* nuovi oggetti: metà delle volte un pezzo di un completo già cominciato, così si riescono a finire */
  G.nuovoOgg = (r, p) => { const S = G.S, z = Math.random(); let L = Object.keys(OG).filter(k => !p || OG[k].p === p); if (!p) { const q = z < .24 ? 'arma' : z < .34 ? 'amuleto' : ''; L = L.filter(k => q ? OG[k].p === q : OG[k].set); if (!q && Math.random() < .5) { const n = G.pezziSet(), K = Object.keys(n).sort((a, b) => n[b] - n[a]), ho = new Set(S.inv.filter(o => o.r >= r).map(o => o.t)), M = L.filter(k => OG[k].set === K[0] && !ho.has(k)); if (M.length) L = M; } } const o = { id: S.nog++, t: pick(L), r, l: 1, nuovo: 1 }; S.inv.push(o); return o; };
  /* oggetti delle versioni prima: entrano nei completi, e chi aveva elmo e armatura riceve guanti e stivali uguali */
  const VEC = { e_scolapasta: 'e_grattugia', e_cuoco: 'e_fornaio', e_pentola: 'e_rame', e_alloro: 'e_imperiale', c_grembiule: 'c_fornaio' };
  G.oggVecchi = S => { if (S.cor) return; S.cor = 1; S.inv.forEach(o => { if (VEC[o.t]) o.t = VEC[o.t]; }); S.inv = S.inv.filter(o => OG[o.t]); for (const p in S.eq) if (!S.inv.some(o => o.id === S.eq[p])) delete S.eq[p]; for (const [da, a, l] of [['elmo', 'guanti', 'g'], ['corazza', 'stivali', 's']]) { const o = S.inv.find(x => x.id === S.eq[da]); if (!o || S.eq[a]) continue; const n = { id: S.nog++, t: l + '_' + OG[o.t].set, r: o.r, l: o.l, nuovo: 1 }; S.inv.push(n); S.eq[a] = n.id; } };
})();
