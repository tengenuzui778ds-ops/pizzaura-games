/* Pizzaura Games - giorni di fila: un premio al giorno, sempre più ricco, per l'app e per Rise of Pizza, e traguardi che sbloccano cose belle */
const CORNICI = [['', 'Nessuna', 0], ['brace', 'Brace', 3], ['basilico', 'Basilico', 7], ['mozza', 'Mozzarella', 14], ['oro', 'Oro', 30], ['lava', 'Lava', 60], ['cosmo', 'Cosmo', 100]];
const Forno = (() => {
  const TAPPE = [3, 7, 14, 21, 30, 45, 60, 100], EXTRA = { 30: 10, 45: 12, 60: 15, 100: 25 };
  const aura = n => 10 + 5 * Math.min(n, 18) + (n % 7 ? 0 : 50) + ({ 30: 150, 60: 300, 100: 500 }[n] || 0);
  const basilico = n => (n % 7 ? 0 : 2 + Math.min(6, n / 7 - 1)) + (EXTRA[n] || 0);
  const regno = n => { const k = Math.min(n, 30), R = Dati.d.rise, th = R ? Math.max(1, ...(R.ed || []).filter(e => e.k === 'forno').map(e => e.l)) : 1, q = Math.round(2400 * Math.pow(2.2, th - 1) * (.08 + .008 * k) / 10) * 10, o = { f: q, p: q, m: Math.round(q / 20) * 10, s: Math.round(9 * Math.pow(1.42, th - 1) * (1 + .05 * k)) }, b = basilico(n); if (b) o.b = b; return o; };
  const giorni = () => { accendiForno(); return Dati.d.fuoco.n; }, daRitirare = () => { giorni(); return Dati.d.fuoco.p !== oggi(); }, aperta = g => Dati.tutto || (Dati.d.fuoco.max || 0) >= g;
  const premi = g => [...CORNICI.filter(c => c[2] === g).map(c => `<span>${veste(c[0], Io(40), 46)}<b>${T('Cornice')}</b></span>`), ...Object.entries(RP.GALLA).filter(([, q]) => q.gg === g).map(([k, q]) => `<span><img src="${Art.src('r:g_' + k)}" alt=""><b>${T(q.n)}</b></span>`), ...(EXTRA[g] ? [`<span>${RP.ico('b', 40)}<b>+${EXTRA[g]}</b></span>`] : [])].join('');
  function foglietto() {
    const n = giorni(), F = Dati.d.fuoco, da = daRitirare(), i0 = n - (n - 1) % 7, r = regno(n), pross = TAPPE.find(t => t > n - (da ? 1 : 0)) || 0, L = TAPPE.filter(t => t >= (pross || 100)).slice(0, 3);
    Suono('carta'); foglio(`<div class="fuocone"><i></i><b>${n}</b></div><h2 class="ce">${n === 1 ? T('Il forno è acceso!') : T('{n} giorni di fila', { n })}</h2><p class="ce">${T('Apri l\'app ogni giorno: il premio cresce sempre. Se salti un giorno si riparte da capo.')}</p>
      <div class="setti">${Array.from({ length: 7 }, (_, i) => { const g = i0 + i, fatto = g < n || g === n && !da; return `<div class="${g === n ? 'oggi' : ''} ${fatto ? 'fatto' : ''}"><small>${T('G. {n}', { n: g })}</small>${basilico(g) ? RP.ico('b', 26) : Art.tag('corona', 26)}<b>${fatto ? IC.ok : basilico(g) ? '+' + basilico(g) : '+' + aura(g)}</b></div>`; }).join('')}</div>
      <div class="premi"><div><span>${T("Nell'app")}</span><b>+${aura(n)} ${T('punti aura')}</b></div><div><span>Rise of Pizza</span><b>${Object.entries(r).map(([k, v]) => `<i>${RP.ico(k, 20)}${RP.num(v)}</i>`).join('')}</b></div></div>
      ${L.length ? `<h3>${T('Prossimi traguardi')}</h3><div class="tappe">${L.map(t => `<div><em>${T('{n} giorni', { n: t })}</em><div>${premi(t)}</div></div>`).join('')}</div>` : ''}`,
      da ? [{ t: T('Ritira il premio'), c: 'giallo', f: ritira }] : [{ t: T('Torna domani per il prossimo'), c: 'chiaro' }], { cls: 'foglioforno', fuori() { } });
  }
  function ritira() {
    if (!daRitirare()) return; const F = Dati.d.fuoco, n = F.n, p = livNum(), nuovi = CORNICI.filter(c => c[2] === n).length + Object.values(RP.GALLA).filter(q => q.gg === n).length; F.p = oggi(); Dati.d.aura += aura(n); Dati.dona(regno(n)); RP.avvisa?.('ris'); controllaTraguardi(); Dati.salva(); Suono(nuovi ? 'livello' : 'moneta'); vibra([20, 30, 50]); festa(nuovi ? 70 : 36, nuovi ? 'fuochi' : undefined);
    avviso('corona', T('+{a} punti aura e un carico per Rise of Pizza', { a: aura(n) })); if (nuovi) setTimeout(() => avviso('trofeo', T('{n} giorni di fila: hai sbloccato cose nuove!', { n })), 2700); if (saliDi(p)) setTimeout(() => { if (salito) { usaLivello(); avviso(Dati.d.avatar + '-wow', T('Livello {n}!', { n: livNum() })); } }, nuovi ? 5400 : 2700); if (qui === 'home' || qui === 'profilo') { const y = $('.schermo')?.scrollTop || 0; mostra(qui, null, 1); if ($('.schermo')) $('.schermo').scrollTop = y; } else RP.battito?.();
  }
  /* il viso del giocatore con la sua cornice */
  const veste = (c, html, s) => `<i class="cor ${c ? 'c-' + c : ''}" style="--s:${s}px">${html}</i>`, vestito = (s, umore) => { const c = Dati.d.cornice; return c ? veste(c, Io(Math.round(s * .84), umore), s) : Io(s, umore); };
  const scelta = () => `<div class="pannello"><h3>${T('Cornice')}</h3><p>${T('Si sbloccano con i giorni di fila. Il tuo massimo è {n}.', { n: Math.max(giorni(), Dati.d.fuoco.max || 0) })}</p><div class="cornici">${CORNICI.map(([k, n, g]) => { const no = !aperta(g) && k !== Dati.d.cornice; return `<button data-cornice="${k}" ${no ? `class="chiuso" data-giorni="${g}"` : ''} aria-pressed="${k === (Dati.d.cornice || '')}" aria-label="${T(n)}${no ? ', ' + T('{n} giorni', { n: g }) : ''}">${veste(k, Io(46), 58)}<span>${T(n)}</span>${no ? `<em>${LUCC}${g}</em>` : ''}</button>`; }).join('')}</div></div>`;
  /* all'apertura il premio si presenta da solo, una volta */
  const saluta = () => { if (qui === 'home' && !$('#foglio') && !document.hidden && daRitirare() && (Dati.d.fuoco.n > 1 || Dati.d.rise || tot() > 0)) foglietto(); };
  return { giorni, daRitirare, apri: foglietto, aperta, vestito, scelta, saluta, aura, regno, basilico, TAPPE };
})();
