/* Rise of Pizza - boss insieme con giocatori veri: squadre fino a 4 telefoni, sullo stesso WiFi (app Android, anche senza internet) oppure online con un codice */
(() => {
  const G = RP, ARMI = ['mattarello', 'rotella', 'sugo', 'fionda', 'forchettone', 'calzone', 'pala', 'macinapepe']; let Q = null, modo = '', trovate = new Map(), online = null, err = '', kb = '', dif = 0, aperta = true, tic = 0, cercando = '', cod = '';
  const A = () => window.PizzauraApp, nativo = () => { try { return !!A() && typeof A().reteOspita === 'function'; } catch (e) { return false; } }, nu = (v, a, b) => Number.isFinite(+v) ? clamp(+v, a, b) : a;
  const io = () => { const S = G.S, E = { ...G.eroe() }; for (const k in E) if (typeof E[k] === 'number') E[k] = Math.round(E[k] * 1000) / 1000; return { n: (Dati.d.nome || T('Pizzaiolo')).slice(0, 14), imp: S.imp, i: { E, ab: S.sl.filter(k => G.AB[k]).slice(0, 3).map(k => [k, S.ab[k] || 1]), pot: G.potenza() } }; };
  /* quello che arriva dagli altri si controlla prima di usarlo */
  const pulito = g => { if (!g || !G.IMPERI[g.imp]) return null; const e = g.i?.E || {}, E = { atk: nu(e.atk, 1, 1e6), hp: nu(e.hp, 1, 1e7) }; ['dif', 'vel', 'ric', 'crit', 'cura', 'sup', 'spine'].forEach(k => E[k] = nu(e[k], -1, 5)); E.arma = ARMI.includes(e.arma) ? e.arma : G.IMPERI[g.imp].arma; E.pref = !!e.pref; return { p: nu(g.p, 1, 4) | 0, n: String(g.n || '?').slice(0, 14), imp: g.imp, E, ab: (Array.isArray(g.i?.ab) ? g.i.ab : []).filter(x => G.AB[x?.[0]]).slice(0, 3).map(x => [x[0], nu(x[1], 1, 99) | 0]), pot: nu(g.i?.pot, 0, 1e8) | 0 }; };
  const vedi = () => { const p = $('.rpan'); if (p && !p.hidden && p.dataset.n === 'insieme') G.ridisegna(); G.battito?.(); };

  /* ---------- collegamenti: chi parla è un numero (1 = capo), 0 è la stanza ---------- */
  function riceve(t) {
    if (!Q) return; const i = t.indexOf('|'), p = +t.slice(0, i); let m; try { m = JSON.parse(t.slice(i + 1)); } catch (e) { return; } Q.sentito = performance.now(); if (p === 0) return sistema(m); if (!Array.isArray(m)) return;
    for (const x of m) { if (!Array.isArray(x)) continue; if (x[0] === 'parti') { if (p === 1 && !Q.capo && !Q.gioca && G.BOSS[x[1]] && G.DIF[x[2]]) { Q.boss = x[1]; Q.dif = x[2]; gioca(); } } else if (x[0] === 'boss') { if (p === 1 && G.BOSS[x[1]] && G.DIF[x[2]]) { Q.boss = x[1]; Q.dif = x[2]; vedi(); } } else Q.su?.(p, x); }
  }
  function sistema(m) {
    if (m.t === 'ciao') { Q.io = m.tu; Q.dentro = true; const I = m.info || m; if (!Q.capo && G.BOSS[I.boss] && G.DIF[I.dif]) { Q.boss = I.boss; Q.dif = I.dif; } Q.G = (m.g || []).map(pulito).filter(Boolean); Suono('giusto'); vibra(20); }
    else if (m.t === 'entra') { const g = pulito(m.g); if (g && !Q.G.some(x => x.p === g.p)) { Q.G.push(g); Q.G.sort((a, b) => a.p - b.p); Suono('prendi'); vibra(20); if (Q.capo) Q.manda([['boss', Q.boss, Q.dif]]); G.dico?.(T('{n} è entrato in squadra', { n: esc(g.n) }), 'r:f_' + g.imp); } }
    else if (m.t === 'esce') { const g = Q.G.find(x => x.p === m.p); Q.G = Q.G.filter(x => x.p !== m.p); Q.via?.(m.p); if (m.p === 1 && !Q.capo) return sciolta(); if (g && !Q.gioca) G.dico?.(T('{n} è uscito', { n: esc(g.n) }), 'r:f_' + g.imp); }
    else if (m.t === 'no') { err = { occupata: 'Riprova: quel codice era già preso', nessuna: 'Nessuna squadra con questo codice', iniziata: 'Questa squadra sta già combattendo', piena: 'Questa squadra è al completo' }[m.e] || 'Non riesco a collegarmi: riprova tra poco'; if (m.e === 'occupata' && Q.capo && !Q.riprova) { const k = Q; Q = null; k.chiudi(); return crea(true); } const k = Q; Q = null; k.chiudi(); cerca(); }
    else if (m.t === 'fine') return sciolta(); vedi();
  }
  function sciolta(perche) { const k = Q; if (!k) return; Q = null; k.chiudi(); if (k.gioca && k.sciolta) k.sciolta(); else { if (k.dentro) G.dico?.(T('La squadra si è sciolta')); else if (!err) err = perche || 'Non riesco a collegarmi: riprova tra poco'; cerca(); vedi(); } }
  const nuova = capo => ({ io: capo ? 1 : 0, capo, G: [], boss: kb, dif, gioca: false, dentro: false, sentito: performance.now(), su: null, via: null, sciolta: null, lascia: () => lascia(), finita() { if (!Q || Q !== this) return; this.gioca = false; if (this.capo) this.apri?.(true); } });
  /* stesso WiFi: la rete la fa l'app Android */
  window.__vicini = (tipo, t) => { if (tipo === 'msg') return riceve(t); if (tipo === 'trovata') try { const x = JSON.parse(t), I = x.info; if (G.BOSS[I?.boss] && G.IMPERI[I?.imp]) { const k = x.ip + ':' + x.porta, prima = trovate.has(k); trovate.set(k, { wifi: 1, ip: x.ip, porta: x.porta, n: String(I.n || '?').slice(0, 14), imp: I.imp, boss: I.boss, dif: nu(I.dif, 0, 3) | 0, q: nu(I.p, 1, 4) | 0, t: performance.now() }); if (!prima) vedi(); } } catch (e) { } };
  function wifi(capo, x) {
    const me = io(), q = Q = nuova(capo), inf = () => JSON.stringify({ n: me.n, imp: me.imp, boss: q.boss, dif: q.dif }); q.wifi = true; q.manda = o => { try { A().reteManda(JSON.stringify(o)); } catch (e) { } }; q.chiudi = () => { try { A().reteChiudi(); } catch (e) { } }; q.apri = si => { try { A().reteCambia(inf(), si); } catch (e) { } };
    if (capo) { q.dentro = true; if (!A().reteOspita(JSON.stringify(me), inf())) { Q = null; err = 'Accendi il WiFi o l\'hotspot e riprova'; cerca(); } } else A().reteEntra(x.ip, x.porta, JSON.stringify(me)); vedi();
  }
  function suWeb(capo, codice, riprova) {
    const me = io(), q = Q = nuova(capo), P = new URLSearchParams({ c: codice, r: capo ? 'crea' : 'entra', n: me.n, imp: me.imp, i: JSON.stringify(me.i) }); if (capo) { P.set('b', q.boss); P.set('d', q.dif); P.set('a', aperta ? '1' : '0'); } q.codice = codice; q.riprova = riprova; let ws; try { ws = new WebSocket(Rete.SERVER.replace(/^http/, 'ws') + '/api/stanza?' + P); } catch (e) { Q = null; err = 'Non riesco a collegarmi: riprova tra poco'; return vedi(); }
    ws.onmessage = e => { if (Q === q) riceve(e.data); }; ws.onclose = () => { if (Q === q) sciolta(); }; q.manda = o => { if (ws.readyState === 1 && ws.bufferedAmount < 2e5) ws.send(typeof o === 'string' ? o : JSON.stringify(o)); }; q.chiudi = () => { ws.onclose = null; try { ws.close(); } catch (e) { } }; q.apri = si => q.manda(si ? `!apri|${q.boss}|${q.dif}` : '!via'); vedi();
  }
  const crea = riprova => { err = ''; if (modo === 'wifi') return wifi(true); if (!Rete.linea()) return Rete.serveRete(); fermaCerca(); suWeb(true, Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[rnd(24)]).join(''), riprova); };
  function lascia() { const k = Q; Q = null; k?.chiudi(); err = ''; }
  function gioca() { const k = Q; k.gioca = true; G.chiudi(); $('#foglio')?.remove(); G.entra(f => G.Arena(f.scena, k.boss, f, k.dif, k.G.map(g => ({ ...g })), k)); }

  /* ---------- cercare squadre ---------- */
  function fermaCerca() { if (cercando === 'wifi') try { A().reteChiudi(); } catch (e) { } cercando = ''; clearInterval(tic); tic = 0; }
  const aperto = () => { const p = $('.rpan'); return p && !p.hidden && p.dataset.n === 'insieme'; };
  function cerca() {
    if (Q || cercando === modo) return; fermaCerca(); cercando = modo; trovate.clear(); online = null; if (modo === 'wifi' && nativo()) try { A().reteCerca(); } catch (e) { }
    let n = 0; const giro = async () => { if (!aperto() && !Q) return fermaCerca(); if (modo === 'wifi') { const t = performance.now(); let via = 0; trovate.forEach((x, k) => { if (t - x.t > 4500) { trovate.delete(k); via = 1; } }); if (via) vedi(); } else if (n++ % 3 === 0 && Rete.linea()) { const r = await Rete.chiedi('/api/stanze', undefined, 7000); if (modo !== 'online' || Q) return; const L = r.ok ? r.L.filter(x => G.BOSS[x.boss] && G.IMPERI[x.imp] && /^[A-Z]{4}$/.test(x.codice)).map(x => ({ codice: x.codice, n: String(x.n ? x.nome : x.nome).slice(0, 14), imp: x.imp, boss: x.boss, dif: nu(x.dif, 0, 3) | 0, q: nu(x.n, 1, 4) | 0 })) : 'no'; if (JSON.stringify(L) !== JSON.stringify(online)) { online = L; if (document.activeElement?.id !== 'sqcod') vedi(); } } }; giro(); tic = setInterval(giro, 1500);
  }
  /* segno di vita, così nessuno aspetta una squadra che non c'è più */
  setInterval(() => { if (!Q) return; if (!Q.gioca) Q.manda([]); if (!Q.wifi && Q.capo && !Q.gioca) Q.manda('!su'); if (Q.wifi && !Q.capo && performance.now() - Q.sentito > 16000) sciolta(); }, 6000);

  const volto = (g, tu) => `<span>${G.img('r:c_' + g.imp, 84)}<b>${tu ? T('Tu') : esc(g.n)}</b><small>${G.num(g.pot)}</small></span>`, vuoto = () => `<span class="att"><em></em><b>${T('In attesa...')}</b></span>`;
  G.Squadra = {
    get attiva() { return !!Q; }, get numero() { return Q ? Q.G.length + 1 : 0; }, lascia, esci() { lascia(); fermaCerca(); },
    finestra(fin, k) {
      if (k && G.BOSS[k] && G.bossAperto(k)) { kb = k; dif = Math.min(dif, 3); } if (!kb || !G.bossAperto(kb)) kb = G.BO.filter(x => G.bossAperto(x)).pop() || 'ratto'; if (!G.bossAperto(kb, dif)) dif = Math.min(3, G.vinte(kb)); if (!modo) modo = nativo() ? 'wifi' : 'online'; const t = T('Boss insieme');
      const capot = (b, d, s) => `<div class="rinsb" style="--t:${G.TEMI[G.BOSS[b].tema].c}"><img src="${Art.src('r:b_' + b)}" alt=""><div><strong>${T(G.BOSS[b].n)}</strong><em style="--d:${G.DIF[d][1]}">${T(G.DIF[d][0])}</em><small>${s}</small></div></div>`;
      if (Q) return fin(t, `${capot(Q.boss, Q.dif, Q.capo ? T('Potenza consigliata') + ' ' + G.num(G.sfida(Q.boss, Q.dif).cons) : T('Il boss lo sceglie il capo della squadra.'))}
        ${!Q.dentro ? `<p class="rnota">${T('Mi collego...')}</p>` : Q.wifi ? `<p class="rnota">${T('Gli amici sullo stesso WiFi ti vedono in Boss insieme.')}</p>` : `<div class="rcod"><small>${T('Codice della squadra')}</small><b>${Q.codice}</b></div>`}
        <div class="rsquad">${volto({ imp: G.S.imp, pot: G.potenza() }, 1)}${Q.G.map(g => volto(g)).join('')}${Array.from({ length: Math.max(0, 3 - Q.G.length) }, vuoto).join('')}</div>
        ${Q.capo ? `<button class="btn giallo" data-r="sq:via" ${Q.G.length ? '' : 'disabled'}>${T('Entra nell\'arena')}</button>${scelta()}` : `<p class="rnota">${T('Quando il capo è pronto, si parte insieme.')}</p>`}<button class="btn chiaro basso" data-r="sq:esci">${T('Lascia la squadra')}</button>`, { n: 'insieme' });
      const L = modo === 'wifi' ? [...trovate.entries()].map(([id, x]) => ({ ...x, id })) : Array.isArray(online) ? online.map(x => ({ ...x, id: x.codice })) : [], no = modo === 'wifi' ? !nativo() : !Rete.linea();
      fin(t, `<div class="segm rsegm">${[['wifi', 'Stesso WiFi'], ['online', 'Online']].map(([m, n]) => `<button data-r="sq:modo:${m}" aria-pressed="${m === modo}">${T(n)}</button>`).join('')}</div>${err ? `<p class="rerr" role="alert">${T(err)}</p>` : ''}
        ${no ? `<div class="rvuoto">${Art.tag(modo === 'wifi' ? 'impasto-zen' : 'mappamondo', 110)}<p>${modo === 'wifi' ? T('Per giocare sullo stesso WiFi serve l\'app Android aggiornata. Online funziona anche da qui.') : T('Devi essere online. Senza internet potete giocare sullo stesso WiFi.')}</p></div>` : `
        <h4>${T('Entra in una squadra')}</h4><div class="rtrov">${L.length ? L.map(x => `<button data-r="sq:entra:${x.id.replace(':', '_')}" ${x.q >= 4 ? 'disabled' : ''}>${G.img('r:b_' + x.boss, 58)}<span><b>${esc(x.n)}</b><small>${T(G.BOSS[x.boss].n)}, ${T(G.DIF[x.dif][0])}</small></span><em>${x.q}/4</em></button>`).join('') : `<p class="rnota"><i class="rgira"></i>${modo === 'wifi' ? T('Cerco squadre sul tuo WiFi... Va bene anche l\'hotspot di un telefono.') : online === 'no' ? T('Il server non risponde: riprova tra poco.') : T('Nessuna squadra aperta: creane una o scrivi il codice di un amico.')}</p>`}</div>
        ${modo === 'online' ? `<div class="rscr"><input id="sqcod" maxlength="4" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" value="${esc(cod)}" placeholder="${T('Codice')}" aria-label="${T('Codice della squadra')}"><button class="btn verde basso" data-r="sq:codice">${T('Entra')}</button></div>` : ''}
        <h4>${T('Crea la tua squadra')}</h4>${capot(kb, dif, T('Più siete, più vita ha il boss e più spezie prende ognuno.'))}${scelta()}${modo === 'online' ? `<div class="opz"><span>${T('Aperta a tutti')}<small>${T('Se è spenta, si entra solo con il codice')}</small></span><button class="leva" role="switch" data-r="sq:aperta" aria-checked="${aperta}" aria-label="${T('Aperta a tutti')}"></button></div>` : ''}<button class="btn giallo" data-r="sq:crea">${T('Crea la squadra')}</button>`}`, { n: 'insieme' }); const i = $('#sqcod'); if (i) i.oninput = () => { cod = i.value = i.value.toUpperCase().replace(/[^A-Z]/g, ''); }; cerca();
    },
    azione(a, x) {
      Suono('tap'); err = ''; if (a === 'modo') { modo = x; cerca(); } else if (a === 'aperta') aperta = !aperta; else if (a === 'crea') { fermaCerca(); return crea(); } else if (a === 'esci') { lascia(); cerca(); }
      else if (a === 'entra') { const k = x.replace('_', ':'), t = trovate.get(k); if (t) { fermaCerca(); return wifi(false, t); } if (/^[A-Z]{4}$/.test(x)) { if (!Rete.linea()) return Rete.serveRete(); fermaCerca(); return suWeb(false, x); } } else if (a === 'codice') { if (!/^[A-Z]{4}$/.test(cod)) { err = 'Il codice ha 4 lettere'; return vedi(); } if (!Rete.linea()) return Rete.serveRete(); fermaCerca(); return suWeb(false, cod); }
      else if (a === 'boss' && G.bossAperto(x)) { kb = x; dif = Math.min(dif, Math.min(3, G.vinte(x))); if (Q?.capo) { Q.boss = kb; Q.dif = dif; Q.manda([['boss', kb, dif]]); Q.apri(true); } } else if (a === 'dif' && G.bossAperto(Q ? Q.boss : kb, +x)) { dif = +x; if (Q?.capo) { Q.dif = dif; Q.manda([['boss', Q.boss, dif]]); Q.apri(true); } } else if (a === 'via' && Q?.capo && Q.G.length) { Q.apri(false); Q.manda([['parti', Q.boss, Q.dif]]); Suono('alza'); return gioca(); } vedi();
    }
  };
  const scelta = () => { const b = Q ? Q.boss : kb, d = Q ? Q.dif : dif; return `<div class="rscb">${G.BO.filter(x => G.bossAperto(x)).map(x => `<button data-r="sq:boss:${x}" aria-pressed="${x === b}" aria-label="${T(G.BOSS[x].n)}">${G.img('r:b_' + x, 52)}</button>`).join('')}</div><div class="rdd">${G.DIF.map((q, j) => `<button data-r="sq:dif:${j}" style="--d:${q[1]}" aria-pressed="${j === d}" ${G.bossAperto(b, j) ? '' : 'disabled'}>${T(q[0])}</button>`).join('')}</div>`; };
})();
