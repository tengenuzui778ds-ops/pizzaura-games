/* Pizzaura Games - più salvataggi sullo stesso profilo, per chi gestisce il gioco: si prova su uno e l'altro resta com'è.
   Quello in uso è il solito profilo; gli altri stanno sul telefono uno per uno e vanno online appena c'è rete. Si cambia solo dopo aver scritto e riletto quello di adesso. */
const Salvataggi = (() => {
  const KI = 'pizzaura-salvataggi', KS = k => 'pizzaura-slot-' + k, PRIMO = 'uno', MAX = 6, vuoto = () => ({ chi: '', L: [], via: [] });
  let I = (() => { try { return { ...vuoto(), ...JSON.parse(localStorage.getItem(KI) || '{}') }; } catch (e) { return vuoto(); } })(), invio = false, err = '';
  /* si scrive, si rilegge e solo se è uguale è salvato davvero */
  const metti = (k, v) => { try { const t = JSON.stringify(v); localStorage.setItem(k, t); return localStorage.getItem(k) === t; } catch (e) { return false; } }, prendi = k => { try { return JSON.parse(localStorage.getItem(KS(k))); } catch (e) { return null; } }, indice = () => metti(KI, I);
  const ora = () => Dati.d.slot || PRIMO, di = k => I.L.find(x => x.k === k), sunto = d => { const R = d?.rise; return { imp: R && RP.IMPERI[R.imp] ? R.imp : '', forno: R?.ed?.find?.(e => e.k === 'forno')?.l || 0, liv: R?.liv || 0 }; };
  /* la lista ha sempre quello in uso; se il telefono ha cambiato profilo si riparte dai suoi */
  function pari() {
    if (Rete.id && I.chi !== Rete.id) { if (I.chi) I = vuoto(); I.chi = Rete.id; } let a = di(ora()); if (!a) { a = { k: ora(), n: ora() === PRIMO ? T('Principale') : T('Salvataggio'), nato: I.L.length ? Date.now() : 1, t: 0, su: 0 }; I.L.push(a); indice(); } Object.assign(a, sunto(Dati.d)); I.L.sort((x, y) => x.nato - y.nato); return I.L;
  }
  /* mette al sicuro quello che si sta usando */
  function posa() { pari(); const a = di(ora()), d = Dati.intero(); d.slot = a.k; if (!metti(KS(a.k), d)) return false; a.t = Date.now(); Object.assign(a, sunto(d)); return indice(); }
  /* arrivato dal server un profilo di un altro salvataggio (per esempio dall'altro telefono): va al suo posto, se è più nuovo */
  function accogli(d) { const k = d?.slot || PRIMO; if (!d || k === ora() || !/^[a-z0-9]{2,12}$/.test(k)) return; pari(); let x = di(k); const qui = x && prendi(k); if (qui && (qui.ts || 0) >= (d.ts || 0)) return; if (!x) { x = { k, n: k === PRIMO ? T('Principale') : T('Salvataggio'), nato: k === PRIMO ? 1 : Date.now(), t: 0, su: 0 }; I.L.push(x); } if (metti(KS(k), d)) { x.t = Date.now(); Object.assign(x, sunto(d)); indice(); } }
  async function usa(k) {
    if (k === ora()) return ''; const x = di(k); if (!x) return 'manca'; if (!Rete.linea() && (x.online || 0) > x.t) return 'rete'; if (!posa()) return 'memoria'; let d = prendi(k);
    /* se online ce n'è una copia più nuova (giocato su un altro telefono) si usa quella */
    if (Rete.linea() && (!d || (x.online || 0) > x.t)) { const r = await Rete.slot('leggi', { slot: k }); if (r.ok && r.dati && (!d || (r.ts || 0) > x.t)) { d = r.dati; x.t = r.ts; x.su = r.ts; } } if (!d) return Rete.linea() ? 'manca' : 'rete';
    if (!Dati.scambia(d, k)) return 'memoria'; pari(); indice(); Rete.sincronizza(); ridisegna(); return '';
  }
  function nuovo(nome, copia) { pari(); if (I.L.length >= MAX) return 'pieno'; if (!posa()) return 'memoria'; const k = 's' + Date.now().toString(36).slice(-7), d = copia ? Dati.intero() : {}; d.slot = k; d.v = 1; if (!copia) d.ts = 0; if (!metti(KS(k), d)) { localStorage.removeItem(KS(k)); return 'memoria'; } I.L.push({ k, n: nome || T('Salvataggio {n}', { n: I.L.length + 1 }), nato: Date.now(), t: Date.now(), su: 0, ...sunto(d) }); if (!indice()) return 'memoria'; spedisci(); return usa(k); }
  async function via(k) { if (k === ora() || !di(k)) return; I.L = I.L.filter(x => x.k !== k); I.via.push(k); indice(); localStorage.removeItem(KS(k)); ridisegna(); spedisci(); }
  /* tutto quello che non è ancora online ci va adesso; senza rete resta segnato e parte da solo appena torna */
  async function spedisci() {
    if (invio || !Rete.capo || !Rete.si || !Rete.linea()) return; invio = true; pari();
    try {
      for (const k of [...I.via]) { const r = await Rete.slot('via', { slot: k }); if (!r.ok) break; I.via = I.via.filter(x => x !== k); indice(); }
      for (const x of [...I.L]) { if (x.k === ora() || x.t <= (x.su || 0)) continue; const d = prendi(x.k), t = x.t; if (!d) continue; const r = await Rete.slot('metti', { slot: x.k, nome: x.n, ts: t, fatto: x.nato, dati: Dati.pulito(d) }); if (!r.ok) { err = r.e || 'rete'; break; } err = ''; x.su = t; x.online = r.ts; if (r.vecchio) x.su = t; indice(); }
      const r = await Rete.slot('lista'); if (r.ok && Array.isArray(r.L)) { r.L.forEach(s => { if (I.via.includes(s.slot)) return; let x = di(s.slot); if (!x) { x = { k: s.slot, n: s.nome || T('Salvataggio'), nato: +s.fatto || Date.now(), t: 0, su: 0 }; I.L.push(x); } if (!x.t && s.nome) x.n = s.nome; x.online = +s.ts || 0; if (x.k !== ora() && x.online > x.t) Object.assign(x, { n: s.nome || x.n, imp: RP.IMPERI[s.imp] ? s.imp : '', forno: +s.forno || 0, liv: +s.liv || 0 }); }); pari(); indice(); }
    } finally { invio = false; ridisegna(); }
  }
  const stato = x => x.k === ora() ? (Rete.ok ? T('Al sicuro qui e online.') : T('Al sicuro su questo telefono, va online appena c\'è rete.')) : !prendi(x.k) ? T('Sta online: si scarica quando lo usi.') : x.t <= (x.su || 0) ? T('Al sicuro qui e online.') : T('Al sicuro su questo telefono, va online appena c\'è rete.');
  const riga = x => { const su = x.k === ora(); return `<div class="srig ${su ? 'su' : ''}">${x.imp ? RP.img('r:f_' + x.imp, 50) : Art.tag('impasto-zen', 50)}<span><b>${esc(x.n)}</b><small>${x.imp ? `${T('Forno')} ${x.forno}, ${T('comandante')} ${x.liv}` : T('Nessun regno')}</small><small class="sst">${stato(x)}</small></span>${su ? `<em>${T('In uso')}</em>` : `<button class="btn verde basso" data-susa="${x.k}">${T('Usa')}</button>`}<button class="smod" data-smod="${x.k}" aria-label="${T('Modifica')}"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><circle cx="5" cy="12" r="2.3"/><circle cx="12" cy="12" r="2.3"/><circle cx="19" cy="12" r="2.3"/></svg></button></div>`; };
  const corpo = () => `<div class="capos"><h3>${T('Salvataggi')}</h3><em>${pari().length}/${MAX}</em></div><p>${T('Solo per te che gestisci il gioco. Quando cambi si salva tutto, anche senza rete.')}</p><div class="slist">${I.L.map(riga).join('')}</div><button class="btn giallo basso" data-snuovo ${I.L.length >= MAX ? 'disabled' : ''}>${T('Nuovo salvataggio')}</button>`;
  const html = () => Rete.capo ? `<div class="pannello salv" id="salvataggi">${corpo()}</div>` : '', ridisegna = () => { const e = $('#salvataggi'); if (e) e.innerHTML = corpo(); };
  const ERR = { memoria: 'La memoria del telefono è piena: non ho cambiato niente', rete: 'Questo salvataggio sta solo online: serve la rete', manca: 'Non trovo questo salvataggio', pieno: 'Ne hai già sei: eliminane uno' };
  async function prova(f) { const e = await f(); if (e) { Suono('no'); return avviso('impasto-ko', T(ERR[e])); } chiudiFoglio(); Suono('livello'); vibra([20, 30, 50]); mostra('profilo', null, 1); $('#salvataggi')?.scrollIntoView({ block: 'center' }); avviso('corona', T('Ora usi: {n}', { n: esc(di(ora())?.n || '') })); }
  function scheda(k) {
    const x = di(k), su = k === ora(); if (!x) return; const f = foglio(`<h2>${esc(x.n)}</h2><p>${stato(x)}</p><label class="snome">${T('Nome')}<input id="snome" maxlength="24" autocomplete="off" value="${esc(x.n)}"></label>`, [
      { t: T('Salva il nome'), c: 'verde', f: () => { const n = $('#snome', f).value.trim().slice(0, 24); if (n && n !== x.n) { x.n = n; if (!su) { x.su = 0; } indice(); ridisegna(); spedisci(); } } }, ...(su ? [{ t: T('Azzera questo regno'), c: 'vino', resta: 1, f: () => foglio(`<h2>${T('Azzerare questo regno?')}</h2><p>${T('In "{n}" il regno di Rise of Pizza riparte da zero. Gli altri salvataggi restano come sono.', { n: esc(x.n) })}</p>`, [{ t: T('Azzera'), c: 'vino', f: () => { Dati.regno(null); posa(); Suono('splat'); ridisegna(); avviso('impasto-zen', T('Regno azzerato')); } }, { t: T('Annulla'), c: 'chiaro' }], { fuori() { } }) }]
        : [{ t: T('Elimina'), c: 'vino', resta: 1, f: () => foglio(`<h2>${T('Eliminare "{n}"?', { n: esc(x.n) })}</h2><p>${T('Si cancella qui e online. Non si può annullare.')}</p>`, [{ t: T('Elimina'), c: 'vino', f: () => { via(k); Suono('splat'); } }, { t: T('Annulla'), c: 'chiaro' }], { fuori() { } }) }]), { t: T('Chiudi'), c: 'chiaro' }], { fuori() { } });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-susa],[data-smod],[data-snuovo]'); if (!b || b.disabled) return; Suono('tap'); if ('susa' in b.dataset) { b.disabled = true; prova(() => usa(b.dataset.susa)).finally(() => { b.disabled = false; }); } else if ('smod' in b.dataset) scheda(b.dataset.smod);
    else { const f = foglio(`<h2>${T('Nuovo salvataggio')}</h2><p>${T('Quello di adesso resta al sicuro e ci torni quando vuoi.')}</p><label class="snome">${T('Nome')}<input id="snome" maxlength="24" autocomplete="off" placeholder="${T('Salvataggio {n}', { n: pari().length + 1 })}"></label>`, [{ t: T('Parti da zero'), c: 'verde', resta: 1, f: () => prova(async () => nuovo($('#snome', f).value.trim(), 0)) }, { t: T('Copia quello di adesso'), c: 'giallo', resta: 1, f: () => prova(async () => nuovo($('#snome', f).value.trim(), 1)) }, { t: T('Annulla'), c: 'chiaro' }], { fuori() { } }); }
  });
  return { html, usa, nuovo, via, spedisci, accogli, posa, ridisegna, get L() { return pari(); }, get ora() { return ora(); }, rimanda() { I.L.forEach(x => { x.su = 0; }); indice(); } };
})();
