/* Pizzaura Games - online: salvataggi che seguono il giocatore e gestione con il codice.
   Si gioca sempre anche senza rete: tutto sta sul telefono e va online appena si può. */
const Rete = (() => {
  const SERVER = window.PZ_SERVER || 'https://pizzaura-games.higgsfield.app', KEY = 'pizzaura-conto', TEL = 'pizzaura-telefono', ALFA = 'abcdefghijkmnpqrstuvwxyz23456789';
  const leggi = (k, d) => { try { return { ...d, ...JSON.parse(localStorage.getItem(k) || '{}') }; } catch (e) { return { ...d }; } }, scrivi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const caso = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => ALFA[b % ALFA.length]).join('');
  let C = leggi(KEY, { id: '', k: '', base: 0, si: null, fatti: [], go: null, capo: 0 }), occupato = false, ancora = false, timer = 0, ultimo = 0, stato = '', g = null; // g = gettone di gestione, solo in memoria
  const Telefono = { get d() { return leggi(TEL, {}); }, segna(k, v) { const d = leggi(TEL, {}); d[k] = v; scrivi(TEL, d); } }; // limiti che valgono per il telefono, qualunque profilo si usi
  const linea = () => navigator.onLine !== false, serveRete = () => avviso('mappamondo', T('Devi essere online'));
  async function chiedi(p, o, ms = 12000) { const a = new AbortController(), q = setTimeout(() => a.abort(), ms); try { const r = await fetch(SERVER + p, o === undefined ? { signal: a.signal, cache: 'no-store' } : { method: 'POST', body: JSON.stringify(o), signal: a.signal, cache: 'no-store', headers: { 'content-type': 'text/plain' } }); return { s: r.status, ...(await r.json()) }; } catch (e) { return { s: 0, e: 'rete' }; } finally { clearTimeout(q); } }
  const conto = () => { if (!C.id) { C.id = caso(10); C.k = caso(24); C.base = 0; C.fatti = []; scrivi(KEY, C); } return C; };
  /* una novità mandata da chi gestisce: si applica una volta sola */
  function applica(o) {
    if (C.fatti.includes(o.n)) return; if (o.tipo === 'azzera') { Dati.regno(null); avviso('impasto-zen', T('Il tuo regno di Rise of Pizza è stato azzerato')); if (qui === 'rise' || qui === 'profilo' || qui === 'home') mostra(qui === 'rise' ? 'home' : qui, null, 1); }
    else if (o.tipo === 'dai') { const L = ['f', 'p', 'm', 'b', 's'].filter(k => +o.dati?.[k] > 0); Dati.dona(Object.fromEntries(L.map(k => [k, Math.floor(+o.dati[k])]))); if (L.length) { RP.avvisa?.('ris'); festa(40); Suono('moneta'); avviso(RP.RIS[L[0]][1], T(o.dati.da ? 'Regalo di {n}: {t}' : 'Regalo: {t}', { n: esc(String(o.dati.da || '').slice(0, 14)), t: L.map(k => `+${RP.num(+o.dati[k])} ${T(RP.RIS[k][0])}`).join(', ') })); } }
    else if (o.tipo === 'ogg') { const L = (Array.isArray(o.dati?.L) ? o.dati.L : []).filter(x => RP.OG[x?.t]).slice(0, 12).map(x => ({ t: x.t, r: clamp(x.r | 0, 0, 3), l: clamp(x.l | 0, 1, 31) })); if (L.length) { Dati.donaOgg(L); festa(60); Suono('livello'); vibra([30, 40, 90]); avviso('corona', T('Regalo: {t}', { t: L.length > 3 ? T('{n} tra armi e armature', { n: L.length }) : L.map(x => `${T(RP.OG[x.t].n)} (${T(RP.RARE[x.r][0])})`).join(', ') })); } }
    else if (o.tipo === 'com') { const k = o.dati?.k; if (RP.IMPERI[k] && Dati.cambiaCom(k)) { festa(50); Suono('livello'); vibra([30, 40, 90]); avviso('corona', T('Il tuo nuovo comandante è {n}!', { n: T(RP.IMPERI[k].com) })); } }
    C.fatti.push(o.n); scrivi(KEY, C);
  }
  async function sincronizza() {
    if (!C.si || !linea()) { metti(C.si ? 'offline' : ''); return; } if (occupato) { ancora = true; return; } occupato = true; clearTimeout(timer); timer = 0; metti('invio'); conto(); let fine = 'errore';
    for (let giro = 0; giro < 5; giro++) {
      if (RP.S && !RP.ospite) try { RP.S.stc = RP.statiCom(); } catch (e) { } const dati = Dati.esporta(), r = await chiedi('/api/salva', { id: C.id, k: C.k, base: C.base, fatti: C.fatti, ver: VERSIONE, dati }); if (r.s === 0) { fine = 'offline'; break; } if (r.s === 403 || r.s === 400 && r.e === 'chiave') { C.id = ''; conto(); continue; } if (r.s !== 200) break;
      if (r.ordini?.length) { r.ordini.forEach(applica); continue; } if (r.conflitto) { Dati.importa(r.dati); C.base = r.ts; scrivi(KEY, C); ridisegna(); continue; } C.base = r.ts; C.fatti = []; const cg = C.go !== (r.go ?? null) || !!C.capo !== !!r.capo; C.go = r.go ?? null; C.capo = r.capo ? 1 : 0; scrivi(KEY, C); if (cg) ridisegna(); fine = 'ok'; break;
    }
    ultimo = Date.now(); occupato = false; metti(fine); if (fine === 'ok' && C.capo) Salvataggi.spedisci(); if (ancora) { ancora = false; programma(20000); }
  }
  const ridisegna = () => { if (!qui.startsWith('gioco-') && qui !== 'rise' && document.activeElement?.tagName !== 'INPUT') mostra(qui, null, 1); };
  function programma(ms = 12000) { if (!C.si || timer) return; timer = setTimeout(() => { timer = 0; sincronizza(); }, Math.max(ms, 15000 - (Date.now() - ultimo))); }
  function metti(s) { stato = s; const e = $('#stato-rete'); if (e) e.innerHTML = frase(); }
  const frase = () => C.si === false ? T('Salvataggio online spento: i progressi restano solo su questo telefono.') : { ok: T('Tutto salvato online.'), invio: T('Sto salvando online...'), offline: T('Sei offline: puoi giocare lo stesso. I progressi restano sul telefono e vanno online appena torna la rete.'), errore: T('Il salvataggio online non risponde: riprovo tra poco. Sul telefono è tutto salvato.') }[stato] || T('I progressi si salvano sul telefono e, quando c\'è rete, anche online.');
  addEventListener('online', () => { metti('invio'); sincronizza(); }); addEventListener('offline', () => metti('offline')); document.addEventListener('visibilitychange', () => { if (document.hidden && timer) sincronizza(); });

  /* la prima volta si chiede, dicendo che cosa viene salvato e chi lo vede */
  async function avvia() {
    if (C.si === false) return; if (C.si) return sincronizza(); if (!linea() || (await chiedi('/api/ciao', undefined, 6000)).s !== 200 || qui.startsWith('gioco-') || qui === 'rise' || $('#foglio')) return;
    foglio(`<div class="centro">${Art.tag('mappamondo', 92, 'galleggia')}</div><h2>${T('Salvare anche online?')}</h2><p>${T('Nome scelto nell\'app, punti e progressi vanno online, così non li perdi. Chi gestisce il gioco può vederli.')}</p>`, [{ t: T('Va bene'), f: () => { C.si = true; scrivi(KEY, C); sincronizza(); } }, ...((await Conto.controlla()) ? [{ t: T('Entra con Google'), c: 'giallo', f: () => setTimeout(Conto.entra, 50) }] : []), { t: T('Solo su questo telefono'), c: 'chiaro', f: () => { C.si = false; scrivi(KEY, C); } }]);
  }
  /* codice per riprendere i progressi su un altro telefono */
  const mostraCodice = () => { conto(); return C.id + '-' + C.k.match(/.{1,6}/g).join('-'); };
  async function riprendi(t) {
    const p = t.toLowerCase().replace(/[^a-z0-9]/g, ''), id = p.slice(0, 10), k = p.slice(10); if (p.length !== 34) return 'codice'; if (!linea()) return 'rete'; const r = await chiedi('/api/leggi', { id, k }); if (r.s === 0) return 'rete'; if (r.s !== 200) return 'codice';
    C = { id, k, base: r.ts, si: true, fatti: [], go: null, capo: 0 }; g = null; scrivi(KEY, C); Dati.sostituisci(r.dati); metti('ok'); return '';
  }
  /* Google: la richiesta parte da qui, il resto succede nel browser */
  async function googleInizia() { conto(); C.si = true; scrivi(KEY, C); await sincronizza(); return chiedi('/api/google/inizia', { id: C.id, k: C.k, l: lingua() }); }
  async function googlePrendi(a, vuoto) { const k = caso(24), prima = { id: C.id, k: C.k }, r = await chiedi('/api/google/prendi', { s: a.s, x: a.x, k }); if (!r.ok) return r.e || 'rete'; C = { id: r.id, k, base: r.ts, si: true, fatti: [], go: r.go, capo: 0 }; g = null; scrivi(KEY, C); Dati.sostituisci(r.dati); metti('ok'); if (vuoto && prima.id) chiedi('/api/elimina', prima); programma(1500); return ''; }
  async function googleVia() { if (!C.go) return true; const r = await chiedi('/api/google/scollega', { id: C.id, k: C.k }); if (r.ok) { C.go = null; scrivi(KEY, C); } return !!r.ok; }
  async function interruttore(si) { C.si = si; scrivi(KEY, C); if (si) return sincronizza(); metti(''); if (C.id && linea()) { const r = await chiedi('/api/elimina', { id: C.id, k: C.k }); if (r.ok) { Salvataggi.rimanda(); C.id = ''; C.k = ''; C.base = 0; C.go = null; C.capo = 0; scrivi(KEY, C); } } }
  return {
    SERVER, Telefono, chiedi, linea, serveRete, avvia, sincronizza, cambiato: () => programma(), frase, riprendi, interruttore, mostraCodice, get si() { return C.si; }, get id() { return C.id; }, get ok() { return stato === 'ok'; },
    slot: (az, o = {}) => !C.si || !C.id ? Promise.resolve({ s: 0, e: 'spento' }) : chiedi('/api/slot/' + az, { id: C.id, k: C.k, ...o }, 15000),
    amici: async (az, o = {}) => !C.si || !C.id ? { s: 0, e: 'spento' } : chiedi('/api/amici/' + az, { id: C.id, k: C.k, ...o }, 9000),
    /* gestione: il codice lo controlla solo il server */
    googleInizia, googlePrendi, googleVia, get go() { return C.go; }, set go(v) { C.go = v; scrivi(KEY, C); },
    get gestore() { return !!g || !!C.capo; }, get capo() { return !!C.capo; }, async apriGestione() { if (g) return ''; const r = await chiedi('/api/admin/entra', { id: C.id, k: C.k, capo: 1 }); if (r.ok) g = r.g; return r.ok ? '' : r.e || 'rete'; }, async entraGestore(codice, imposta) { const r = await chiedi('/api/admin/entra', { codice, ...(C.si && C.id ? { id: C.id, k: C.k } : {}), ...(imposta ? { imposta: 1 } : {}) }); if (r.ok) { g = r.g; if (r.capo) { C.capo = 1; scrivi(KEY, C); } } return r.ok ? '' : r.e || 'rete'; }, async gestisci(az, o = {}) { if (!g && C.capo) await Rete.apriGestione(); let r = await chiedi('/api/admin/' + az, { g, ...o }); if (r.e === 'sessione') { g = null; if (C.capo && !(await Rete.apriGestione())) r = await chiedi('/api/admin/' + az, { g, ...o }); } return r; }
  };
})();
