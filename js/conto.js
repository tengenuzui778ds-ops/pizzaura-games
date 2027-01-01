/* Pizzaura Games - accesso con Google: si apre nel browser e serve a ritrovare lo stesso profilo su ogni telefono.
   La prima volta il profilo di adesso si lega a Google; da un altro telefono si carica quello già legato. */
const Conto = (() => {
  let c = null, acceso = null, timer = 0; const TEL = 'google'; // richiesta in corso: resta anche se Android chiude l'app mentre si è nel browser
  const attesa = () => { const a = Rete.Telefono.d[TEL]; return a && a.fine > Date.now() ? a : null; }, metti = a => { c = a; Rete.Telefono.segna(TEL, a); };
  const html = () => { const g = Rete.go; return `<div id="conto">${g ? `<div class="gleg"><i>${IC.ok}</i><span><b>${T('Collegato a Google')}</b><small>${esc(g)}</small></span></div><p>${T('Entra con lo stesso account su un altro telefono e ritrovi tutto.')}</p><button class="btn chiaro basso" data-gvia>${T('Scollega da Google')}</button>` : acceso ? `<p>${T('Collega il profilo a Google: se cambi telefono entri e ritrovi tutto.')}</p><button class="btn giallo basso" data-gentra>${T('Entra con Google')}</button>` : ''}</div>`; };
  const ridisegna = () => { const e = $('#conto'); if (e) e.outerHTML = html(); };
  async function controlla() { if (acceso == null && Rete.linea()) { const r = await Rete.chiedi('/api/ciao', undefined, 6000); if (r.ok) acceso = !!r.g; } ridisegna(); return acceso; }
  const fermo = () => { clearTimeout(timer); timer = 0; metti(null); }, errore = e => avviso('impasto-ko', T(e === 'troppi' ? 'Troppi tentativi: riprova più tardi' : e === 'spento' ? "L'accesso con Google non è ancora attivo" : 'Accesso non riuscito: riprova'));
  async function entra() {
    if (!Rete.linea()) return Rete.serveRete(); Suono('tap'); const r = await Rete.googleInizia(); if (!r.ok) return errore(r.e); metti({ s: r.s, x: r.x, num: r.num, url: r.url, fine: Date.now() + 58e4 }); mostra1();
  }
  function mostra1() {
    foglio(`<h2>${T('Entra con Google')}</h2><p>${T('Si apre il browser. Lì tocca questo numero, scegli il tuo account e poi torna qui.')}</p><output class="gnum">${c.num}</output><a class="btn verde" href="${c.url}" target="_blank" rel="noopener" data-gapri>${T('Apri Google')}</a>`, [{ t: T('Annulla'), c: 'chiaro', f: fermo }], { fuori: fermo }); guarda();
  }
  function guarda(ms = 2200) { clearTimeout(timer); timer = setTimeout(async () => { if (!c) return; if (c.fine < Date.now()) return fermo(); if (document.hidden) return guarda(); const r = await Rete.chiedi('/api/google/esito', { s: c.s, x: c.x }, 8000); if (!c) return; if (r.e === 'scaduto') { fermo(); chiudiFoglio(); return errore(); } if (!r.ok || !r.esito) return guarda(); esito(r); }, ms); }
  async function esito(r) {
    const a = c; if (r.esito === 'no') { fermo(); chiudiFoglio(); return errore(); }
    if (r.esito === 'legato') { fermo(); chiudiFoglio(); Rete.go = r.go || 'Google'; ridisegna(); festa(50); Suono('livello'); return avviso('corona', T('Profilo collegato a Google')); }
    clearTimeout(timer); const q = r.a || {}, pieno = !!Dati.d.rise || Dati.d.aura > 0 || !!Dati.d.nome, prendi = async () => { const p = await Rete.googlePrendi(a, !pieno); fermo(); chiudiFoglio(); if (p) return errore(p); ridisegna(); mostra('home', null, 1); festa(60); Suono('livello'); avviso('corona', T('Bentornato, {n}!', { n: esc(Dati.d.nome || T('Pizzaiolo')) })); };
    if (!pieno) return prendi();
    foglio(`<div class="centro">${q.imp ? RP.img('r:f_' + q.imp, 92) : Art.tag('impasto-zen', 92)}</div><h2>${T('Su Google c\'è già un profilo')}</h2><p class="gprof"><b>${esc(q.nome || T('Senza nome'))}</b>${q.imp ? `${T('Gran Forno')} ${q.forno}, ${T('comandante')} ${q.liv}` : T('{n} punti aura', { n: q.aura || 0 })}</p><p>${T('Se lo carichi, prende il posto di quello che hai adesso su questo telefono.')}</p>`, [{ t: T('Carica quello di Google'), c: 'verde', resta: 1, f: prendi }, { t: T('Tieni quello di adesso'), c: 'chiaro', f: fermo }], { fuori() { } });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-gentra],[data-gvia],[data-gapri]'); if (!b) return; if ('gentra' in b.dataset) entra(); else if ('gapri' in b.dataset) { Suono('tap'); guarda(4000); }
    else foglio(`<h2>${T('Scollegare Google?')}</h2><p>${T('I progressi restano su questo telefono, ma da un altro non potrai più ritrovarli con Google.')}</p>`, [{ t: T('Scollega'), c: 'vino', f: async () => { if (!(await Rete.googleVia())) return Rete.serveRete(); Suono('pop'); ridisegna(); avviso('impasto-zen', T('Scollegato da Google')); } }, { t: T('Resta collegato'), c: 'chiaro' }], { fuori() { } });
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && c) guarda(300); });
  const riprendi = () => { c = attesa(); if (!c) return; if (!$('#foglio')) mostra1(); guarda(300); };
  return { html, controlla, riprendi, entra, get acceso() { return acceso; } };
})();
