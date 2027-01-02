/* Rise of Pizza - Mastro Lievito: si presenta, fa girare lo schermo, fa costruire i primi edifici e spiega ogni edificio nuovo.
   Mentre spiega si tocca solo quello che indica la mano: niente salta, niente chiudi. Dopo resta a dare consigli, e quelli si chiudono */
(() => {
  const G = RP, FINE = 14; // dopo questo obiettivo si cammina da soli
  const MANO = '<svg viewBox="0 0 64 82" aria-hidden="true"><path d="M23 42V13a7.500 7.500 0 0115 0v20l12.500 3.600c5 1.500 7.500 5 6.500 10.400l-4 19c-1.200 6-4.500 9-10.500 9H31c-4.500 0-7.500-1.600-10-5.400L8 50.500c-3.400-5.400 3-11.600 8.300-7.800z" fill="#fff8ea" stroke="#3a1408" stroke-width="5" stroke-linejoin="round"/><path d="M38 47v8M46 49v7" stroke="#e0b98a" stroke-width="4" stroke-linecap="round"/></svg>';
  const faccia = () => Art.src('r:c_impasto');

  /* ---------- discorso grande: un foglio alla volta, si tocca per andare avanti ---------- */
  function parla(host, P, poi, o = {}) {
    const d = document.createElement('div'); d.className = 'rparla'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', T('Mastro Lievito'));
    d.innerHTML = `<div class="rpf"><img src="${faccia()}" alt=""></div><div class="rfum"><b>${T('Mastro Lievito')}</b><p aria-live="polite"></p><footer>${P.length > 1 ? `<span class="rpal">${P.map(() => '<i></i>').join('')}</span>` : '<span></span>'}<button class="btn giallo basso"></button></footer></div>`;
    host.append(d); const p = $('p', d), ok = $('.btn', d), f = $('.rpf', d); let i = -1, n = 0, tm = 0, tx = '';
    const scrivi = () => { p.innerHTML = `${esc(tx.slice(0, n))}<span>${esc(tx.slice(n))}</span>`; }, finito = () => n >= tx.length;
    const chiudi = () => { clearInterval(tm); d.classList.add('via'); setTimeout(() => d.remove(), 220); poi?.(); };
    const avanti = () => { if (i >= 0 && !finito()) { n = tx.length; clearInterval(tm); scrivi(); return; } if (++i >= P.length) return chiudi(); tx = P[i]; n = CALMO() ? tx.length : 0; $$('.rpal i', d).forEach((x, j) => x.classList.toggle('su', j === i)); ok.textContent = i === P.length - 1 ? o.ok || T('Andiamo!') : T('Avanti'); scrivi(); Suono('pop'); f.classList.remove('salta'); void f.offsetWidth; f.classList.add('salta'); clearInterval(tm); if (n < tx.length) tm = setInterval(() => { if (!d.isConnected) return clearInterval(tm); n = Math.min(tx.length, n + 2); scrivi(); if (finito()) clearInterval(tm); }, 34); };
    d.addEventListener('click', e => { e.stopPropagation(); vibra(6); avanti(); }); d.addEventListener('pointerdown', e => e.stopPropagation()); avanti(); return d;
  }

  /* due telefoni, uno in piedi e uno sdraiato: si sceglie toccandone uno */
  function scegliVerso(host, testo, poi) {
    const d = document.createElement('div'); d.className = 'rparla'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', T('Mastro Lievito'));
    d.innerHTML = `<div class="rpf salta"><img src="${faccia()}" alt=""></div><div class="rfum"><b>${T('Mastro Lievito')}</b><p class="corto">${testo}</p><div class="rversi">${[['v', T('Verticale')], ['o', T('Orizzontale')]].map(([k, n]) => `<button data-verso="${k}"><i class="rtel ${k}"></i>${n}</button>`).join('')}</div></div>`;
    host.append(d); Suono('pop'); d.addEventListener('pointerdown', e => e.stopPropagation()); d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-verso]'); if (!b) return; Suono('giusto'); vibra(15); d.classList.add('via'); setTimeout(() => d.remove(), 220); poi(b.dataset.verso); }); return d;
  }

  /* ---------- cosa dire in ogni momento: guarda l'obiettivo e che cosa c'è sullo schermo ---------- */
  const CHIEDI = {
    mulino: 'Senza farina non si impasta niente. Tocca Costruisci: facciamo un Mulino!', serra: 'E il sugo? Ci serve una Serra piena di pomodori.', caseificio: 'Farina e pomodoro ci sono. Manca la mozzarella: serve un Caseificio!', caserma: 'Un regno senza soldati dura poco. Costruisci la Caserma.',
    campo: 'I soldati devono pur dormire: serve un Accampamento.', portale: 'Questo mi piace: il Portale dei boss. Da lì si entra nelle arene!', accademia: "Con l'Accademia studi ricette che migliorano tutto il regno.", fucina: 'La Fucina serve a potenziare armi e armature del comandante.', fontana: "La Fontana regala basilico d'oro ogni giorno: è l'unico modo per averlo spesso."
    , palcomat: 'Un re vuole trasferirsi qui: costruiamogli un palco come si deve.'
  }, LAVORO = { mulino: 'Ci penso io: due martellate e le pale girano!', serra: 'Monto i vetri. Non respirare troppo forte.', caseificio: 'Un attimo: questa mozzarella non si fila da sola.', caserma: 'Mura spesse come la crosta. Ci siamo quasi!', campo: 'Pianto le tende. Comode, eh?', portale: 'Se senti squittire, è tutto normale.' };
  const visto = k => { const S = G.S; S.gp = S.gp || {}; if (S.gp[k]) return true; S.gp[k] = 1; G.salva(); return false; };

  function consiglio(h, base, scena) {
    const S = G.S, m = G.MIS[S.mis], el = s => { const e = $(s, h); return e && e.getClientRects().length && !e.disabled ? e : null; }; if (!m) return null; const va = m[4], k = m[5], pan = $('.rpan', h), fin = pan && !pan.hidden ? pan.dataset.n : '', ok = G.missione().ok;
    const nav = (q, t) => ({ t, b: el(`.rnav [data-r="${q}"]`) }), chiudi = t => ({ t, b: el('.rpan .rx') }), edif = e => () => base.suEd(e);
    if (scena) {
      if (scena.passo && !S.cont.vinti) return scena.passo(el);
      if (!scena.punta) return null; if (ok && va === 'mappa') return { t: T('Obiettivo fatto! Torna al regno e prendi il premio.'), b: el('[data-esci]') }; if (va !== 'mappa' && S.gu !== 'via') return null;
      const a = el('[data-att]'), lib = va !== 'mappa' || S.cont.vinti ? 1 : 0; return el('.risola.su') && a ? { t: T('Bella scelta. Adesso tocca Attacca!'), b: a, lib } : { t: T("Scegli un'isola di livello basso: per iniziare basta e avanza."), b: () => scena.punta(), porta: () => scena.porta(), lib };
    }
    if (ok) return fin ? chiudi(T('Fatto! Chiudi pure.')) : { t: T('Obiettivo fatto! Tocca qui e prendi il premio.'), b: el('.rmis') };
    if (base.posa) return { t: T('Qui va bene? Trascinalo se vuoi, poi tocca Conferma.'), b: el('[data-r="posasi"]'), anche: '.rcanvas' };
    if (va === 'costruisci') {
      const c = G.di(k)[0]; if (c?.fine) return { t: T(LAVORO[k] || 'Ci penso io, torno subito!') };
      if (k === 'serra' && !S.cont.racc) { const e = G.di('mulino')[0]; if (e && !e.fine && G.pronto(e) >= 20) return fin ? chiudi(T('Guarda il Mulino: la farina è pronta.')) : { t: T('Il Mulino macina da solo. Tocca il sacchetto qui sopra per prendere la farina.'), b: edif(e), vai: e }; }
      if (k === 'accademia' || k === 'fucina') if (G.massimo(k) < 1) return { t: T('Prima porta il Gran Forno al livello 2.'), b: edif(G.di('forno')[0]) };
      if (G.ED[k].vice && G.massimo(k) < 1) return { t: T('Serve il Gran Forno al livello {n}', { n: G.VICE[G.ED[k].vice].th }), b: edif(G.di('forno')[0]) };
      if (G.occupati() >= G.costruttori()) return { t: T('I costruttori sono tutti al lavoro. Un attimo di pazienza.') };
      if (!G.puo(G.costoNuovo(k))) { const e = S.ed.find(x => G.ED[x.k].r && !x.fine && G.pronto(x) >= 20); return e && !fin ? { t: T('Ci mancano risorse. Raccogli quello che è pronto!'), b: edif(e), vai: e } : !fin && S.cont.vinti ? { ...nav('apri:attacca', T('Ci mancano risorse: andiamo a prendercele sulle isole!')), lib: 1 } : { t: T('Ci mancano risorse. Gli edifici le producono anche quando sei via.') }; }
      if (fin === T('Costruisci')) return { t: T('Eccolo: {n}. Toccalo!', { n: T(G.ED[k].n) }), b: el(`[data-r="nuovo:${k}"]`) }; return fin ? chiudi(T('Chiudi qui, che abbiamo da fare.')) : nav('apri:costruisci', T(CHIEDI[k]));
    }
    if (va === 'base' && /alber/i.test(m[0])) { if (S.taglio.length) return { t: T("Largo! Ogni albero in meno è un pezzo di regno in più.") }; if (fin) return chiudi(T('Chiudi qui, che abbiamo da fare.')); const a = el('.raz.su [data-r^="taglia:"]'); if (a) return { t: T('Tocca Togli: ci guadagni pure qualche ingrediente.'), b: a }; const q = base.alberoVicino(); return q && { t: T('Ora facciamo spazio. Tocca questo albero.'), b: () => base.suAlb(...q), vaiA: q }; }
    if (va === 'vice') return fin && /comandante/i.test(fin) ? null : fin === T(G.VICE.mattarello.n) ? { t: T('Allena per farlo crescere, oppure prova la difesa del regno.'), b: el('[data-r^="viceallena:"]') } : fin ? null : nav('apri:comandante', T('I vice comandanti sono in Comandante, sotto Vice.'));
    if (va === 'terre') return fin ? null : { t: T('Il regno può crescere: tocca qui e guarda le isole in vendita.'), b: el('.rlato [data-r="apri:terre"]') };
    const debole = va === 'boss' && G.potenza() < G.sfida(G.BO.find(x => !S.boss[x]) || 'ratto', 0).cons * .8; if (fin === T('Attacca') && (va === 'base' || va === 'costruisci' || debole)) return { t: T('Scegli Isole nemiche: si salpa!'), b: el('[data-r="mappa"]'), lib: 1 };
    if (va === 'base' && !G.di('forno')[0].fine && !G.puo(G.costoEd('forno', G.th() + 1)) && !fin) { const e = S.ed.find(x => G.ED[x.k].r && !x.fine && G.pronto(x) >= 20); return e ? { t: T('Ci mancano risorse. Raccogli quello che è pronto!'), b: edif(e), vai: e } : { ...nav('apri:attacca', T('Per il Gran Forno servono più risorse: il bottino delle isole è la strada più veloce!')), lib: 1 }; }
    if (va === 'base') { const e = G.di('forno')[0], a = el('.raz.su .verde[data-r="info:' + e.id + '"]') || el(`[data-r="migliora:${e.id}"]`); return e.fine ? fin ? null : { t: T('Il Gran Forno cresce: ci vuole un po\'. Intanto attacca altre isole, oppure torna più tardi.'), b: el('.rnav [data-r="apri:attacca"]'), lib: 1 } : a ? { t: T('Tocca Migliora: se mancano risorse, raccoglile dagli edifici.'), b: a } : fin ? S.gu === 'via' ? chiudi(T('Chiudi qui, che abbiamo da fare.')) : null : { t: T('Tocca il Gran Forno e miglioralo: sblocca nuovi edifici.'), b: edif(e) }; }
    if (va === 'truppe') { const c = S.coda.reduce((a, x) => a + x.n, 0), ba = (S.cont.tr || 0) + c >= m[2]; if (!G.liv('caserma')) return { t: T('Un regno senza soldati dura poco. Costruisci la Caserma.') }; if (ba) { return fin ? chiudi(T('Si stanno allenando. Chiudi pure, finiscono da soli.')) : { t: T('Le truppe si stanno allenando: un attimo e sono pronte.') }; } return fin === T('Truppe') ? { t: T('Tocca +5 due volte: il Fante Pomodoro costa poco ed è coraggioso.'), b: el('[data-r="addestra:fante:5"]') } : fin ? chiudi(T('Chiudi qui, che abbiamo da fare.')) : nav('apri:truppe', T('Adesso i soldati. Apri Truppe e addestrane otto.')); }
    if (va === 'mappa' && !S.cont.vinti && !Object.values(S.tr).some(n => n > 0) && (S.coda.length || S.ris.p >= 200)) { if (S.coda.length) return fin ? chiudi(T('Si stanno allenando. Chiudi pure, finiscono da soli.')) : { t: T('Le truppe si stanno allenando: un attimo e sono pronte.') }; return fin === T('Truppe') ? { t: T("Le truppe sono finite: tocca +5 e rifacciamo l'esercito."), b: el('[data-r="addestra:fante:5"]') } : fin ? chiudi(T('Chiudi qui, che abbiamo da fare.')) : nav('apri:truppe', T("Le truppe sono finite: apri Truppe e rifacciamo l'esercito.")); }
    if (va === 'mappa' && /comandante/.test(m[0]) && !fin) return { ...nav('apri:attacca', T('Il comandante sale di livello combattendo: conquista altre isole!')), lib: 1 };
    if (debole && !fin) return { ...nav('apri:attacca', T('Quel boss è più forte di noi. Attacca le isole e potenzia le armi, poi torniamo.')), lib: 1 };
    if (va === 'mappa' || va === 'boss') { const b = G.BO.find(x => !S.boss[x]) || 'ratto'; const lib = (va === 'mappa' ? S.cont.vinti : S.cont.sfide) ? 1 : 0; if (fin === T('Attacca')) return va === 'mappa' ? { t: T('Scegli Isole nemiche: si salpa!'), b: el('[data-r="mappa"]'), lib } : { t: T("Entra nell'Arena dei boss."), b: el('.rpan [data-r="apri:boss"]'), lib }; if (fin === T('Arena dei boss')) return va === 'boss' ? { t: T('Eccolo lì. Toccalo e fagli vedere chi comanda!'), b: el(`[data-r="boss:${b}:0"]`), lib } : chiudi(T('Chiudi qui, che abbiamo da fare.')); return fin ? va === 'mappa' && !S.cont.vinti ? chiudi(T('Chiudi qui, che abbiamo da fare.')) : null : { ...nav('apri:attacca', va === 'mappa' ? T("L'esercito è pronto. Tocca Attacca e andiamo a prenderci un bottino!") : T('I boss ti aspettano. Tocca Attacca e mandaci il comandante!')), lib }; }
    if (va === 'ricerca') return fin === T('Ricerca') ? { t: T("Scegli una ricerca: l'Accademia ne fa una alla volta.") } : fin ? null : G.di('accademia')[0] ? { t: T("Tocca l'Accademia, poi Ricerca."), b: el('.raz.su [data-r="apri:ricerca"]') || edif(G.di('accademia')[0]) } : null;
    if (va === 'clan') return fin ? null : nav('apri:clan', T('Entra in un clan: ti aiuta a costruire e ti manda rinforzi.')); if (va === 'eroe' && !fin && S.ris.s < G.costoOgg(G.ogg(S.eq.arma) || { l: 1, r: 0 })) return { ...nav('apri:attacca', T('Per potenziare servono spezie: si vincono sulle isole.')), lib: 1 }; if (va === 'eroe') { const o = el('[data-r^="potogg:"]'); return o ? { t: T('Tocca Potenzia: costa qualche spezia.'), b: o } : fin && /comandante/.test(fin) ? { t: T("Tocca l'arma che indossi."), b: el(`.rinv [data-r="ogg:${S.eq.arma}"]`) } : fin ? null : nav('apri:comandante', T('Apri Comandante, scegli un oggetto e potenzialo con le spezie.')); } return null;
  }

  /* ---------- lezione di un edificio appena finito: lo si tocca, si apre la sua scheda, la si chiude ---------- */
  function lezione(h, base, Z) {
    const S = G.S, L = G.LEZIONI[Z.e.k], e = S.ed.includes(Z.e) ? Z.e : S.ed.find(x => x.id === Z.e.id && x.k === Z.e.k), pan = $('.rpan', h), fin = pan && !pan.hidden, el = q => { const x = $(q, h); return x && x.getClientRects().length && !x.disabled ? x : null; }; if (!e || Z.basta) return 'fine';
    if (L.racc) { if ((S.cont.racc || 0) > Z.racc || G.pronto(e) < 20) return 'fine'; return fin ? { t: T('Chiudi qui, che abbiamo da fare.'), b: el('.rpan .rx') } : { t: T('Il sacchetto qui sopra è pieno: toccalo e raccogli!'), b: () => base.suEd(e), vai: e, ed: e }; }
    const r = L.r.replace('#', e.id), b = el(`.raz.su [data-r="${r}"]:not(.verde), .raz.su .verde[data-r^="apri:"][data-r="${r}"]`); if (!L.p && Z.ok && Date.now() - Z.ok > 500) return 'fine';
    if (Z.ok && !fin && Z.vista) return 'fine'; if (Z.ok && fin) { Z.vista = 1; return { t: T(L.p), b: el('.rpan .rx'), calma: 1 }; } if (fin) return { t: T('Chiudi qui, che abbiamo da fare.'), b: el('.rpan .rx') };
    if (Z.ok && Date.now() - Z.ok > 900) Z.ok = 0; return b ? { t: T(L.t), b, usa: () => { Z.ok = Date.now(); } } : { t: T('Tocca questo edificio: {n}.', { n: T(G.ED[e.k].n) }), b: () => base.suEd(e), vai: e, ed: e };
  }

  /* ---------- fumetto piccolo, alone e mano che indica ---------- */
  G.Guida = (h, o) => {
    let S = G.S; const box = document.createElement('div'); box.className = 'rgui'; box.hidden = true; box.innerHTML = `<button class="rgf" data-r="guida" aria-label="${T('Mastro Lievito')}"><img src="${faccia()}" alt=""></button><p role="status"></p><button class="rgx" aria-label="${T('Chiudi')}">${IC.x}</button>`;
    const luce = document.createElement('i'), mano = document.createElement('i'); luce.className = 'rluc'; mano.className = 'rdito'; mano.innerHTML = MANO; luce.hidden = mano.hidden = true; h.append(luce, mano, box); const p = $('p', box); let viva = true, tx = '', cur = null, ch = null, tm = 0, parlo = 0, ris = 0, Y = null, sc = null, Z = null, zona = null, libero = 0, colpi = 0, giu = null, trema = 0;
    if (S.gu === 'no') S.gu = S.mis < FINE ? 'via' : 'fine'; // saltare non si può più: chi lo aveva fatto riprende da dove era
    const via = () => S.gu === 'via', attiva = () => via() || ch === S.mis, di = (P, poi, x) => { parlo++; nasconde(); return parla(h, P.map(t => T(t)), () => { parlo--; poi?.(); }, x); };
    const nasconde = () => { box.hidden = luce.hidden = mano.hidden = true; tx = ''; cur = null; zona = null; }, obbliga = () => !!cur && !cur.lib && !parlo && !box.hidden && (via() || !!Z) && performance.now() > libero;
    $('.rgx', box).onclick = e => { e.stopPropagation(); Suono('tap'); ch = null; nasconde(); };

    /* ---------- mentre spiega si tocca solo il bersaglio ---------- */
    const dentroB = (e, q) => { const b = cur.b; if (typeof b === 'function') { if (!zona || !e.target.closest('canvas')) return false; const H = h.getBoundingClientRect(), x = e.clientX - H.left, y = e.clientY - H.top, cx = (zona.l + zona.r) / 2, cy = (zona.t + zona.b) / 2; return Math.hypot(x - cx, y - cy) < Math.max(34, (zona.r - zona.l) / 2 * 1.3) * (q || 1); } return !!b?.contains?.(e.target); };
    function ferma(e) {
      if (!viva || !obbliga()) return; const t = e.target; if (t.closest('.rparla,.rbaule,.rfine,[data-vai]') || cur.anche && t.closest(cur.anche)) return;
      if (e.type === 'click' && giu && performance.now() - giu.q < 1600 && (giu.t === t || giu.t.contains(t) || t.contains(giu.t))) { giu = null; return; } // il dito era sceso sul bersaglio giusto
      if (!zona && typeof cur.b === 'function' || !cur.b) return; if (dentroB(e)) { if (e.type === 'pointerdown' || e.type === 'click' && !e.detail) { giu = { t, q: performance.now() }; cur.usa?.(); if (++colpi >= (cur.tanti || 9)) { libero = performance.now() + 12000; colpi = 0; if (Z) Z.basta = 1; } } return; }
      e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault(); if (e.type !== 'pointerdown' || performance.now() - trema < 350) return; trema = performance.now(); Suono('tic'); vibra(12); for (const x of [box, luce, mano]) { x.classList.remove('insiste'); void x.offsetWidth; x.classList.add('insiste'); }
    }
    for (const k of ['pointerdown', 'mousedown', 'click', 'dblclick', 'contextmenu']) h.addEventListener(k, ferma, true);

    /* ---------- girare lo schermo: lo si prova in tutti e due i versi, poi si sceglie ---------- */
    function gira(poi) {
      const m0 = Schermo.modo, m1 = m0 === 'v' ? 'o' : 'v', aspetta = fn => { parlo++; setTimeout(() => { parlo--; if (viva) fn(); }, Schermo.puoGirare ? 1700 : 450); };
      di([S.gv0 ? 'Capo, adesso il gioco si può girare! Si gioca in verticale o in orizzontale, anche sul tablet.' : 'Prima cosa: si può giocare in verticale o in orizzontale, come ti trovi meglio. Provali tutti e due!'], () => {
        Schermo.scegli(m1); aspetta(() => di([m1 === 'o' ? 'Ecco, in orizzontale! Gira il telefono: il regno si vede più largo e le schede si aprono di lato.' : 'Ecco, in verticale! Si gioca con una mano sola e le schede si aprono dal basso.'], () => {
          Schermo.scegli(m0); aspetta(() => { parlo++; scegliVerso(h, T('Allora, come preferisci giocare?'), k => { parlo--; Schermo.scegli(k); S.gv = 1; delete S.gv0; G.salva(); aspetta(() => di(['Fatto! Se cambi idea tocca il tuo comandante in alto a sinistra: trovi il verso dello schermo tra i dati del regno.'], poi)); }); });
        }, { ok: m0 === 'v' ? T('Torna in verticale') : T('Torna in orizzontale') }));
      }, { ok: m1 === 'o' ? T('Prova in orizzontale') : T('Prova in verticale') });
    }
    function inizio() {
      if (S.gu) { if (!S.gv) S.gv0 = 1; if (!S.nov) return; return di(['Capo, qui è cambiato tutto! Il tuo comandante ora ha quattro abilità solo sue, e i boss hanno quattro difficoltà: si aprono una alla volta.', 'Intorno al regno ci sono isole sommerse da comprare, e il mare non finisce più: più vai lontano, più le isole sono forti.', "Il basilico d'oro è diventato raro: te ne restano al massimo dieci, poi uno al giorno dalla Fontana. Usalo bene!"], () => { delete S.nov; G.salva(); }); }
      delete S.nov; const nuovo = !S.mis && !S.cont.ed && S.ed.length < 4, su = () => { S.gu = S.mis < FINE ? 'via' : 'fine'; G.salva(); };
      if (!nuovo) return di(['Ehi, capo! Io sono Mastro Lievito, il nuovo capomastro del regno. Ho già fatto togliere un bel po\' di alberi: si respira!', 'Da oggi ti spiego gli obiettivi uno per uno. Se vuoi un consiglio, tocca la mia faccia in alto.'], su);
      di(['Benvenuto, capo! Io sono Mastro Lievito: tiro su regni da prima che la mozzarella filasse.', "L'Imperatore Surgelato vuole congelare tutte le pizze del mondo. Ci serve un regno forte, e lo costruiamo insieme."], () => gira(() => di(['Quello al centro è il tuo Gran Forno. Quando sale di livello, sblocca nuovi edifici. Ma adesso serve la farina!', 'Segui la mano: finché non hai imparato si tocca solo quello che indico io.'], su)));
    }

    const fermoB = () => { const b = o.base(), pan = $('.rpan', h); return b && !o.scena() && !b.posa && !b.pen && (!pan || pan.hidden); };
    function pensa() {
      const base = o.base(), scena = o.scena(); if (G.ospite) return nasconde(); if (G.S && G.S !== S) { S = G.S; Z = null; } if (!base || !S.gu || parlo || $('#foglio') || $('.rbaule,.rfine,.rentra', h) || h.classList.contains('entrando')) return nasconde();
      if (!S.gv && fermoB()) return gira(); if (!Z && S.gv && fermoB()) { const e = G.lezNuove()[0]; if (e) return comincia(e); }
      if (Z) { if (scena || base.posa || base.pen) return nasconde(); const c = lezione(h, base, Z); if (c === 'fine') { S.lez[Z.e.k] = 1; Z = null; G.salva(); Suono('giusto'); return nasconde(); } return mostra(c, base, scena); }
      if (!attiva()) return nasconde(); const m = G.missione();
      if (scena && via()) { if (scena.arena && !scena.squadra && !visto('arena')) { scena.pausa(true); di(['Pollice a sinistra: cammini. Pulsante rosso: il comandante colpisce e mira da solo.', 'I segni rossi per terra fanno male: esci subito! I pulsanti piccoli sono le abilità, la stella è la super.'], () => scena.pausa(false)); return; } if (scena.assalto && !visto('assalto')) { di(['Questa è l\'isola da conquistare. Le truppe sbarcano sul prato, lontano dagli edifici: ti faccio vedere dove.']); return; } }
      if (m?.ok && !scena && !base.posa && via()) { if (!ris) ris = G.ora(); else if (G.ora() - ris > 650) { ris = 0; const x = G.riscuoti(); Suono('moneta'); vibra(20); const r = h.getBoundingClientRect(); if ('fpmb'.includes(x.r)) o.vola(x.r, r.width / 2, r.height * .55, 6); else o.dico('+' + G.num(x.q) + ' ' + T('Spezie').toLowerCase(), 'r:q_spezie'); o.battito(); if (S.mis >= FINE) di(['Che spettacolo! Sai costruire, attaccare e battere i boss: non mi servi più… cioè, non ti servo più!', "Da qui vai da solo. Torno quando finisci un edificio nuovo, e se vuoi un consiglio tocca la mia faccia in alto."], () => { S.gu = 'fine'; G.salva(); }); } return; } ris = 0;
      mostra(consiglio(h, base, scena), base, scena);
    }
    function mostra(c, base, scena) {
      if (!c) return nasconde(); const obb = via() || !!Z; box.classList.toggle('obb', obb);
      if (c.t !== tx) { tx = c.t; colpi = 0; p.textContent = c.t; box.hidden = false; box.classList.remove('su', 'insiste'); void box.offsetWidth; box.classList.add('su'); Suono('pop'); Y = null; sc = null; porta(c); } else if (fuori && c.b?.closest?.('.rnav') && h.classList.contains('conaz')) { if (ora() - fuori > (obb ? 500 : 2200)) { fuori = 0; o.libera(); } } else if (fuori && ora() - fuori > 700) { fuori = 0; porta(c); } cur = c; box.hidden = false;
    }
    /* un edificio nuovo di un tipo mai avuto: la telecamera ci va e si comincia */
    function comincia(e) {
      const L = G.LEZIONI[e.k]; Z = { e, racc: S.cont.racc || 0 }; o.libera(); if (L.racc) for (let i = 0; i < 9 && G.pronto(e) < 24; i++) e.tb -= 5 * 6e4; base2(e); Suono('livello'); vibra([20, 30, 40]); di(L.d.map(t => t.startsWith('v:') ? T('Il palco è finito: da oggi {n} vive qui!', { n: T(G.VICE[t.slice(2)].n) }) : t));
    }
    const base2 = e => { const b = o.base(), q = b.mondoEd(e); b.C.vai(q[0], q[1] + (Schermo.oriz ? -30 : 110) / Math.max(.9, b.C.z), Math.max(.9, b.C.z)); };
    /* se quello che indica è fuori dallo schermo, la telecamera ci torna */
    let fuori = 0, coperto = 0; const ora = () => performance.now(), porta = c => { if (c.porta) return c.porta(); const base = o.base(); if (!base || o.scena()) return; const q = c.vai ? base.mondoEd(c.vai) : c.vaiA ? G.iso(c.vaiA[0] * 2 + 1, c.vaiA[1] * 2 + 1) : null; if (q) base.C.vai(q[0], q[1] + (Schermo.oriz ? -30 : 60), Math.max(.8, base.C.z)); };
    /* ogni fotogramma: la mano segue il bersaglio e il fumetto non lo copre */
    let largo = 0; function segui() {
      if (!viva || !h.isConnected) return; requestAnimationFrame(segui); if (document.hidden) return; const ora = performance.now(); if (ora - tm > 220) { tm = ora; pensa(); } if (!cur || box.hidden) return; const H = h.getBoundingClientRect(), OR = Schermo.oriz; let r = null;
      if (typeof cur.b === 'function') { const q = cur.b(); if (q) r = { l: q[0] - q[2], r: q[0] + q[2], t: q[1] - q[2], b: q[1] + q[2], tondo: 1 }; } else if (cur.b?.isConnected) { const co = cur.b.closest('.rcorpo'); if (co && sc !== cur.b) { sc = cur.b; const a = cur.b.getBoundingClientRect(), z = co.getBoundingClientRect(); if (a.top < z.top || a.bottom > z.bottom - (OR ? 30 : 120)) co.scrollTop += a.top - z.top - 16; } const a = cur.b.getBoundingClientRect(); if (a.width) r = { l: a.left - H.left - 5, r: a.right - H.left + 5, t: a.top - H.top - 5, b: a.bottom - H.top + 5 }; }
      const pan = $('.rpan', h), fin = pan && !pan.hidden, scena = o.scena(), raz = $('.raz.su', h), libera = OR && fin ? H.width - $('.rfin', h).offsetWidth - 2 : 0; if (libera !== largo) { largo = libera; if (libera) box.style.setProperty('--wb', libera + 'px'); else box.style.removeProperty('--wb'); } const alto = fin ? 8 : OR ? 112 : scena ? 74 : 128, bh = box.offsetHeight, bw = box.offsetWidth; let y = H.height - bh - (fin ? 14 : raz ? raz.offsetHeight + 24 : scena ? OR ? 96 : 18 : OR ? 92 : 112), giuM = true, x = OR && !fin ? 14 : 10;
      const mz = r?.tondo ? [(r.l + r.r) / 2, (r.t + r.b) / 2] : null; if (r && (r.b < 0 || r.t > H.height || r.r < 0 || r.l > H.width || mz && (mz[0] < 24 || mz[0] > H.width - 24 || mz[1] < 24 || mz[1] > H.height - (scena?.punta ? 90 : 24)))) { r = null; if (!fuori) fuori = performance.now(); } else { fuori = 0; if (r?.tondo && (cur.vai || cur.vaiA) && !scena && (r.t < (OR ? 104 : 118) || r.b > H.height - (OR ? 86 : 104)) && ora - coperto > 2500) { coperto = ora; porta(cur); } } luce.hidden = mano.hidden = !r; zona = r;
      if (r) {
        const cx = clamp((r.l + r.r) / 2, 26, H.width - 26); giuM = r.b + 74 < H.height; const my = giuM ? r.b - 6 : r.t + 6; luce.style.cssText = `left:${r.l}px;top:${r.t}px;width:${r.r - r.l}px;height:${r.b - r.t}px`; luce.classList.toggle('cer', !!r.tondo); mano.style.transform = `translate(${cx}px,${my}px) rotate(${giuM ? 0 : 180}deg)`; const a = giuM ? r.t : r.t - 66, b = giuM ? r.b + 66 : r.b;
        if (OR) { const sx = 10, dx = H.width - bw - 10, copre = X => X < r.r + 34 && X + bw > r.l - 34 && y < b + 4 && y + bh > a - 4; if (fin) { const w = H.width - $('.rfin', h).offsetWidth; x = Math.max(6, Math.min(sx, w - bw)); } else if (copre(x)) { x = copre(sx) ? dx : sx; if (copre(x)) { x = sx; y = a - 8 - bh; if (y < 8) y = Math.min(b + 8, H.height - bh - 8); } } }
        else if (y < b + 4 && y + bh > a - 4) { y = a - 8 - bh; if (y < alto) { y = b + 8; if (y + bh > H.height - 8) y = alto; } }
      } else if (OR && fin) x = 6;
      if (Y == null || Math.abs(Y[0] - y) > .5 || Y[1] !== x) { Y = [y, x]; box.style.setProperty('--y', Math.round(y) + 'px'); box.style.setProperty('--x', Math.round(x) + 'px'); }
    }
    setTimeout(() => viva && inizio(), CALMO() ? 200 : 900); requestAnimationFrame(segui);
    return { chiama() { if (parlo || Z) return; if (!G.MIS[S.mis]) return di(['Questo regno è perfetto, capo. Io mi siedo, tu goditi la vista.']); if (!S.gu) return inizio(); ch = S.mis; tx = ''; Suono('tap'); pensa(); }, ferma() { viva = false; for (const k of ['pointerdown', 'mousedown', 'click', 'dblclick', 'contextmenu']) h.removeEventListener(k, ferma, true); box.remove(); luce.remove(); mano.remove(); }, get testo() { return box.hidden ? '' : tx; }, get cur() { return cur; }, get zona() { return zona; }, get obbliga() { return obbliga(); }, get parla() { return parlo; }, get lez() { return Z; }, get ed() { return obbliga() && cur.ed || null; } };
  };
})();
