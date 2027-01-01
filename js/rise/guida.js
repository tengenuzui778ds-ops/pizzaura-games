/* Rise of Pizza - Mastro Lievito: si presenta, fa costruire i primi edifici e resta a dare consigli */
(() => {
  const G = RP, FINE = 10; // dopo questo obiettivo si cammina da soli
  const MANO = '<svg viewBox="0 0 64 82" aria-hidden="true"><path d="M23 42V13a7.500 7.500 0 0115 0v20l12.500 3.600c5 1.500 7.500 5 6.500 10.400l-4 19c-1.200 6-4.500 9-10.500 9H31c-4.500 0-7.500-1.600-10-5.400L8 50.500c-3.400-5.400 3-11.600 8.300-7.800z" fill="#fff8ea" stroke="#3a1408" stroke-width="5" stroke-linejoin="round"/><path d="M38 47v8M46 49v7" stroke="#e0b98a" stroke-width="4" stroke-linecap="round"/></svg>';
  const faccia = () => Art.src('r:c_impasto');

  /* ---------- discorso grande: un foglio alla volta, si tocca per andare avanti ---------- */
  function parla(host, P, poi, o = {}) {
    const d = document.createElement('div'); d.className = 'rparla'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', T('Mastro Lievito'));
    d.innerHTML = `<div class="rpf"><img src="${faccia()}" alt=""></div><div class="rfum"><b>${T('Mastro Lievito')}</b><p aria-live="polite"></p><footer>${P.length > 1 ? `<span class="rpal">${P.map(() => '<i></i>').join('')}</span>` : '<span></span>'}${o.salta ? `<button class="rsalta">${T('Salta')}</button>` : ''}<button class="btn giallo basso"></button></footer></div>`;
    host.append(d); const p = $('p', d), ok = $('.btn', d), f = $('.rpf', d); let i = -1, n = 0, tm = 0, tx = '';
    const scrivi = () => { p.innerHTML = `${esc(tx.slice(0, n))}<span>${esc(tx.slice(n))}</span>`; }, finito = () => n >= tx.length;
    const chiudi = s => { clearInterval(tm); d.classList.add('via'); setTimeout(() => d.remove(), 220); poi?.(s); };
    const avanti = () => { if (i >= 0 && !finito()) { n = tx.length; clearInterval(tm); scrivi(); return; } if (++i >= P.length) return chiudi(false); tx = P[i]; n = CALMO() ? tx.length : 0; $$('.rpal i', d).forEach((x, j) => x.classList.toggle('su', j === i)); ok.textContent = i === P.length - 1 ? o.ok || T('Andiamo!') : T('Avanti'); scrivi(); Suono('pop'); f.classList.remove('salta'); void f.offsetWidth; f.classList.add('salta'); clearInterval(tm); if (n < tx.length) tm = setInterval(() => { if (!d.isConnected) return clearInterval(tm); n = Math.min(tx.length, n + 2); scrivi(); if (finito()) clearInterval(tm); }, 34); };
    d.addEventListener('click', e => { e.stopPropagation(); vibra(6); if (e.target.closest('.rsalta')) { Suono('tap'); return chiudi(true); } avanti(); }); d.addEventListener('pointerdown', e => e.stopPropagation()); avanti(); return d;
  }

  /* ---------- cosa dire in ogni momento: guarda l'obiettivo e che cosa c'è sullo schermo ---------- */
  const CHIEDI = {
    mulino: 'Senza farina non si impasta niente. Tocca Costruisci: facciamo un Mulino!', serra: 'E il sugo? Ci serve una Serra piena di pomodori.', caseificio: 'Farina e pomodoro ci sono. Manca la mozzarella: serve un Caseificio!', caserma: 'Un regno senza soldati dura poco. Costruisci la Caserma.',
    campo: 'I soldati devono pur dormire: serve un Accampamento.', portale: 'Questo mi piace: il Portale dei boss. Da lì si entra nelle arene!', accademia: "Con l'Accademia studi ricette che migliorano tutto il regno.", fucina: 'La Fucina serve a potenziare armi e armature del comandante.'
  }, LAVORO = { mulino: 'Ci penso io: due martellate e le pale girano!', serra: 'Monto i vetri. Non respirare troppo forte.', caseificio: 'Un attimo: questa mozzarella non si fila da sola.', caserma: 'Mura spesse come la crosta. Ci siamo quasi!', campo: 'Pianto le tende. Comode, eh?', portale: 'Se senti squittire, è tutto normale.' };
  const visto = k => { const S = G.S; S.gp = S.gp || {}; if (S.gp[k]) return true; S.gp[k] = 1; G.salva(); return false; };

  function consiglio(h, base, scena) {
    const S = G.S, m = G.MIS[S.mis], el = s => { const e = $(s, h); return e && e.getClientRects().length && !e.disabled ? e : null; }; if (!m) return null; const va = m[4], k = m[5], pan = $('.rpan', h), fin = pan && !pan.hidden ? pan.dataset.n : '', ok = G.missione().ok;
    const nav = (q, t) => ({ t, b: el(`.rnav [data-r="${q}"]`) }), chiudi = t => ({ t, b: el('.rpan .rx') }), edif = e => () => base.suEd(e);
    if (scena) { if (va !== 'mappa' || !scena.punta) return null; const a = el('[data-att]'); return el('.risola.su') && a ? { t: T('Bella scelta. Adesso tocca Attacca!'), b: a } : { t: T("Scegli un'isola di livello basso: per iniziare basta e avanza."), b: scena.punta }; }
    if (ok) return fin ? chiudi(T('Fatto! Chiudi pure.')) : { t: T('Obiettivo fatto! Tocca qui e prendi il premio.'), b: el('.rmis') };
    if (base.posa) return { t: T('Qui va bene? Trascinalo se vuoi, poi tocca Conferma.'), b: el('[data-r="posasi"]') };
    if (va === 'costruisci') {
      const c = G.di(k)[0]; if (c?.fine) return { t: T(LAVORO[k] || 'Ci penso io, torno subito!') };
      if (k === 'serra' && !S.cont.racc) { const e = G.di('mulino')[0]; if (e && !e.fine && G.pronto(e) >= 20) return fin ? chiudi(T('Guarda il Mulino: la farina è pronta.')) : { t: T('Il Mulino macina da solo. Tocca il sacchetto qui sopra per prendere la farina.'), b: edif(e), vai: e }; }
      if (k === 'accademia' || k === 'fucina') if (G.massimo(k) < 1) return { t: T('Prima porta il Gran Forno al livello 2.'), b: edif(G.di('forno')[0]) };
      if (G.occupati() >= G.costruttori()) return { t: T('I costruttori sono tutti al lavoro. Un attimo di pazienza.') };
      if (!G.puo(G.costoEd(k, 1))) { const e = S.ed.find(x => G.ED[x.k].r && !x.fine && G.pronto(x) >= 20); return e && !fin ? { t: T('Ci mancano risorse. Raccogli quello che è pronto!'), b: edif(e) } : { t: T('Ci mancano risorse. Gli edifici le producono anche quando sei via.') }; }
      if (fin === T('Costruisci')) return { t: T('Eccolo: {n}. Toccalo!', { n: T(G.ED[k].n) }), b: el(`[data-r="nuovo:${k}"]`) }; return fin ? chiudi(T('Chiudi qui, che abbiamo da fare.')) : nav('apri:costruisci', T(CHIEDI[k]));
    }
    if (va === 'base' && /alber/i.test(m[0])) { if (S.taglio.length) return { t: T("Largo! Ogni albero in meno è un pezzo di regno in più.") }; if (fin) return chiudi(T('Chiudi qui, che abbiamo da fare.')); const a = el('.raz.su [data-r^="taglia:"]'); if (a) return { t: T('Tocca Togli: ci guadagni pure qualche ingrediente.'), b: a }; const q = base.alberoVicino(); return q && { t: T('Ora facciamo spazio. Tocca questo albero.'), b: () => base.suAlb(...q), vaiA: q }; }
    if (va === 'base') { const e = G.di('forno')[0], a = el('.raz.su .verde[data-r="info:' + e.id + '"]') || el(`[data-r="migliora:${e.id}"]`); return e.fine ? { t: T('Il Gran Forno sta crescendo. Intanto raccogli e costruisci.') } : a ? { t: T('Tocca Migliora: se mancano risorse, raccoglile dagli edifici.'), b: a } : fin ? null : { t: T('Tocca il Gran Forno e miglioralo: sblocca nuovi edifici.'), b: edif(e) }; }
    if (va === 'truppe') { const c = S.coda.reduce((a, x) => a + x.n, 0), ba = (S.cont.tr || 0) + c >= m[2]; if (!G.liv('caserma')) return { t: T('Un regno senza soldati dura poco. Costruisci la Caserma.') }; if (ba) { const a = el('[data-r="codaora"]'); return a && S.ris.b >= G.gemme(G.tempoCoda()) ? { t: T("Hai fretta? Finisci ora: costa pochissimo basilico d'oro."), b: a } : fin ? chiudi(T('Si stanno allenando. Chiudi pure, finiscono da soli.')) : { t: T('Le truppe si stanno allenando: un attimo e sono pronte.') }; } return fin === T('Truppe') ? { t: T('Tocca +5 due volte: il Fante Pomodoro costa poco ed è coraggioso.'), b: el('[data-r="addestra:fante:5"]') } : fin ? chiudi(T('Chiudi qui, che abbiamo da fare.')) : nav('apri:truppe', T('Adesso i soldati. Apri Truppe e addestrane otto.')); }
    if (va === 'mappa' || va === 'boss') { const b = G.BO.find(x => !S.boss[x]) || 'ratto'; if (fin === T('Attacca')) return va === 'mappa' ? { t: T('Scegli Isole nemiche: si salpa!'), b: el('[data-r="mappa"]') } : { t: T("Entra nell'Arena dei boss."), b: el('.rpan [data-r="apri:boss"]') }; if (fin === T('Arena dei boss')) return va === 'boss' ? { t: T('Eccolo lì. Toccalo e fagli vedere chi comanda!'), b: el(`[data-r="boss:${b}"]`) } : chiudi(T('Chiudi qui, che abbiamo da fare.')); return fin ? null : nav('apri:attacca', va === 'mappa' ? T("L'esercito è pronto. Tocca Attacca e andiamo a prenderci un bottino!") : T('I boss ti aspettano. Tocca Attacca e mandaci il comandante!')); }
    if (va === 'ricerca') return fin === T('Ricerca') ? { t: T("Scegli una ricerca: l'Accademia ne fa una alla volta.") } : fin ? null : G.di('accademia')[0] ? { t: T("Tocca l'Accademia, poi Ricerca."), b: el('.raz.su [data-r="apri:ricerca"]') || edif(G.di('accademia')[0]) } : null;
    if (va === 'clan') return fin ? null : nav('apri:clan', T('Entra in un clan: ti aiuta a costruire e ti manda rinforzi.')); if (va === 'eroe') return fin ? null : nav('apri:comandante', T('Apri Comandante, scegli un oggetto e potenzialo con le spezie.')); return null;
  }

  /* ---------- fumetto piccolo, alone e mano che indica ---------- */
  G.Guida = (h, o) => {
    const S = G.S, box = document.createElement('div'); box.className = 'rgui'; box.hidden = true; box.innerHTML = `<button class="rgf" data-r="guida" aria-label="${T('Mastro Lievito')}"><img src="${faccia()}" alt=""></button><p role="status"></p><button class="rgx" aria-label="${T('Chiudi')}">${IC.x}</button>`;
    const luce = document.createElement('i'), mano = document.createElement('i'); luce.className = 'rluc'; mano.className = 'rdito'; mano.innerHTML = MANO; luce.hidden = mano.hidden = true; h.append(luce, mano, box); const p = $('p', box); let viva = true, tx = '', cur = null, ch = null, tm = 0, zitto = false, parlo = 0, ris = 0, Y = null, sc = null;
    const attiva = () => S.gu === 'via' || ch === S.mis, di = (P, poi, x) => { parlo++; return parla(h, P.map(t => T(t)), s => { parlo--; poi?.(s); }, x); };
    const nasconde = () => { box.hidden = luce.hidden = mano.hidden = true; tx = ''; cur = null; };
    $('.rgx', box).onclick = e => { e.stopPropagation(); Suono('tap'); const era = S.gu === 'via'; if (era) { S.gu = 'no'; G.salva(); } ch = null; nasconde(); if (era) o.dico(T('Va bene! Se ti serve una mano, tocca la mia faccia in alto.'), 'r:c_impasto'); };

    function inizio() {
      if (S.gu) return; const nuovo = !S.mis && !S.cont.ed && S.ed.length < 4;
      di(nuovo ? ['Benvenuto, capo! Io sono Mastro Lievito: tiro su regni da prima che la mozzarella filasse.', "L'Imperatore Surgelato vuole congelare tutte le pizze del mondo. Ci serve un regno forte, e lo costruiamo insieme.", 'Quello al centro è il tuo Gran Forno. Quando sale di livello, sblocca nuovi edifici. Ma adesso serve la farina!'] : ['Ehi, capo! Io sono Mastro Lievito, il nuovo capomastro del regno. Ho già fatto togliere un bel po\' di alberi: si respira!', 'Da oggi ti spiego gli obiettivi uno per uno. Se vuoi un consiglio, tocca la mia faccia in alto.'], s => { S.gu = s ? 'no' : S.mis < FINE ? 'via' : 'fine'; G.salva(); if (s) o.dico(T('Va bene! Se ti serve una mano, tocca la mia faccia in alto.'), 'r:c_impasto'); }, { salta: 1 });
    }
    function pensa() {
      const base = o.base(), scena = o.scena(); if (!base || !S.gu || parlo || $('#foglio') || $('.rbaule,.rfine', h)) return nasconde();
      if (!attiva()) return nasconde(); const m = G.missione();
      if (scena && S.gu === 'via') { if (scena.arena && !visto('arena')) { scena.pausa(true); di(['Pollice a sinistra: cammini. Pulsante rosso: il comandante colpisce e mira da solo.', 'I segni rossi per terra fanno male: esci subito! I pulsanti piccoli sono le abilità, la stella è la super.'], () => scena.pausa(false)); return; } if (scena.assalto && !visto('assalto')) { di(["Tocca il prato, lontano dagli edifici, per far sbarcare le truppe. Tieni premuto e scendono in fila.", 'Poi manda il comandante. Quando il suo ritratto si illumina, toccalo di nuovo: fa un disastro!']); return; } }
      if (m?.ok && !scena && !base.posa && S.gu === 'via') { if (!ris) ris = G.ora(); else if (G.ora() - ris > 650) { ris = 0; const n = G.riscuoti(); Suono('moneta'); vibra(20); const r = h.getBoundingClientRect(); o.vola('b', r.width / 2, r.height * .55, Math.min(8, n)); o.battito(); if (S.mis >= FINE) di(['Che spettacolo! Sai costruire, attaccare e battere i boss: non mi servi più… cioè, non ti servo più!', "Da qui vai da solo. Quando vuoi un consiglio, tocca la mia faccia in alto: io sono sempre in giro per il regno."], () => { S.gu = 'fine'; G.salva(); }); } return; } ris = 0;
      const c = consiglio(h, base, scena); if (!c) return nasconde(); if (c.t !== tx) { tx = c.t; p.textContent = c.t; box.hidden = false; box.classList.remove('su'); void box.offsetWidth; box.classList.add('su'); Suono('pop'); Y = null; sc = null; if (c.vai) { const [X, y] = base.mondoEd(c.vai); base.C.vai(X, y + 60, Math.max(.8, base.C.z)); } if (c.vaiA) { const [X, y] = G.iso(c.vaiA[0] * 2 + 1, c.vaiA[1] * 2 + 1); base.C.vai(X, y + 60, Math.max(.8, base.C.z)); } } cur = c; box.hidden = false;
    }
    /* ogni fotogramma: la mano segue il bersaglio e il fumetto non lo copre */
    function segui() {
      if (!viva || !h.isConnected) return; requestAnimationFrame(segui); if (document.hidden) return; const ora = performance.now(); if (ora - tm > 220) { tm = ora; pensa(); } if (!cur || box.hidden) return; const H = h.getBoundingClientRect(); let r = null;
      if (typeof cur.b === 'function') { const q = cur.b(); if (q) r = { l: q[0] - q[2], r: q[0] + q[2], t: q[1] - q[2], b: q[1] + q[2], tondo: 1 }; } else if (cur.b?.isConnected) { const co = cur.b.closest('.rcorpo'); if (co && sc !== cur.b) { sc = cur.b; const a = cur.b.getBoundingClientRect(), z = co.getBoundingClientRect(); if (a.top < z.top || a.bottom > z.bottom - 120) co.scrollTop += a.top - z.top - 16; } const a = cur.b.getBoundingClientRect(); if (a.width) r = { l: a.left - H.left - 5, r: a.right - H.left + 5, t: a.top - H.top - 5, b: a.bottom - H.top + 5 }; }
      const pan = $('.rpan', h), fin = pan && !pan.hidden, scena = o.scena(), raz = $('.raz.su', h), alto = fin ? 8 : scena ? 74 : 128, bh = box.offsetHeight; let y = H.height - bh - (fin ? 14 : raz ? raz.offsetHeight + 24 : scena ? 18 : 112), giu = true;
      if (r && (r.b < 0 || r.t > H.height || r.r < 0 || r.l > H.width)) r = null; luce.hidden = mano.hidden = !r;
      if (r) { const cx = clamp((r.l + r.r) / 2, 26, H.width - 26); giu = r.b + 74 < H.height; const my = giu ? r.b - 6 : r.t + 6; luce.className = 'rluc' + (r.tondo ? ' cer' : ''); luce.style.cssText = `left:${r.l}px;top:${r.t}px;width:${r.r - r.l}px;height:${r.b - r.t}px`; mano.style.transform = `translate(${cx}px,${my}px) rotate(${giu ? 0 : 180}deg)`; const a = giu ? r.t : r.t - 66, b = giu ? r.b + 66 : r.b; if (y < b + 4 && y + bh > a - 4) { y = a - 8 - bh; if (y < alto) { y = b + 8; if (y + bh > H.height - 8) y = alto; } } }
      if (Y == null || Math.abs(Y - y) > .5) { Y = y; box.style.setProperty('--y', Math.round(y) + 'px'); }
    }
    const off = G.ascolta((ev, d) => { if (ev === 'fatto' && d.k === 'mulino' && !S.cont.racc) d.tb -= 5 * 6e4; }); // il primo sacchetto di farina è subito pronto
    setTimeout(() => viva && inizio(), CALMO() ? 200 : 900); requestAnimationFrame(segui);
    return { chiama() { if (parlo) return; if (!G.MIS[S.mis]) return di(['Questo regno è perfetto, capo. Io mi siedo, tu goditi la vista.']); if (!S.gu) return inizio(); if (S.gu === 'no' && S.mis < FINE) { S.gu = 'via'; G.salva(); } ch = S.mis; tx = ''; Suono('tap'); pensa(); }, ferma() { viva = false; off(); box.remove(); luce.remove(); mano.remove(); }, get testo() { return box.hidden ? '' : tx; }, get cur() { return cur; } };
  };
})();
