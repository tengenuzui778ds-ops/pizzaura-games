/* Pizzaura Games - gestione di Rise of Pizza, in fondo al profilo dopo il codice: giocatori andati online, regali, azzeramenti.
   Chi può entrare lo decide il server: qui non c'è nessun codice. */
const Gestore = (() => {
  let L = null, cerca = '', err = '', ora = 0; const K = ['f', 'p', 'm', 'b', 's'], PASSO = { f: 10000, p: 10000, m: 5000, b: 10, s: 500 };
  const campi = pre => `<div class="gres">${K.map(k => `<label>${RP.ico(k, 34)}<small>${T(RP.RIS[k][0])}</small><input id="${pre}-${k}" inputmode="numeric" maxlength="10" placeholder="0" aria-label="${T(RP.RIS[k][0])}"><button type="button" data-gpiu="${pre}-${k}:${PASSO[k]}">+${RP.num(PASSO[k])}</button></label>`).join('')}</div>`;
  const leggi = pre => { const o = {}; K.forEach(k => { const v = Math.min(1e9, parseInt($(`#${pre}-${k}`)?.value.replace(/\D/g, '') || '0', 10)); if (v > 0) o[k] = v; }); return o; };
  const quando = t => { const s = Math.max(0, (ora - t) / 1000); return s < 90 ? T('adesso') : T('{t} fa', { t: RP.tempo(Math.round(s / 60) * 60) }); };
  const riga = x => `<button class="griga" data-gtocca="${x.id}">${x.imp ? RP.img('r:f_' + x.imp, 46) : Art.tag('impasto-zen', 46)}<span><b>${esc(x.nome || T('Senza nome'))}${x.id === Rete.id ? ` <i>${T('tu')}</i>` : ''}</b><small>${x.imp ? `${T('Forno')} ${x.forno}, ${T('comandante')} ${x.liv}, ${T('boss')} ${x.boss}/32` : T('Nessun regno')}</small></span><em>${Art.tag('trofeo', 16)}${x.tro}<small>${quando(x.visto)}</small></em></button>`;
  const lista = () => { if (err) return `<p>${err}</p>`; if (!L) return `<p>${T('Carico i giocatori...')}</p>`; const q = cerca.toLowerCase(), M = L.filter(x => !q || (x.nome || '').toLowerCase().includes(q) || x.id.includes(q)); return M.length ? M.map(riga).join('') : `<p>${T('Nessun giocatore trovato.')}</p>`; };
  const html = () => !Rete.gestore ? '' : `<div class="pannello gest" id="gestione"><div class="capos"><h3>${T('Gestione di Rise of Pizza')}</h3></div><b>${T('Risorse per te')}</b>${campi('mie')}<button class="btn verde basso" data-gmie>${T('Aggiungi al mio regno')}</button><div class="capos"><h3>${T('Giocatori')}</h3><em>${L ? L.length : ''}</em></div><div class="gcerca"><input id="gcerca" maxlength="20" autocomplete="off" value="${esc(cerca)}" placeholder="${T('Cerca un nome')}" aria-label="${T('Cerca un nome')}"><button class="btn chiaro basso" data-gagg>${T('Aggiorna')}</button></div><div class="glista">${lista()}</div></div>`;
  const ridisegna = () => { const e = $('#gestione'); if (!e) return; if (!Rete.gestore) { e.remove(); return; } $('.glista', e).innerHTML = lista(); $$('.capos em', e)[0].textContent = L ? L.length : ''; };
  const MSG = { codice: 'Codice non valido', rete: 'Non riesco a collegarmi: riprova tra poco', chiusa: 'La gestione non è ancora attiva sul server', troppi: "Troppi tentativi: riprova tra un quarto d'ora", sessione: 'Sessione finita: scrivi di nuovo il codice' };
  async function carica() { err = ''; const r = await Rete.gestisci('lista'); if (r.ok) { L = r.L; ora = r.ora; } else err = T(MSG[r.e] || MSG.rete); ridisegna(); }
  async function prova(i) {
    const no = t => { Suono('no'); vibra(80); i.classList.remove('trema'); void i.offsetWidth; i.classList.add('trema'); i.select(); avviso('impasto-ko', t); }; if (!Rete.linea()) return no(T('Per usare questo codice devi essere online')); const b = i.closest('form').querySelector('button'); b.disabled = true; const e = await Rete.entraGestore(i.value); b.disabled = false; if (e) return no(T(MSG[e] || MSG.rete));
    i.blur(); i.value = ''; Suono('livello'); vibra([30, 40, 80]); L = null; $('#gestione')?.remove(); i.closest('form').insertAdjacentHTML('afterend', html()); $('#gestione').scrollIntoView({ behavior: CALMO() ? 'auto' : 'smooth', block: 'start' }); carica();
  }
  function scheda(id) {
    const x = L?.find(q => q.id === id); if (!x) return; const r = x.ris || {}, ult = x.visto ? quando(x.visto) : '';
    foglio(`<div class="gsch">${x.imp ? RP.img('r:f_' + x.imp, 76) : Art.tag('impasto-zen', 76)}<div><h2>${esc(x.nome || T('Senza nome'))}</h2><small>${x.imp ? T(RP.IMPERI[x.imp].n) : T('Nessun regno')}, ${T('visto {t}', { t: ult })}</small></div></div>
    <dl class="gdati"><dt>${T('Gran Forno')}</dt><dd>${x.forno}</dd><dt>${T('Comandante')}</dt><dd>${x.liv}</dd><dt>${T('Trofei')}</dt><dd>${x.tro}</dd><dt>${T('Boss')}</dt><dd>${x.boss}/32</dd></dl><p class="gris">${K.map(k => `<span>${RP.ico(k, 22)}${RP.num(r[k] || 0)}</span>`).join('')}</p>${x.attesa ? `<p>${T('Novità in attesa: {n}. Arrivano appena torna online.', { n: x.attesa })}</p>` : ''}<b>${T('Manda risorse')}</b>${campi('lui')}`, [
      { t: T('Manda'), c: 'verde', resta: 1, f: async () => { const o = leggi('lui'); if (!Object.keys(o).length) return avviso('farina', T('Scrivi almeno una quantità')); const q = await Rete.gestisci('dai', { id, dati: o }); if (!q.ok) return avviso('impasto-ko', T(MSG[q.e] || MSG.rete)); chiudiFoglio(); Suono('moneta'); avviso('corona', T('Inviato: lo riceve appena è online')); x.attesa++; if (id === Rete.id) Rete.sincronizza(); } },
      { t: T('Azzera il regno'), c: 'vino', resta: 1, f: () => foglio(`<h2>${T('Azzerare il regno di {n}?', { n: esc(x.nome || T('Senza nome')) })}</h2><p>${T('Perde edifici, truppe, comandante e boss vinti di Rise of Pizza. Gli altri giochi restano. Non si può annullare.')}</p>`, [{ t: T('Azzera'), c: 'vino', f: async () => { const q = await Rete.gestisci('azzera', { id }); if (!q.ok) return avviso('impasto-ko', T(MSG[q.e] || MSG.rete)); Suono('splat'); avviso('impasto-zen', T('Regno azzerato')); if (id === Rete.id) await Rete.sincronizza(); carica(); } }, { t: T('Annulla'), c: 'chiaro', f: () => scheda(id) }], { fuori() { } }) },
      { t: T('Chiudi'), c: 'chiaro' }], { fuori() { }, cls: 'gcarta' });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
    if (D.gpiu) { const [i, n] = D.gpiu.split(':'), c = $('#' + i); c.value = (parseInt(c.value.replace(/\D/g, '') || '0', 10) || 0) + +n; Suono('tap'); }
    else if ('gmie' in D) { const o = leggi('mie'); if (!Object.keys(o).length) return avviso('farina', T('Scrivi almeno una quantità')); if (!Dati.d.rise && !Dati.tutto) return avviso('impasto-zen', T('Prima fonda un impero')); Dati.dona(o); Suono('moneta'); vibra(20); avviso('corona', T('Aggiunto al tuo regno')); K.forEach(k => $('#mie-' + k).value = ''); }
    else if ('gagg' in D) { Suono('tap'); L = null; ridisegna(); carica(); } else if (D.gtocca) { Suono('tap'); scheda(D.gtocca); }
  });
  document.addEventListener('input', e => { if (e.target.id === 'gcerca') { cerca = e.target.value; ridisegna(); } });
  return { html, prova, carica };
})();
