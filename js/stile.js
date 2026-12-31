/* Pizzaura Games - schermata Stile: il camerino e l'armadio dei premi */
const Stile = (() => {
  let cat = 'avatar', prova = null, dentro = false, tumore = 0; const DADO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><g fill="currentColor" stroke="none"><circle cx="8.4" cy="8.4" r="1.6"/><circle cx="15.6" cy="8.4" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="8.4" cy="15.6" r="1.6"/><circle cx="15.6" cy="15.6" r="1.6"/></g></svg>', LUC = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7.5a5 5 0 0110 0V10h.6A2.4 2.4 0 0120 12.4v6.2a2.4 2.4 0 01-2.4 2.4H6.4A2.4 2.4 0 014 18.6v-6.2A2.4 2.4 0 016.4 10zm2.600 0h4.800V7.5a2.4 2.4 0 00-4.800 0z"/></svg>';
  const dim = () => Math.round(clamp(innerHeight * (innerHeight < 620 ? .22 : .27), 112, 232)), extra = () => prova && !['tit', 'tasti', 'cade', 'festa', 'tocco'].includes(prova.k) ? { [prova.k]: prova.id } : {};
  const figura = (u = 'ciao') => Io(dim(), u, { look: extra() });
  const nTit = () => T((prova?.k === 'tit' ? cosa('tit', prova.id) : cosa('tit', Dati.d.look.tit) || LOOK.tit.v[0])[2]);
  function grado() { const L = livello(), n = tuttoLook(), a = n.filter(x => aperto(x.l)).length; return `<b>${T('Livello {n}', { n: L.n + 1 })}</b><i><u style="width:${clamp((Dati.d.aura - L.da) / (L.a - L.da) * 100, 3, 100)}%"></u></i><small>${T('{a} premi su {b}', { a, b: n.length })}</small>`; }
  const strisce = () => Object.entries(LOOK).map(([k, c]) => { const nu = c.v.filter(x => x[1] > (Dati.d.look.visto || 1) && x[1] <= livNum()).length; return `<button data-cat="${k}" aria-pressed="${k === cat}">${Art.tag(c.art, 40)}<span>${T(c.n)}</span>${nu ? `<em class="puntino">${nu}</em>` : ''}</button>`; }).join('');
  function ripiani() {
    const C = LOOK[cat], v = vestito(cat), visto = Dati.d.look.visto || 1, liv = livNum();
    return (C.zero ? `<button class="cosa r0" data-cosa="" aria-pressed="${!v}"><span class="niente"></span><b>${T('Niente')}</b></button>` : '') + C.v.map(([id, l, n], i) => { const ok = aperto(l); return `<button class="cosa r${rarita(l)} ${ok ? '' : 'chiusa'} ${prova?.k === cat && prova.id === id ? 'inprova' : ''}" data-cosa="${id}" aria-pressed="${v === id}" style="animation-delay:${Math.min(i, 11) * 28}ms">${mini(cat, id, cat === 'tit' ? 44 : 66)}<b>${T(n)}</b>${ok ? (l > visto && l <= liv ? `<em class="puntino">!</em>` : '') : `<em class="lucc">${LUC}${l}</em>`}</button>`; }).join('');
  }
  function info() {
    const e = $('.stile .info'); if (!e) return; const x = prova ? [prova.k, prova.id] : [cat, vestito(cat)], c = cosa(...x);
    if (!c) { e.innerHTML = `<b>${T(LOOK[cat].n)}</b><small>${T('Tocca un premio per provarlo')}</small>`; e.className = 'info'; return; }
    const m = soglia(c[1] - 1) - Dati.d.aura; e.className = 'info r' + rarita(c[1]); e.innerHTML = `<b>${T(c[2])}</b><em>${T(RAR[rarita(c[1])][1])}</em><small>${prova ? T('Si sblocca al livello {n}: ti mancano {a} aura', { n: c[1], a: m }) : T('Ce l\'hai addosso')}</small>`;
  }
  function palco(u = 'ciao', salto) { const p = $('.stile .manichino'); if (!p) return; p.innerHTML = figura(u); if (salto) { p.classList.remove('salto2'); void p.offsetWidth; p.classList.add('salto2'); } $('.stile .targhetta small').textContent = nTit(); clearTimeout(tumore); if (u !== 'ciao') tumore = setTimeout(() => dentro && palco(), 1100); }
  function aggiorna(tutto) { const r = $('.stile .ripiani'); if (!r) return; if (tutto) { r.className = 'ripiani k-' + cat; r.innerHTML = ripiani(); r.scrollTop = 0; } else $$('.cosa', r).forEach(b => { b.setAttribute('aria-pressed', b.dataset.cosa === (vestito(cat) || '')); b.classList.toggle('inprova', prova?.k === cat && prova.id === b.dataset.cosa); }); info(); }
  const mostraProva = () => { Cielo.prova(prova && ['tema', 'cade'].includes(prova.k) ? { [prova.k]: prova.id } : null); vestiApp(prova?.k === 'tasti' ? prova.id : undefined); };
  const dimostra = (k, id) => { if (k === 'festa') festa(40, id); if (k === 'tocco' && id) { const r = $('.stile .manichino').getBoundingClientRect();[0, 140, 280].forEach((ms, i) => setTimeout(() => tocca(r.left + r.width * [.5, .2, .8][i], r.top + r.height * [.45, .7, .65][i], id), ms)); } };
  function scegli(id) {
    const c = id ? cosa(cat, id) : null, ok = !c || aperto(c[1]), D = Dati.d;
    if (!ok) { prova = { k: cat, id }; Suono('chiuso'); vibra(20); mostraProva(); palco('wow', 1); aggiorna(); dimostra(cat, id); return; }
    prova = null; if (id && vestito(cat) === id && LOOK[cat].zero) id = ''; if (cat === 'avatar' || cat === 'tema') D[cat] = id; else D.look[cat] = id; Dati.salva(); Suono('vesti'); vibra(15); mostraProva(); if (cat === 'cade') Cielo.semina(); if (cat === 'tema') barraTelefono(); if (cat === 'avatar') barraTab(); palco('wow', 1); aggiorna(); dimostra(cat, id); lampo();
  }
  function lampo() { if (CALMO()) return; const c = $('.stile .camerino'), l = document.createElement('i'); l.className = 'lampo'; c.append(l); setTimeout(() => l.remove(), 700); }
  function mescola() {
    prova = null; const D = Dati.d; for (const [k, c] of Object.entries(LOOK)) { const L = c.v.filter(x => aperto(x[1])).map(x => x[0]); if (c.zero && Math.random() < .25) L.length = 0; const v = L.length ? pick(L) : c.zero ? '' : vestito(k); if (k === 'avatar' || k === 'tema') D[k] = v; else D.look[k] = v; } if (D.look.cade === 'niente') D.look.cade = 'misto';
    Dati.salva(); Suono('livello'); vibra(30); mostraProva(); Cielo.semina(); barraTelefono(); barraTab(); palco('wow', 1); aggiorna(); lampo();
  }
  return {
    html() { const d = Dati.d; return `<section class="schermo stile"><div class="camerino"><div class="grado">${grado()}</div><span class="pedana"></span><button class="manichino" aria-label="${T('Il tuo personaggio')}">${figura()}</button><div class="targhetta"><b>${esc(d.nome || T('Il tuo profilo'))}</b><small>${nTit()}</small></div><button class="tondo" data-mescola aria-label="${T('Look a caso')}">${DADO}</button>${Dati.tutto ? `<span class="tuttos">${T('Tutto sbloccato')}</span>` : ''}</div><div class="armadio"><div class="catst">${strisce()}</div><div class="info"></div><div class="ripiani k-${cat}">${ripiani()}</div></div></section>`; },
    monta() {
      dentro = true; const s = $('.stile'); info(); $('.catst [aria-pressed=true]', s)?.scrollIntoView({ block: 'nearest', inline: 'center' });
      s.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.cat) { cat = b.dataset.cat; prova = null; mostraProva(); Suono('tap'); $$('[data-cat]', s).forEach(x => x.setAttribute('aria-pressed', x === b)); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: CALMO() ? 'auto' : 'smooth' }); palco(); aggiorna(true); } else if ('cosa' in b.dataset) scegli(b.dataset.cosa); else if ('mescola' in b.dataset) mescola(); else if (b.classList.contains('manichino')) { Suono('pop'); palco(pick(['wow', 'zen', 'ko']), 1); } });
    },
    esci() { if (!dentro) return; dentro = false; clearTimeout(tumore); prova = null; Cielo.prova(null); vestiApp(); if (!Dati.tutto && Dati.d.look.visto !== livNum()) { Dati.d.look.visto = livNum(); Dati.salva(); } }
  };
})();
