/* Rise of Pizza - chat con un amico: messaggi brevi, solo tra chi si è accettato. Restano sul server al massimo 30 giorni */
(() => {
  const G = RP, MAXT = 300; let cod = '', M = [], bozza = {}, tim = 0, chiedo = false, ult = 0, err = '', primo = true, nuovi = {}, visti = {};
  const FACCINE = ['pomodoro-wow', 'fetta-ciao', 'fungo-zen', 'basilico-ciao', 'ananas-ko', 'salame-wow'], SVELTE = ['Ciao!', 'Andiamo dal boss?', 'Bella isola!', 'Grazie del regalo!', 'Ci sono', 'A dopo!'];
  const box = () => { const p = $('.rpan'); return p && !p.hidden && p.dataset.n === 'chat' + cod ? p : null; }, ora = t => new Date(t).toLocaleTimeString({ it: 'it-IT', en: 'en-GB', es: 'es-ES' }[lingua()], { hour: '2-digit', minute: '2-digit' }), giorno = t => { const a = oggi(new Date(t)), i = new Date(); if (a === oggi(i)) return T('Oggi'); i.setDate(i.getDate() - 1); return a === oggi(i) ? T('Ieri') : new Date(t).toLocaleDateString({ it: 'it-IT', en: 'en-GB', es: 'es-ES' }[lingua()], { day: 'numeric', month: 'long' }); };
  const faccina = t => { const m = /^:([a-z]+-[a-z]+):$/.exec(t); return m && FACCINE.includes(m[1]) ? Art.tag(m[1], 92) : ''; };
  function lista() {
    if (!M.length) return primo ? `<p class="rnota"><i class="rgira"></i>${T('Apro la chat...')}</p>` : err ? `<p class="rnota">${err}</p>` : `<div class="rvuoto">${Art.tag('fungo-ciao', 96)}<p>${T('Ancora nessun messaggio: saluta tu!')}</p></div>`; let g = ''; return M.map(m => { const d = giorno(m.q), f = faccina(m.t), cap = d !== g ? `<time>${d}</time>` : ''; g = d; return `${cap}<div class="msg ${m.mio ? 'mio' : ''} ${f ? 'fac' : ''} ${m.no ? 'no' : ''}">${f || `<p>${esc(m.t)}</p>`}<small>${m.no ? T('Non inviato') : m.att ? '...' : ora(m.q)}</small></div>`; }).join('') + (err ? `<p class="rerr" role="alert">${err}</p>` : '');
  }
  function disegna(giu) { const p = box(), e = p && $('.chatta', p); if (!e) return; const c = $('.rcorpo', p), fondo = giu || c.scrollHeight - c.scrollTop - c.clientHeight < 90; e.innerHTML = lista(); if (fondo) c.scrollTop = c.scrollHeight; }
  async function leggi() {
    if (chiedo || !cod || document.hidden) return; chiedo = true; const k = cod, r = await Rete.amici('chat', { cod: k, dopo: ult }); chiedo = false; if (k !== cod || !box()) return; const era = primo; primo = false;
    if (!r.ok) { err = G.Amici._.dice(r); return disegna(era); } err = ''; const N = (Array.isArray(r.M) ? r.M : []).map(m => ({ i: +m.i || 0, mio: !!m.mio, t: String(m.t || '').slice(0, MAXT), q: +m.q || Date.now() })).filter(m => m.i && !M.some(x => x.i === m.i)); ult = Math.max(ult, ...(Array.isArray(r.M) ? r.M : []).map(m => +m.i || 0)); if (N.length) { M = [...M.filter(m => m.i), ...N, ...M.filter(m => !m.i)].slice(-200); if (!era && N.some(m => !m.mio)) { Suono('pop'); vibra(10); } } delete nuovi[k]; segna(); if (N.length || era) disegna(era);
  }
  async function manda(t) {
    t = String(t || '').replace(/\s+/g, ' ').trim().slice(0, MAXT); if (!t || !cod) return; const k = cod, m = { i: 0, mio: true, t, q: Date.now(), att: 1 }; M.push(m); err = ''; Suono('pop'); disegna(true); const r = await Rete.amici('scrivi', { cod: k, testo: t }); delete m.att; if (r.ok) { m.i = r.i; m.q = r.q; if (M.some(x => x !== m && x.i === r.i)) M.splice(M.indexOf(m), 1); } else { m.no = 1; err = r.e === 'troppi' ? T('Scrivi troppo in fretta: aspetta un momento') : G.Amici._.dice(r); Suono('no'); } if (k === cod) disegna(true);
  }
  const segna = () => { G.battito?.(); };
  const passo = () => { clearTimeout(tim); if (!box()) { cod = ''; return; } leggi(); tim = setTimeout(passo, 3500); };
  G.Chat = {
    get nuovi() { return Object.values(nuovi).reduce((a, b) => a + b.n, 0); }, di: c => nuovi[c]?.n || 0, MAXT,
    /* novità dal server: quanti messaggi non letti, da chi; si avvisa una volta sola */
    novita(L) { const p = nuovi; nuovi = {}; (Array.isArray(L) ? L : []).forEach(x => { if (!/^[A-HJ-NP-Z2-9]{6}$/.test(x.cod) || x.cod === cod && box()) return; nuovi[x.cod] = { n: clamp(+x.n || 0, 0, 999) }; if ((+x.i || 0) > (visti[x.cod] || 0)) { visti[x.cod] = +x.i; const n = esc(String(x.nome || '').slice(0, 14)), t = String(x.testo || ''), f = faccina(t); if (!p[x.cod] || p[x.cod].n !== nuovi[x.cod].n) { Suono('prendi'); vibra(15); const s = f ? T('{n} ti ha mandato una faccina', { n }) : `${n}: ${esc(t.length > 46 ? t.slice(0, 45) + '…' : t)}`, a = G.IMPERI[x.imp] ? 'r:f_' + x.imp : ''; if (qui === 'rise' && G.dico) G.dico(s, a); else if (!qui.startsWith('gioco-')) avviso(a || 'pomodoro-ciao', s.replace(/&#?\w+;/g, q => ({ '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" }[q] || q))); } } }); segna(); },
    finestra(fin, c) {
      const x = G.Amici._.trova(c); if (!x) return G.apri('amici'); if (cod === c && box()) return disegna(); cod = c; M = []; ult = 0; err = ''; primo = true; delete nuovi[c];
      fin(esc(x.nome), `<div class="chatta">${lista()}</div>`, { n: 'chat' + c, cls: 'pchat', capo: `<button class="rx rturn" data-r="apri:amici" aria-label="${T('Tutti gli amici')}">${IC.indietro}</button>`, piede: `<div class="svelte">${SVELTE.map(t => `<button data-r="am:svelta:${T(t)}">${T(t)}</button>`).join('')}${FACCINE.map(f => `<button class="f" data-r="am:faccina:${f}" aria-label="${T('Faccina')}">${Art.tag(f, 38)}</button>`).join('')}</div><form class="scrivi"><input id="chatin" maxlength="${MAXT}" autocomplete="off" enterkeyhint="send" placeholder="${T('Scrivi un messaggio')}" aria-label="${T('Scrivi un messaggio')}" value="${esc(bozza[c] || '')}"><button class="btn verde basso">${T('Invia')}</button></form>` });
      const f = $('.scrivi'), i = $('#chatin'); f.onsubmit = e => { e.preventDefault(); const t = i.value; if (!t.trim()) return; i.value = ''; bozza[c] = ''; manda(t); i.focus(); }; i.oninput = () => { bozza[c] = i.value; }; i.onfocus = () => setTimeout(() => disegna(true), 320); passo();
    }, manda, _: { get M() { return M; }, leggi }
  };
})();
